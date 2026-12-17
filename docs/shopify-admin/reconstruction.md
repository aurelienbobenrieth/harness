# Reconstruct a merchant task

[Intent index](README.md) · [Measured routes](inventory.md) · [App Home](app-home.md) · [Language](merchant-language.md)

[Compare an open control with a local capture](examples/compare.html) · [Visual inspection steps and behavior checks](examples/README.md#compare-the-rendered-result)

## Take the shortest path to a reference

Pick a working example with the same unit of work. Compare a sibling that looks similar and makes a different decision. Use the same width, store state and data density. A first-use illustration tells you very little about a populated table. An empty table after search needs a way back to results.

| First instruction      | Inspect                                | Contrast                                     | Deciding behavior                                                                                                |
| ---------------------- | -------------------------------------- | -------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| “Make an index”        | [Products](products.md)                | [Users and Markets](tables.md#framed-tables) | What do rows belong to, and which actions act on the checked set?                                                |
| “Add numbers above it” | [Product metrics](products.md#metrics) | [Analytics](analytics.md#dashboard)          | Can the list remain useful if the metrics are unavailable? Does tapping a number navigate, filter or do nothing? |
| “Add another panel”    | [Metaobjects](tables.md#mixed-pages)   | [Attribution](analytics.md#attribution)      | Which noun does the new region represent? Which controls should affect both?                                     |
| “Open the item”        | [Product](product.md)                  | [Variants](product.md#variants)              | Does the merchant need independent history or rapid switching inside the parent?                                 |
| “Add something”        | [Order composition](drafts.md)         | [Type chooser](overlays.md)                  | Does choosing commit a local value, stage a line, or route to a new editor?                                      |
| “Change a default”     | [Settings](settings.md)                | [Notification preview](notifications.md)     | Does the change affect one object, a group or the whole store?                                                   |

When intent is clear, proceed. If two answers would change what gets saved, sent or shown, ask about one realistic case first. Treat the allowed action, affected objects and consequences as product decisions. Appearance cannot grant permission.

## Trace the smallest complete journey

Use this as a design check, without turning it into a required deliverable.

```text
Entry and context        source link / history + active store + permissions
Page identity            title, parent, primary action, overflow
Work area                filter or edit scope, results, side context
Nested interaction       invoker → temporary values → confirm or cancel
Durable change           request → accepted value or visible recovery
Exit and re-entry        history, query, selected IDs, scroll, focus, saved draft
```

Record what changes together. A period picker, a saved list view and a checked set can be independent. A parent draft and its open child picker can have two discard actions. Keep ownership explicit. A URL may own the query, a server record owns persisted data, and a dialog owns a pending choice. Derive counts from the same population as the action whenever that is the intended scope.

## Match the composition before the paint

1. Use [the inventory](inventory.md) for a measured sibling. Place heading, primary action, support text, main noun, secondary groups and exits in reading order. Compare where the first useful row or field begins.
2. Use the target app's actual content box. Compare the table edge with its enclosing edge at the same width. Decide whether overflow belongs to an inner grid, a metric strip, a scrolling dialog body or the page. A cropped screenshot cannot tell you.
3. Render long names, one and several selections, a missing value, zero, a partial setup, failure and retry. Check the first blocked action and what unblocks it. If the workflow involves sending, also check repeated submission and unknown outcomes in a safe test fixture.
4. Use [supported primitives](app-home.md) for semantics, focus, host actions and theme inheritance. Compare [geometry and motion](visual-language.md) and [glyphs](icons.md) only after layout and behavior match.
5. Where a primitive falls short, keep the difference local. An app-owned adapter can take data, scope and events while the host owns navigation. Check the same behavior against both renderers before removing a fallback. Avoid selectors into private markup, private image URLs, copied assets and hand-built replicas of the surrounding Admin.

Try [the three offline examples and their checks](examples/README.md) to see which measurements distinguished a plausible first render from the reference.

## When to go live

Stored evidence is enough to choose a layout family or reason about a known interaction. Reinspect the closest current peer when a missing behavior affects a decision, the component version changed, a custom gap needs optical matching, or two plausible references differ. A single measured opener and a narrow exit can be more useful than revisiting the whole application.

For exacting work, compare rendered states on the same host, language, content size, zoom, font readiness and scrollbar treatment. Align the content edges first. Compare title baselines, gaps, wrapping, density, overflow and target sizes. Use cropped comparisons with synthetic content or mask changeable store values. Confirm the same keyboard sequence, focus destination and result. For animation, compare start and end geometry, properties, timing and interruption. A final image only tests one frame.

Use real touch devices before claiming mobile equivalence. Exercise keyboard appearance, browser chrome, safe areas, orientation, scroll lock, tap outside and Back. Test reduced motion, increased text and a keyboard-only pass. The three browser widths in this catalogue give checkpoints. Derive breakpoints by varying available space around the first failure of the actual component.

## Verify interaction states against the reference

Compare equivalent data, width, zoom, locale and **host mode**. Include the frame in a standalone comparison. For embedded content use the actual available app width inside Admin. A blank margin can have the correct width while hiding a missing navigation system.

| Capture both sides after                                            | Reject the reconstruction if                                                              |
| ------------------------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| [Fold the rail, hover Products, open global search](host.md)        | Focus escapes, the parent loses its active state or the work surface leaves a dead gutter |
| Open Status, choose two values, then Escape                         | A single choice closes the menu or the canceled edit changes the results                  |
| Apply a condition, edit it and click outside                        | The retained query, chip, count and results disagree                                      |
| [Display → Created → Product title](data-views.md#sort-and-columns) | A header claims the initial sort, direction resets, or the parent closes with the child   |
| Save view as, before typing                                         | The dialog fills the viewport, the counter is missing or Save starts enabled              |
| Open Menu at phone width, close and return                          | The page moves independently of its header, can still receive clicks, or loses the query  |
| Change a draft and follow a link                                    | A canceled exit loses edits, or the embedded app duplicates host actions                  |

Check the opening frame, settled state and return. Compare pixels after motion settles and inspect choreography separately at normal speed and with reduced motion. The [offline probes](examples/README.md) sample geometry and event outcomes. Compare the actual paint as well, especially icon weight, typography, clipping, focus and elevation. A green check count measures only the assertions in the fixture.

## What counts as evidence

- **Observed** means a layout, control or state was present. A control's name alone cannot establish what happens after activation.
- **Exercised** means the interaction note describes the action and what followed. Check the specific branch and width.
- **Proposed** means a transfer rule, a new product flow or a test. Keep it open to counterexamples.
- **Unverified** includes anything beyond a permission gate, unsampled data or device states, and post-submit results that require a write.

A completeness claim needs a known set of reachable states for a given role and app version. Track paths per task. For each, compare entry, successful action, failure or cancel and re-entry at relevant widths. Counting URLs or multiplying a single desktop observation by three would overstate coverage.
