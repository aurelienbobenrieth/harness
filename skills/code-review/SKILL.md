---
name: code-review
description: Review a diff, branch or PR for defects, drift from human intent and avoidable complexity. Use on request or before marking a nontrivial PR ready.
---

# Code review

Inspect the intended diff against the right base. Reuse relevant check results for the exact revision. Honor required gates and target remaining doubts with the smallest useful check. Inspect unfamiliar scripts before running them.

**Intent.** Compare actual effects with the request and recorded decisions. For any sensitive or far-reaching effect, verify that a human intended that consequence, especially for permissions, data models, database migrations and public contracts. Ask only about unresolved decisions.

**Behavior.** Follow changed paths through callers and side effects. Which edge case could pass because code and tests share an assumption? Let the diff guide deeper checks of security, performance or reliability. Consider tenant isolation, query counts at scale, retries after partial failure, packed installs outside the workspace or mixed versions during rollout where relevant.

**Simplicity.** Could less code, state or indirection deliver the same outcome? Look for implicit state machines in coupled flags or scattered guards. Check that states and transitions are explicit and each fact has one source of truth. Flag redundant prose. Prefer deterministic enforcement where feasible. Preserve rationale the code cannot express.

Try to disprove each concern with a caller, invariant or minimal reproduction. Rank by impact and likelihood. Distinguish verified defects, decisions needing human confirmation and simplifications with concrete savings. Give location, trigger, consequence and fix direction or precise question. Skip matters of taste. Disclose material gaps. If nothing warrants comment, say so and state the scope reviewed. Fix only when asked.
