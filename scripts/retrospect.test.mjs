import assert from "node:assert/strict";
import { test } from "node:test";
import retrospect from "../skills/retrospect/scripts/t3.mjs";

const id = "00000000-0000-0000-0000-000000000001";
const settled = {
  threadId: id,
  createdBy: "user",
  settled: true,
  status: "completed",
  settledAt: "2026-12-15T12:00:00Z",
  latestRunId: "one",
};
const human = {
  type: "user_message",
  createdBy: "user",
  sourceThreadId: id,
  visibility: "local",
  creationSource: "web",
  position: 2,
  text: "same constraint",
};

function setup() {
  const state = { thread: { ...settled }, items: [human], markers: new Set(), sent: [] };
  const tools = {
    exec_command({ cmd }) {
      if (cmd.includes("Get-ChildItem")) return { exit_code: 0, output: [...state.markers].join("\n") };
      const name = cmd.match(/retrospect\/([a-f0-9-]{36}\.\d+\.\d+)"/u)?.[1];
      assert.ok(name && cmd.includes("New-Item") && !cmd.includes("-Force"));
      if (state.markers.has(name)) return { exit_code: 1 };
      state.markers.add(name);
      return { exit_code: 0 };
    },
    mcp__t3_code__t3_thread_list(args) {
      assert.equal(args.allProjects, true);
      assert.equal(args.includeSubagents, false);
      assert.equal(args.environmentId, undefined);
      const older = { ...settled, settledAt: "2025-01-01T00:00:00Z" };
      return {
        structuredContent:
          args.cursor === 0 ? { threads: [older], nextCursor: 1 } : { threads: [state.thread], nextCursor: null },
      };
    },
    mcp__t3_code__t3_thread_read({ threadId, beforePosition }) {
      assert.equal(threadId, id);
      const items = state.items.filter((m) => beforePosition === undefined || m.position < beforePosition).slice(-1);
      return { structuredContent: { thread: state.thread, items, earlierPosition: items[0]?.position ?? null } };
    },
    mcp__t3_code__t3_thread_send(args) {
      assert.equal(state.markers.size, 1);
      state.sent.push(args);
      return { structuredContent: { messageId: "ok" } };
    },
  };
  return { state, tools, ...retrospect(tools, Date.parse("2026-12-15T11:00:00Z")) };
}

for (const change of [
  { createdBy: "system" },
  { createdBy: "agent" },
  { relationshipToParent: "subagent" },
  { snoozed: true },
  { settled: false },
  { status: "running" },
  { pendingBackgroundTasks: [{}] },
  { waitingForInput: true },
  { readOnly: true },
]) {
  test(`T3 skips old settlements and conversations with ${JSON.stringify(change)}`, async () => {
    const { state, select } = setup();
    Object.assign(state.thread, change);
    assert.deepEqual(await select(), []);
  });
}

test("T3 checkpoints even a quiet review and ignores reclassification without new human input", async () => {
  const { state, select, inspect, finish } = setup();
  state.items.push(
    { ...human, position: 4, visibility: "inherited" },
    { ...human, position: 9, creationSource: "server", itemId: "automation" },
  );
  const snapshot = await inspect((await select())[0]);
  assert.equal(snapshot.count, 1);
  assert.deepEqual(snapshot.first, [2, "same constraint"]);
  assert.equal(await finish(snapshot), "skipped");
  assert.deepEqual(await select(), []);
  state.thread.settledAt = "2026-12-15T13:00:00Z";
  state.items.push({ ...human, position: 11, senderThreadId: "scheduler" });
  const next = await inspect((await select())[0]);
  assert.equal(next.count, 0);
  await assert.rejects(finish(next, "Again?"), /No new human/u);
  state.items.push({ ...human, creationSource: "mobile", position: 12, text: "new" });
  assert.deepEqual((await inspect((await select())[0])).first, [12, "new"]);
  assert.deepEqual(state.sent, []);
});

for (const change of [{ settled: false }, { latestRunId: "two" }, { pendingRequestCount: 1 }, { archived: true }, {}]) {
  test(`T3 drops a stale decision after a change to ${Object.keys(change)[0] ?? "messages"}`, async () => {
    const { state, select, inspect, finish } = setup();
    const snapshot = await inspect((await select())[0]);
    Object.assign(state.thread, change);
    if (!Object.keys(change).length) state.items.push({ ...human, position: 3 });
    assert.equal(await finish(snapshot, "Decision?"), "changed");
    assert.equal(state.markers.size, 0);
    assert.deepEqual(state.sent, []);
  });
}

for (const uncertain of [false, true]) {
  test(`T3 asks once in the source only after ${uncertain ? "uncertain" : "confirmed"} delivery`, async () => {
    const { state, tools, select, inspect, finish } = setup();
    const snapshot = await inspect((await select())[0]);
    if (uncertain) {
      tools.mcp__t3_code__t3_thread_send = (args) => {
        state.sent.push(args);
        return {};
      };
      await assert.rejects(finish(snapshot, "Decision?"), /unconfirmed/u);
    } else assert.equal(await finish(snapshot, "Decision?"), "sent");
    await assert.rejects(finish(snapshot, "Decision?"), /conflict/u);
    assert.deepEqual(await select(), []);
    assert.equal(state.sent.length, 1);
    assert.equal(state.sent[0].threadId, id);
    assert.ok(state.sent[0].message.endsWith("Decision?"));
    assert.ok(!state.sent[0].message.includes(human.text));
  });
}
