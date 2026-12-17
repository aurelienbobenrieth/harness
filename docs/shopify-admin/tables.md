# Choose a table by what its rows do

[Intent index](README.md) · [Analytics observations](analytics.md) · [App Home implementation](app-home.md)

**Follow one row, one control and one change of width.** Decide what the merchant is working on before choosing a frame. These are working defaults inferred from the [sampled surfaces](inventory.md). Shopify documents [page width](https://shopify.dev/docs/apps/design/layout). The choice of frame remains a design judgment.

## Pick the job first

| Merchant action                     | Starting composition                                                                           | Test the choice                                                                                                       |
| ----------------------------------- | ---------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| Find records and act on them        | Wide index. Optional metrics strip, then views/search, then rows.                              | Could the merchant still do the task if the metrics disappeared? [Products](products.md#grid)                         |
| Work on one part of a larger object | Group the local controls and table inside the parent.                                          | Can the merchant switch views while keeping the parent and current child? [Variants](product.md#variants)             |
| Monitor several outcomes            | Shared controls over panels. Give each panel a title, local state and destination when useful. | Can one panel be empty while others remain useful? [Dashboard](analytics.md#dashboard)                                |
| Explain a number                    | Keep the visualization and breakdown together.                                                 | Do both represent one result? What column gives a scrolled value meaning? [Report](analytics.md#directory-and-report) |
| Navigate to a setting               | Group destination links with a consequence and navigation cue.                                 | Is there anything to compare across columns? [Notifications](notifications.md#settings)                               |

## Choose the frame separately

Start flat when the collection is the page. Add a persistent frame when a toolbar and its rows form a local task within another workspace. Start with independently titled panels when the merchant scans several results. Check the choice against a sibling on the same surface.

Inspect the outer edge around controls and rows, separately from the page shell, search pill and rounded header cells. Move the pointer through the gutter and into a blank part of the panel. A boundary visible only on hover can explain which rows a report action owns. Shrink the available width and see which elements move together.

## Flat indexes

| Observed at desktop                                | Above the headings                                | What varies                                                                             |
| -------------------------------------------------- | ------------------------------------------------- | --------------------------------------------------------------------------------------- |
| Products, Orders                                   | Period and indicators, then a separate search bar | Three product metrics fit. Six order metrics extended beyond the visible strip.         |
| Inventory, Discounts, Segments, Markets → Catalogs | Search or view controls directly above the rows   | Same wide layout without metrics, even with one catalog row.                            |
| Customers                                          | Collapsible query editor, then search             | Expanding the editor moved the headings from y=173 to 330. The table stayed full width. |
| Analytics → Reports                                | Report search and sort                            | A report opens from its name. The row action is Pin. No selection column.               |

All these grids measured about 1180 px across with 31 px headings. A sticky heading can outlive the search controls during scroll, as on [Products](products.md#metrics).

### Where the first row starts

Measured table origins, including the header. Compare siblings before deciding how much space to reserve.

| Page                                 | y at 1440 / 820 / 390 | What changes                                                                                    |
| ------------------------------------ | --------------------- | ----------------------------------------------------------------------------------------------- |
| Draft orders, Collections, Discounts | 105 / 105 / 109       | Rows follow the short toolbar.                                                                  |
| Customers                            | 173 / 173 / 177       | Query context adds height at every width.                                                       |
| Products                             | 195 / 195 / 276       | The [period controls and metrics](responsive.md) need extra room on narrow screens.             |
| Orders                               | 189 / 189 / 325       | This strip grows more than the Products strip. Avoid one shared fixed height.                   |
| Marketing                            | 348 / 374 / 572       | A ranking inside a broader performance page. Its leading edge is inset 16 px from a wide index. |

Files began at x316 with width 1100 on desktop and x236 with width 560 at 820. At 390 it began at x16. The same toolbar height can accompany different horizontal hierarchies. Compare the row edge, toolbar and page actions independently.

## Framed tables

| Observed at desktop  | Persistent boundary                                                                                                    | Interaction or distinguishing control                                                                                |
| -------------------- | ---------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| Settings → Locations | Under All locations, the 784 px card includes the toolbar and a 764 px table. Default location has its own area below. | Display options opened sorting and visibility controls for POS subscription and status. Escape closed them.          |
| Settings → Users     | One 784 px card. A 10 px inset per side leaves 764 px for rows.                                                        | All, Active and Pending tabs, search, sort and a selection column. At 390 px the frame and column headings remained. |
| Product → Variants   | Local controls and the 728 px comparison sit inside the product.                                                       | Switching back to details restored the current child.                                                                |
| Markets              | A 1 px outline encloses search and the table. The 1180 px frame has 20 px corners and a 37 px header.                  | Opening the tree took 240 px, leaving a 940 px frame. Closing it restored the index.                                 |

**Counterexamples.** Users is the only section and still has a card. Markets is a full-width index outside Settings and still has a frame, even with the tree closed. Its sibling Catalogs is flat. The tree explains why grouping the market controls with their rows is useful. It cannot establish why Shopify chose the border. A difference between releases or teams is unverified.

Infer behavior from the controls. Both Products and Users have selection. Products and Variants have similar row heights. Only Variants offers the observed switch to a child editor. Copying a frame tells you little about which selection state to preserve.

## Mixed pages

Content → Metaobjects is a useful stress test. Record the noun each region operates on.

```text
Entry shortcuts, 582 px                  Recent entries, 582 px
┌ Storefront ┐  ┌ Web pages ┐            ┌ Recent entry link ┐
└────────────┘  └───────────┘            │                   │
┌ Active ────┐  ┌ Draft ────┐            │ View all entries  │
└────────────┘  └───────────┘            └───────────────────┘
                  16 px gap before definitions
View    Search definitions                            Display
Definition name                 Added by              Entries
```

The count tiles were links. Selecting **Active** opened Entries with the Active view selected. The table below the tiles listed **definitions**. At 390 px the four shortcuts were absent, while Recent entries and the definitions index remained. The index kept its columns. This observation does not establish a general hide-on-mobile rule.

For an app, name the destination and scope of each number.

- **Context for one collection.** Place a short strip above the index. Specify whether a period changes just the indicators or also the rows.
- **Shortcut to a different collection.** Give the destination its own label and region. Keep an accessible path to it if the narrow layout omits the shortcut.
- **Several independent questions.** Use titled panels with local loading, empty and error states. A shared date control can sit above them. See [Attribution](analytics.md#attribution) for two local tables on a white page.
- **One result in two forms.** Bind the chart and its table to the same query. Keep time range and comparison in sync through loading and failure.

### Example transfer · payment mandates

A count of mandates awaiting review could open a filtered view of mandates. A disconnected provider needs a setup action that survives an empty result. If the count is of failed **attempts**, a mandate can explain several failures. Label the destination accordingly and open the attempts breakdown. A count of attempts cannot promise the same number of mandate rows.

Check one populated and one empty state, then narrow the container. Document an unresolved difference if the evidence stays mixed.
