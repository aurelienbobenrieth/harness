# Loop

For each element the task touches:

1. **Intent.** One line: what the merchant learns here and does next.
2. **Lookup.** Search the project's `catalog.md`, then [catalog.md](../catalog.md), for the intent. Read only that entry in `catalog/<family>.md`, the neighbour its `Not when` names, and the entry's lines in `components.md`. No entry: research it with [method](method.md) and write it with [entry](entry.md).
3. **Resolve open behavior.** Use the entry’s `Ask` line to spot an unanswered merchant decision. Ask about a concrete outcome before proposing a solution. Reuse settled choices. Resolve visual details from the reference.
4. **Get the admin’s values.** Use sheets under 30 days old for states they cover. For missing, outdated or never reached states, [measure](sheets.md) in the [authorized dev store](method.md#reach-the-admin). If the browser fails or the session is signed out, report the reason and leave those states unverified. Continue independent work.
5. **Build** with the public Polaris component or its existing project wrapper. Check `components.md` and the relevant kit recipe. Isolate any missing behavior in a replaceable component. Prefer the public contract over matching private implementation details.
6. **Compare** each state the sheet holds until 0 differences are left. `project.md` gives the app's one command when it has one. Otherwise: `node scripts/compare.cjs <sheet> --expr ours [--ours <map>]` prints an expression; evaluate it in the app's frame with the session's browser tool; save what it returns; `node scripts/compare.cjs <sheet> <result.json> [--ours <map>]`. The parts are found through the map `ours/<entry id>.json`, which needs no change to the app's markup, or through `data-part="<name>"` on the element in code you own. `NOT FOUND on ours` is a missing part or a wrong locator: settle which. Exercise controls within the authorized scope and walk each `flow.*` the screen takes part in, from its trigger to the state after.
7. **Record** the map, steps, component paths and measured differences with reasons. Write in the project folder on authorized builds or measurement updates. For read-only work or paths outside scope, include proposed updates in the report.
8. **Report** as below.
