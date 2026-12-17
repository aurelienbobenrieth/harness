# From an internal tool to a merchant workflow

[Intent index](README.md) · [Drafts](drafts.md) · [Tables](tables.md) · [Overlays](overlays.md)

## Translate one task at a time

Find the record the merchant recognizes, the decision they can make and the evidence they need. Check existing labels, help, support language, API fields, permissions and event timing. Ask about observable behavior when two plausible readings would produce different work. Do not ask the merchant to choose a layout or design a schema.

For example, “review failed mandates” could refer to a failed attempt on a valid mandate or a revoked mandate. **After a payment fails and a retry succeeds, should the mandate still appear in the work list?** That answer changes the unit, default filter, count and action.

## Shape the page around the decision

Working example for a hypothetical payments operations app. Confirm domain behavior before adopting these labels. No access to actual operations data is needed.

| Internal concern        | Merchant decision                                 | Starting point                                                                                                    | Keep out                                                    |
| ----------------------- | ------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------- |
| Provider credentials    | Can I start accepting payments?                   | Settings parent → provider detail, connected state, one next step                                                 | Secrets, log output and provider-specific IDs in the header |
| Exceptions              | Which items need me now?                          | Saved view on mandates if the mandate owns the status. Dedicated queue only for assignment, priority or ordering. | Summary metrics unrelated to the work                       |
| Repeated attempts       | What happened on this mandate?                    | Record header with status, chronological events, local attempts table, contextual rail                            | Separate top-level navigation for every database entity     |
| Failed attempt count    | Which attempts account for that total?            | Count link to the same filtered attempts, with period and timezone intact                                         | Link to a different unit with a misleading count            |
| Anomaly over time       | Is this getting worse?                            | Comparison controls over a trend and labeled breakdown. A report route if exploration has its own history.        | Chart on every list by default                              |
| Updating a shared rule  | Who will be affected?                             | Settings summary → editable rule, scope, timing, preview, discard and save                                        | Implicit activation merely by visiting the page             |
| One irreversible action | What changes for this merchant or their customer? | Named action, affected scope, consequence and recovery if any                                                     | Broadening a checked subset on open                         |

A queue can share an index with ordinary records. A queue whose ordering or ownership changes as work is claimed may need a separate route. A KPI without a decision, comparison or useful destination can be omitted. A single status badge can be sufficient.

## Navigation and copy

Use the merchant noun in the destination, the record identity in detail, a verb for the next action and an outcome for the status. Prefer sentence case. Keep one name for a concept across the title, filter, empty state and event history. Localize the unit, plural, date, time zone and currency before measuring wrap.

| Situation                 | Example copy for the app                                         | Check                                                       |
| ------------------------- | ---------------------------------------------------------------- | ----------------------------------------------------------- |
| No setup                  | “Connect a provider to see mandates.” · Connect provider         | Is connection actually required?                            |
| Connected and no work     | “No mandates need review.” · View all mandates                   | Is the complete list available?                             |
| Search hides results      | “No mandates match these filters.” · Clear filters               | Keep query and current view visible                         |
| Row with a pending action | “Awaiting approval”                                              | Name the responsible party if unclear                       |
| A retry failed            | “The retry failed. Review the provider response.” · View details | Only if there is a readable, safe response                  |
| Outcome unknown           | “We couldn't confirm the result.” · Check status                 | Avoid an immediate retry when it could duplicate the effect |
| Blocked edit              | “Only store owners can change this setting.”                     | Use the actual capability and recovery path                 |
| Scope confirmation        | “Pause 3 mandates?” · Pause mandates                             | Explain the effect on scheduled payments before committing  |
| Saved rule                | “Rule saved.”                                                    | Confirm only after the authoritative result                 |

Make compact actions intelligible without nearby headings. In the draft composer, “Product” and “Custom item” became “Add product” and “Add custom item” on narrow screens. Narrower can require **more** text. Keep the accessible name aligned with the visible label.

## State ownership

```text
URL or route        destination, record, meaningful query and comparison
List interaction    checked IDs, page and focus anchor
Edit session        saved baseline, current draft and pending operation
Dialog              tentative scope or selected lines
External result     actual provider status and effective time
```

Derive counts and controls from those owners. Specify what survives Back, Escape, resize, a saved view change and data refresh. Keep “not loaded”, “zero”, “not calculated”, “hidden by permission” and “request failed” distinct. Use inline help for a constraint before submission, an inline error with recovery after a rejected value and a persistent page warning for a condition that still blocks work.

## Acceptance walkthrough

Connect a provider, leave setup unfinished, return, find one item through the work count, inspect two attempts, open an action and cancel it. Verify the same query, row and scope on return. Repeat with no matches, missing permission and an unknown outcome in a sandbox. Follow the same journey at the three widths. If the flow depends on hovering, scrolling a disconnected column or deciphering a raw status code, change the design.
