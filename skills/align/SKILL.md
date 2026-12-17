---
name: align
description: Help the user decide what to build, clarify an unclear outcome before proposing a solution, and refine domain language. Use for cross-context facts, linked decisions, competing meanings, conflicts with observed behavior or requests to think through an idea. Ask a single straightforward question inline. For a clear task, proceed with build.
---

# Align

Help the user understand the domain and choose the smallest change worth making.

## Find the decision

- Check relevant code, tests, configuration and domain docs. Reuse earlier decisions. If the task is clear and authorized, proceed without another approval, even for a public contract.
- Separate the desired outcome from the proposed implementation. If the outcome is unclear, ask **what someone should see or be able to do** in one concrete situation. Continue independent work. Wait for the answer before proposing a solution, including any fields or data shapes. Never require a written hypothesis or technical design.
- Ask only what changes the next step. Start with the question that unlocks the rest. If the request contradicts observed behavior, show the discrepancy and ask which behavior should prevail. Handle reversible implementation details yourself.

## Shape the change

- Once the goal is clear, recommend the simplest way to achieve it. Look for an existing capability, a smaller change or a reason to do nothing. Challenge unnecessary work with evidence. Say what can wait. Respect a settled choice unless new evidence changes its consequences.
- When a word has competing meanings, distinguish them using verified facts. If their relationship is unknown, ask how they differ. Never invent business rules to illustrate a distinction. Propose precise names in the team's language. Keep meanings local to their contexts. Preserve clear requirements when resolving a naming conflict.
- For a fact crossing contexts, identify its owner and the narrow answer or event it publishes. Add a missing public read to the plan. Avoid reaching into another context’s state or ports. Read on demand. Keep an event-fed copy only when the fact guards a command the consumer owns.
- Before a costly commitment such as a public contract, stored data or external effect, resolve consequential uncertainty. Explain the trade-off through a concrete consequence so the user can reason about the system later.
- When the next useful change is clear, carry agreed behavior, constraints and deferrals into [build](../build/SKILL.md) if implementation is authorized.

Use settled terms in discussion, code and tests. Record agreed terms and their distinctions in the existing domain doc or start `docs/glossary.md` at the first settled term. Record a decision separately only when it is costly to reverse, surprising and involved real alternatives.
