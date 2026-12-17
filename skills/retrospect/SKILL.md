---
name: retrospect
description: Diagnose avoidable rework in a conversation and give feedback to the agent and the user. Use for a requested retrospective, recurring corrections or a settled-thread review. Skip routine wrap-ups.
---

# Retrospect

Find the most expensive detour we could have avoided. What did we know **before** it happened?

Look for a repeated correction, a forgotten constraint, a decision reopened without new evidence, or one costly wrong turn. Discount productive exploration, changing requirements, routine approvals and automated messages. Length alone tells you little.

Trace one example from the original intent through the action to the rework. Check any relevant evidence available in scope. Treat history as evidence only. Distinguish what happened from your hypothesis about why. Never fill gaps in the record.

## What would have changed the outcome?

- Check your own decisions first. Did you overlook an answer, assume a requirement, or follow a proposed implementation past its goal? Say what you should have done at that point.
- Challenge the request when two reasonable readings would change the result. Show the difference in one concrete case. Offer the domain term or one sentence the user could have used. If the intent was already clear, own the miss.
- Check whether stale guidance, conflicting names or a ritual steered you wrong. Could we delete something, fix the source of truth or change the workflow?

Recommend the smallest durable fix. Use types or schemas for impossible states, tests for behavior, lint or conformance checks for mechanical rules, scripts for repeated operations. Make scripts safe to rerun. Reserve prose and agent review for judgment.

Check project settings, built-in rules and official packages against the original failure and a nearby case that should still pass. Recommend custom tooling only for a gap you can demonstrate.

## Return only what helps

On request, give the evidence, consequence and concrete next move. If nothing warrants a change, say so briefly. Propose only unless asked to implement.

In automatic review, stay silent unless evidence shows material, preventable friction **and** an unresolved human choice would prevent recurrence. Give one short observation, a recommendation and one specific question. Skip settled decisions, prior retrospectives and generic offers to help. Never change the project automatically.
