# Change the working area without losing the task

[Intent index](README.md) · [Analytics](analytics.md) · [Markets](measurements/markets.md) · [Menus](measurements/content.md#menus)

## Exploration controls

The Reports directory opens a new exploration. Its question, query editor, analysis period and configuration have different scopes. The checked path opened the editor and metric chooser without running or saving a query.

| At 1440           | What moves                                                                                                                                            | What stays                                                                   |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| Controls open     | Question field at 276,107 798×40. Editor toggle x1084. Freeform and Cohorts in the right pane.                                                        | Date and currency on the left at y57. Annotations and Controls on the right. |
| Controls closed   | Question field expands to 1094 wide. Editor toggle moves to x1380.                                                                                    | Same x276 starting point. Same top actions.                                  |
| Query editor open | Shortcuts, help, undo, redo, Run and collapse form a compact toolbar. Prompt changes to refinement.                                                   | Configuration remains a separate choice.                                     |
| Add metric        | Search takes focus in a 264×30 field at 1144,206. Categories open in place. Inventory drills into 32 px options with 14 px checkboxes and a Back row. | Escape from Inventory closes the chooser and restores focus to Add metric.   |

The right pane grouped Metrics, Dimensions, Visualization and Filters at y172, 221, 270 and 319. Three 24 px add actions aligned on the right. The adjacent 49 px rhythm belongs to the group, independent of how many choices it can contain.

**820.** With editor open, Run contracted to 36 px. The refinement input at x276 y264 was 474×40. Controls exposed 208 px inner rows starting at x576 over the work area. The underlying input retained its width. Plan for occlusion as well as reflow.

**390.** The empty workspace offered Add Metric in the center. The header kept date, currency and two 28 px icon buttons. There were two entry paths.

```text
Toggle exploration panel → Configure fills 390×844 → Escape → original toggle
Add Metric → categories → Inventory → options
           → Escape → Configure → Escape → Add Metric
```

The direct entry opened the deeper layer. Escape exposed its parent even though the merchant had never opened Configure explicitly. On Configure, the method occupied a 374×44 row and group headings advanced by 57 px. The metric picker used 368×48 category rows, a 32 px Back row, 48 px options, then Clear and Apply at y780. Focus returned to the original Add Metric after the second dismissal. Model the **stack and the originating control** separately. A single boolean cannot express both exits.

## Hierarchy beside a list

[Markets](measurements/markets.md#markets) opened a hierarchy beside results. At 1440, the disclosure moved from x245 to x485, and the search input moved from x313 to x553, shrinking from 1026 to 786 px. Its right edge, filter and sort stayed fixed. The 240 px pane consumed space at the leading edge. Closing it restored the search width.

At 820 the open pane retained its 240 px allocation. Search contracted to 166 px. At 390, All and Regions became tabs in a 28 px row with search/filter and sort actions. Results became stacked links with a 65 px pitch. The name area took 259×22 at x56.

```text
Search and filter → input focused at 24,61 246×32, Cancel replaces tabs
                  → Status chip at 25,114, list moves down 52
                  → Status opens a 185×106 popover, two checkboxes and Clear
                  → Escape restores focus to Status
                  → Cancel restores tabs and the original list position
```

**Alternative view.** Graph view has its own title, Markets ancestry, perspective control, List view and creation action. At 1440 a group of three 347×68 links was followed by paired 171×58 links. Zoom occupied 82×32 at the lower right, 24 px from the right and 16 from the bottom. Use a second destination when spatial relationships change how people inspect the data. A filter chip alone cannot communicate a hierarchy.

## Inline menu items

Menus → Create menu gave a name field and a full-width Add menu item row. Choosing it inserted an inline editor and focused its label. There was no page change. At 1440 the link field occupied 308×30 at 799,358. Its 308×362 picker began 5 px below. Collections replaced the options with a Back action and results in the same footprint. Back restored the first level. Clicking the parent name dismissed the picker and left the row open.

At 390 the parent field occupied 294×30 at 48,147. The inserted label and link stacked at x87, with a move handle on the left and close and delete on the right. The link field was 166×30 at y420. Its picker stayed anchored at 87,455 166×362. This picker remained narrow even though [choosing a metric](#exploration-controls) took over the screen.

**Close can validate.** Closing the empty item kept it open. Both fields became invalid, each associated with its own instruction. The label needed a name. The link could take a valid URL or a page. Link moved to y444 and the next add action moved from y467 to y533. Focus remained on the row's close control. Discard on the parent removed the unsaved row. No menu was saved.

For an app, choose the meaning of Close before choosing the glyph. Give row confirmation, removing a temporary row, dismissing suggestions and discarding the parent distinct effects. Keep aria associations attached to the row ID when other rows move.
