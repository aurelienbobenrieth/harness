/** T3 task adapter. Only finish may write. Each decision belongs to one immutable snapshot. */
export default function retrospect(tools, since) {
  const validId = /^[a-f0-9-]{36}$/iu;
  const eligible = (t) =>
    t.createdBy === "user" &&
    validId.test(t.threadId) &&
    t.settled &&
    !t.archived &&
    !t.snoozed &&
    !t.readOnly &&
    !t.delegatedFrom &&
    t.relationshipToParent !== "subagent" &&
    !t.waitingForInput &&
    !t.pendingRequestCount &&
    !t.activeRunId &&
    !t.blockedOnThreadWait &&
    !t.pendingBackgroundTasks?.length &&
    ["completed", "failed", "interrupted", "cancelled", "idle"].includes(t.status);

  async function select() {
    const state = await tools.exec_command({
      cmd: '$ErrorActionPreference="Stop"; Get-ChildItem -LiteralPath "$env:LOCALAPPDATA/Harness/retrospect" -File -Name',
      max_output_tokens: 100000,
    });
    if (state.exit_code !== 0 || state.output.includes("truncated")) throw Error("Checkpoint unavailable");
    const seen = new Map();
    for (const name of state.output.trim().split(/\s+/u).filter(Boolean)) {
      if (!/^[a-f0-9-]{36}\.\d+\.\d+$/iu.test(name)) throw Error("Invalid checkpoint");
      const [id, at, position] = name.split(".");
      if (+at > (seen.get(id)?.at ?? 0)) seen.set(id, { at: +at, position: +position });
    }
    const work = new Map();
    let cursor = 0;
    do {
      // oxlint-disable-next-line no-await-in-loop -- T3 supplies the next cursor with each page.
      const { structuredContent: page } = await tools.mcp__t3_code__t3_thread_list({
        allProjects: true,
        settled: true,
        includeSubagents: false,
        limit: 100,
        cursor,
      });
      for (const t of page.threads) {
        const id = t.threadId,
          at = Date.parse(t.settledAt),
          prior = seen.get(id);
        if (eligible(t) && id !== page.currentThreadId && at > Math.max(since, prior?.at ?? 0)) {
          work.set(id, { id, at, run: t.latestRunId, after: prior?.position ?? -1 });
        }
      }
      if (page.nextCursor != null && page.nextCursor <= cursor) throw Error("Invalid cursor");
      cursor = page.nextCursor;
    } while (cursor != null);
    return [...work.values()].toSorted((a, b) => a.at - b.at).slice(0, 5);
  }

  async function read({ id, at, run }, beforePosition) {
    const { thread, items, earlierPosition } = (
      await tools.mcp__t3_code__t3_thread_read({
        threadId: id,
        beforePosition,
        view: "messages",
        limit: 100,
        maxCharsPerItem: 500,
      })
    ).structuredContent;
    if (
      !eligible(thread) ||
      thread.threadId !== id ||
      Date.parse(thread.settledAt) !== at ||
      thread.latestRunId !== run
    )
      return null;
    return { items, earlierPosition };
  }

  async function inspect(entry) {
    const human = [];
    let before, position;
    for (let page = 0; page < 8; page++) {
      // oxlint-disable-next-line no-await-in-loop -- Positions are sparse and known only after reading the newer page.
      const result = await read(entry, before);
      if (!result) return null;
      const { items, earlierPosition } = result;
      position ??= Math.max(0, ...items.map((m) => m.position));
      for (const m of items) {
        if (
          m.position > entry.after &&
          m.type === "user_message" &&
          m.visibility === "local" &&
          m.sourceThreadId === entry.id &&
          m.createdBy === "user" &&
          !m.senderThreadId &&
          !m.subagentId &&
          (["web", "mobile"].includes(m.creationSource) || m.itemId.startsWith("turn-item:message:async-answer"))
        )
          human.push([m.position, m.text]);
      }
      if (earlierPosition == null || earlierPosition <= entry.after + 1) break;
      if (before != null && earlierPosition >= before) throw Error("Invalid message cursor");
      before = earlierPosition;
    }
    human.sort((a, b) => a[0] - b[0]);
    return { ...entry, position, count: human.length, first: human[0], recent: human.slice(1).slice(-12) };
  }

  async function finish(snapshot, question = "") {
    const { id, at, after, position, count } = snapshot;
    if (!Number.isSafeInteger(position) || !Number.isSafeInteger(at)) throw Error("Invalid snapshot");
    if (question && (!count || position <= after)) throw Error("No new human input");
    const current = await read(snapshot);
    if (!current || position !== Math.max(0, ...current.items.map((m) => m.position)) || position < after)
      return "changed";
    const mark = await tools.exec_command({
      cmd:
        '$ErrorActionPreference="Stop"; New-Item -ItemType File -Path "$env:LOCALAPPDATA/Harness/retrospect/' +
        id +
        "." +
        at +
        "." +
        position +
        '" | Out-Null',
    });
    if (mark.exit_code !== 0) throw Error("Checkpoint conflict or write failed. Do not send.");
    if (!question) return "skipped";
    const sent = await tools.mcp__t3_code__t3_thread_send({
      threadId: id,
      mode: "queue",
      clientRequestId: "retrospect-" + id + "-" + position,
      message:
        "Rétrospective automatique. Ta seule tâche est d’afficher le texte suivant comme réponse finale. Aucun outil, aucune action, aucune autre rétro. Attends ensuite la réponse humaine.\n\n" +
        question,
    });
    if (!sent.structuredContent?.messageId) throw Error("Delivery unconfirmed. Do not retry.");
    return "sent";
  }

  return { select, inspect, finish };
}
