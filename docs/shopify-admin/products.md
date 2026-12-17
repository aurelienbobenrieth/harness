# Products · resource index

[Intent index](README.md) · Products · 17 products with mixed inventory states.

```text
Resource title             View as   Import   Export   More   + Product
Period   Sell-through       Days of inventory          ABC analysis
View     Search and filter                                    Display
Select   Product            Status   Inventory   …             Preview
         └ product detail                        └ cell popover
```

## Metrics

The 1180 × 74 strip sat on the page, followed by 16 px of space, a separate 36 px rounded search bar and a 12 px gap before the table. The search bar had its own shadow. No shared card enclosed the bar and rows. Scrolling down 265 px moved both the strip and search out of view. The column headings stayed just below the page header.

The period button opened a 276 × 164 popover. It offered today, 7 days and 30 days with comparison periods. The 30-day choice was selected. Escape closed it. Three indicators above the list had definition controls. The strip distinguished a measured zero from missing data.

**Transfer.** Keep an indicator if it changes the merchant's next decision. Verify the effect of the period on the data before implying that it also filters rows. [Attribution](analytics.md#attribution) shows a different narrow layout for metrics. [App Home](app-home.md#metrics) has separate APIs for the strip and its data.

## Views and search

[Reconstruct the toolbar](data-views.md) for anchors, pending conditions, sort direction, column choices and saved views.

| Control exercised     | Result                                                                                                                                                                                              |
| --------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Current view          | A menu grouped all products, active, draft and archived views with actions for the current view.                                                                                                    |
| Search and filter     | The editable search opened a list of 18 criteria. Choosing status exposed four values and an inclusion or exclusion operator. Escape went back one level.                                           |
| Query with no matches | Metrics and query stayed visible. The grid gave way to a search icon, explanation, recovery hint and clear action. A polite live region exposed the result. Clearing restored rows.                 |
| Query with matches    | The result count changed. Reset and Save appeared. Reset brought back the original set.                                                                                                             |
| Display               | A 276 × 367 popover on the desktop recheck combined sorting, archived-product visibility and column controls. Drag handles and visibility icons distinguished seven shown and three hidden columns. |

**Transfer.** If the query explains the absence, preserve it and offer a way out. An empty catalog might invite creation or import. That state was not observed.

## Grid

The 1180 px grid had a 31 px header, with 48–52 px rows accommodating wrapped text. Each row combined a checkbox, 36 px thumbnail, linked name, status badge, inventory, category, channel and catalog counts, type, vendor and preview action. Product, inventory, type and vendor had sort controls. Zero stock and untracked inventory were distinct.

```text
Product name  → product detail
Channel count → anchored list of two channels → Esc closes it
Check two     → highlighted rows + mixed header checkbox
              → column headings give way to a selection toolbar
              → count menu, bulk edit, draft action, overflow, selected-only switch
Uncheck both  → column headings return
```

At 390 px the header kept the add icon and moved Export under Page actions. The period became three adjacent buttons. The metrics extended past the viewport. The grid had a 359 px viewport over about 1054 px of content. Selection, image, name and a preview affordance remained reachable in the initial view.

At 390, selecting one row also exposed the count and an Actions menu. [Narrow grid trace](responsive.md#one-screen-several-kinds-of-overflow) covers horizontal scroll, pinned cells, menu focus and clearing. [Page overflow](overlays.md#overflow-before-a-sheet) led to Export separately.

## Export

**When the page had rows, opening Export proposed the current page, even with rows checked. With zero results the default widened to All products.** Current page and Matching results were then disabled. With two hidden checks, Selected remained available. The merchant had to choose it explicitly.

The four populated cases below used a desktop query matching 16 of 17 products. The same choice states held at 820 and 390 with a query matching 11.

| Query      | Checked rows | Selection choice | Matching-results choice |
| ---------- | ------------ | ---------------- | ----------------------- |
| None       | 0            | Disabled         | Disabled                |
| None       | 2            | Enabled for 2    | Disabled                |
| 16 matches | 0            | Disabled         | Enabled for 16          |
| 16 matches | 2            | Enabled for 2    | Enabled for 16          |

The centered modal took focus over a backdrop. Its 620 × 448 surface held a title and close button, explanatory text and help links, the scope group, a separate spreadsheet or plain CSV group, then cancel and export actions. Spreadsheet format was selected initially.

```text
2 checked → open Export → choose the 2 checked rows → Esc
          → focus returns to Export, 2 rows still checked
          → reopen → current page selected again
```

At 390 px, Page actions → Export opened a 390 × 544 sheet aligned to the bottom. Primary and cancel actions stacked at full width. Escape returned focus to Page actions.

### Hidden selections

At 820, resetting the query kept two checks. A narrower search returned one unrelated row. The count still read 2 selected while the page checkbox was clear. Checking the visible row brought the total to 3. Clearing the master checkbox brought it back to 2. Turning on Show all selected replaced the single result with the two hidden rows. Export still offered two selected and one matching. Escape restored focus to Export.

```text
Page                     Checked IDs   Master                Proposed export
1 unrelated result       2             clear                 current page
same row checked         3             checked               n/a
clear page               2             clear                 n/a
show all selected        2             checked               current page
return to results
then search, no match    2             grid absent           all products
clear search             2             selection visible     n/a
```

Dashes indicate a scope that was not probed in that step.

At 1440 and 820 the selection toolbar put a 90 × 24 count at x270, then Bulk edit, Set as draft and a 24 px Actions button at x519. Its switch sat 159 px from the right edge of the table. At 390 the count moved to x50, Actions to x144 and the 32 × 16 switch to x216. Bulk edit and Set as draft no longer occupied separate slots. Turning on the switch expanded the count to 142 px, moving Actions to x196 and the switch to x227. This last movement used space normally reserved for the right gutter.

With no matches and no checks, the broader default was observed at all three widths. With two hidden checks and no matches it was observed at 820. Search and selection can outlive a hidden grid. Export choices reset independently.

**Transfer.** Model the query, checked IDs, projected rows and pending dialog choice separately. A master checkbox describes the visible page. Make scope and count explicit before confirmation. For sensitive exports or changes, require a deliberate scope choice if the current scope becomes unavailable. Copying this default into a bulk update could silently target an entire store.

## Measurements for reconstruction

[Local exercise](examples/products.html) · [Measured checks](examples/README.md)

| Viewport width | Metrics        | Toolbar         | Heading strip   | First product   |
| -------------- | -------------- | --------------- | --------------- | --------------- |
| 1440           | 236,57 1180×74 | 236,147 1180×36 | 236,195 1180×31 | y227, height 52 |
| 820            | 236,57 560×74  | 236,147 560×36  | 236,195 560×31  | y227, height 52 |
| 390            | 16,53 359×151  | 16,220 359×44   | 16,276 359×31   | y308, height 52 |

These are initial visible rectangles. Some rows took 49 px. At 390, opening Export changed the visible underlying width from 359 to 370. Compare like states before tuning a breakpoint. Track widths in display order, rounded independently in CSS pixels, were

```text
1440         36  48  211  106  162  106  106  106  106  151  44
820 / 390    36  48  200   74  162   72   83   80  102  151  44
```

The first two cells carry selection and thumbnail. The third carries the title. The last carries the row action. Use intrinsic overflow before squeezing the title below recognition. At 820 and 390 the sum of rounded tracks is 1052. Allow fractional layout to differ from that sum.

| Width | Export          | Close   | Cancel        | Export products |
| ----- | --------------- | ------- | ------------- | --------------- |
| 1440  | 410,226 620×448 | 986,242 | 810,630 64×28 | 882,630 132×28  |
| 820   | 100,366 620×448 | 676,382 | 500,770 64×28 | 572,770 132×28  |
| 390   | 0,300 390×544   | 346,316 | 16,800 358×28 | 16,764 358×28   |

Close occupied a 28 px square. Radio options took 28 px each except the first format option at 390, which wrapped to 48 px with its radio on the first line. Both actions sized to their label. Export products added 6 px leading padding, a 20 px icon box and a 2 px gap. Its 92.36 px label in ShopifyInter produced 132.36 at 1280. At 390 the sheet's scroll lock removed the 11 px root scrollbar, so the sheet spanned 390. The draft's custom item dialog kept the scrollbar and centered 358 px within 379. Footer order visually reversed when stacked. Compare the [custom line editor](drafts.md#the-line-editor), which kept its actions on one line.

## Limits

No export, saved view, column edit, import or bulk change. Selection across pages was [exercised on Discounts](editing.md#a-selection-is-larger-than-one-page). Its behavior on Products, screen reader announcements and submission outcomes remain unverified. No exported file was inspected.
