# From Admin behavior to App Home components

[Intent index](README.md) · [Choose a composition](tables.md) · [App requirements](https://shopify.dev/docs/apps/launch/shopify-app-store/app-store-requirements) · [Host and App Bridge](host.md) · [Custom list controls](data-views.md)

**Match the merchant's task first.** Identify the interaction that must survive a narrow layout and the smallest gap the app must own. Check the target app's [scripts and types](https://shopify.dev/docs/api/app-home/latest/web-components/versioning). The baseline here is App Home with Polaris 2.0 and Analytics UI 1.0. Before building custom controls, check the [Polaris 2.1 release candidate](polaris-2-1.md) for tables, embedded headings and payment workflows.

## Choose a frame

| Target                                 | Public starting point                                                                                                                                                                                                                                                | Boundary                                                                                                               |
| -------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| [Wide index](tables.md#flat-indexes)   | [Page](https://shopify.dev/docs/api/app-home/latest/web-components/layout-and-structure/page) with `inlineSize="large"`. Stack the toolbar and table on the page.                                                                                                    | The `aside` slot renders only at `base`. For a wide canvas with a collapsible rail, compose columns inside the page.   |
| [Local table](tables.md#framed-tables) | [Section](https://shopify.dev/docs/api/app-home/latest/web-components/layout-and-structure/section) groups a task and supplies heading hierarchy. `padding="none"` lets the table reach its edges.                                                                   | Shopify owns the contextual surface. Use a single deliberate inset for a toolbar or rows when the task needs it.       |
| [Mixed page](tables.md#mixed-pages)    | [Query container](https://shopify.dev/docs/api/app-home/latest/web-components/layout-and-structure/query-container) around a [grid](https://shopify.dev/docs/api/app-home/latest/web-components/layout-and-structure/grid). Change the columns with available width. | Place independent regions in separate cells. Preserve the reading order and access to essential actions as they stack. |

## Tables

The [Polaris 2.0 table](https://shopify.dev/docs/api/app-home/v2.0/web-components/layout-and-structure/table) offers a `filters` slot, pagination, loading and mobile field roles via `listSlot`. With `variant="auto"` it becomes a list on narrow screens. The app supplies search and sort controls. The following starting points assume 2.0.

**On 2.1 RC**, try the [built-in filters, views, sortable columns, sticky header, nested rows and bulk actions](polaris-2-1.md#replace-an-index-toolbar) first. Recheck the need for local controls against the same Admin interactions.

| Task                              | Start with                                                                                                                  | What to check                                                                                                                    |
| --------------------------------- | --------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| Read one channel at a time        | `s-table` with the name as `primary` and values as `labeled`. [Attribution](analytics.md#attribution) shows the transition. | Verify that long labels, zeros and missing values stay associated with the right channel.                                        |
| Select products for a bulk action | Keep view, checked IDs and current action in the app. Compose selection controls and a toolbar.                             | Test selection, focus and [export scope](products.md#export). The Admin's heading replacement may need a separate app toolbar.   |
| Compare hourly values with totals | Try fewer columns or smaller pages with `s-table` first.                                                                    | If losing the shared axes breaks comparison, use a local semantic HTML table with scoped overflow and sticky headers in the app. |

### A replaceable comparison table

For the last case, keep the query, column identities, row identities, totals and sort state outside the renderer. Pass labeled data in and a sort request out. Reuse public controls around it. Own just the table markup and necessary styles. Avoid a second data model, private Admin selectors, shadow-root patches and a generic grid framework.

A useful substitution test is to scroll to a late hour and a distant metric, identify the hour, metric and comparison total, then sort by keyboard without losing the active control. Check a narrow container, zoom, long translated labels, zero and missing values. Use the same behavior checks for a future public renderer. Remove the local markup and CSS when it passes. A difference in corner radius alone does not justify this work.

## Metrics

[Analytics UI](https://shopify.dev/docs/api/app-home/latest/web-components/versioning#adding-analytics-to-your-app) ships separately. Verify App Bridge, Polaris, the analytics script, query access and the target shop's data before promising a native chart.

- **ShopifyQL metric.** [`s-shopifyql-metric-card`](https://shopify.dev/docs/api/app-home/latest/web-components/analytics/metric-card) runs one query and handles rendering, loading and errors. A report link can lead deeper.
- **Horizontal strip.** [`s-metrics-bar`](https://shopify.dev/docs/api/app-home/latest/web-components/analytics/metrics-bar) lays out cards and scrolls on overflow. Its optional picker emits a change. Update the intended queries in the app and decide separately whether the index changes.
- **Stacking panels.** For [Analytics](analytics.md#dashboard), the narrow behavior suggests a responsive grid of cards. A scrolling strip would change that behavior.
- **App-owned numbers.** For provider data unavailable through ShopifyQL, compose headings, values, units and links with public primitives. Add a custom visualization only when the merchant needs to read a relationship the values cannot convey.

## What to cache and when to look live

Keep public names, version, source, behavior and a few dated measurements beside each example. At a 16 px root, these [App Home spacing keywords](https://shopify.dev/docs/api/polaris/using-polaris-web-components#spacing-sizes) give useful starting points for `gap` and `padding`.

| Example measurement                     | Public spacing candidate |
| --------------------------------------- | ------------------------ |
| 8 px                                    | `small-200`              |
| 12 px between Products toolbar and rows | `small`                  |
| 16 px inside the variant area           | `base`                   |
| 20 px report chart inset                | `large`                  |
| 24 px dashboard gutter                  | `large-200`              |

These are rem-based spacing equivalents. A measured 20 px radius provides no evidence of a particular spacing token. Prefer the public properties of [Box](https://shopify.dev/docs/api/app-home/latest/web-components/layout-and-structure/box) for background, radius and borders. Keep unavoidable custom style values scoped to the renderer. Never depend on an undocumented Admin variable.

| Situation                                                                   | Cheapest useful comparison                                                                                                                                                  |
| --------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Known pattern, matching public API                                          | Use the local recipe and check the running app at wide and narrow sizes.                                                                                                    |
| Different library version or new public capability                          | Check the relevant public reference and installed types first. Revisit only affected adapters.                                                                              |
| Unseen interaction, conflicting examples or a fidelity gap that affects use | Compare the closest live Admin sibling and the app at the same width, locale and data state. Exercise just the discriminating action, including hover or focus if relevant. |
| No matching live state available                                            | Name the unverified behavior. Keep the public default where it still serves the task.                                                                                       |

A durable observation records **intent → composition → triggering action → what changed and stayed → narrow behavior → public fit and gap**. Retain the counterexample that would change the choice. Update the shared reference once when a new measurement changes a decision.
