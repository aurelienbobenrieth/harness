---
name: build
description: Writes and changes code and tests for the most value from the least code. Use when implementing a feature, fixing a bug, refactoring, writing tests or auditing a suite.
---

# Build

Trace the desired outcome through every affected entry point. Challenge a conflicting proposal with a counterexample. [Align](../align/SKILL.md) on unresolved product choices. Reproduce a bug with a failing story before the fix. Keep expectations steady, make it work, then simplify.

## Code

- Use the least code that fully meets the need. Reuse an existing capability when both uses evolve together. Prefer duplication to coupling unrelated concepts. Drop speculative options, layers and fallbacks.
- Match local conventions. Leave unrelated legacy alone. Keep failures explicit and actionable. Validate external input and specified refusals. Trust established internal invariants.
- Spend care on decisions that are costly to reverse. For exports, stored data and wire formats, expose the least callers need. Check failure and evolution. Search the repository and docs for readers before renaming or removing anything.

## Tests

- Which defect could pass because code and tests share an assumption? Observe results, state and forbidden effects through a caller or later operation. Cover success, refusals, meaningful edges and interactions. Include distinct paths to the same result when they can fail independently.
- Write each example as a short story in domain terms, one named step per line. Show the starting state, public action and expected outcome in reading order. Keep distinguishing inputs and literal expectations visible. Use the project's story API where available. Otherwise use plain tests. Keep loops, branching, computed names, data tables and setup mutations out of stories. Builders can default incidental details and take differences by name.
- Derive expectations independently. Check exact closed values, required fields and forbidden leaks on extensible outputs. Allow valid alternatives. Control time and randomness. Bound waits and clean up.
- Test shared logic once. Replay contract cases against independent implementations. Exercise real wiring end to end where it can break. Keep each check that catches a distinct plausible fault.
- For risky combinations, state transitions, drifting doubles or weak assertions, consult [strategies](references/strategies.md) for property, model, contract, mutation and formal checks. Bound exploration. Keep minimal counterexamples in CI. Add recurring cost only for material uncovered risks.

## Finish

Reread the diff for code you can remove. Run required gates and disclose skips or gaps.
