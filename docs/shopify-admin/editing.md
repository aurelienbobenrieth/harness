# Editing across scopes

[Choose by intent](README.md) · [Products](products.md) · [Order drafts](drafts.md) · [Overlays](overlays.md)

## A selection is larger than one page

The Discounts index had more than 50 records. At 1440 × 1350 the first page exposed 50 rows, a disabled Previous button and an enabled Next. The pager floated in a white pill at (232,1294), 138 × 40. Two 28 px buttons bracketed the page range. At 390 × 844 the pager followed the long list, at (16,5806), 359 × 40, with the arrows adjacent on the left. It was well below the fold.

```text
Page one      Check one row       → 1 selected, 24 high count control
Page two      Next                → 1 selected, visible row boxes clear
Narrow width  Show all selected   → Showing 1 selected, only that record, no pager
Wide again    Uncheck that row    → regular index and pager return
```

This changes the model for any paged action. Store checked IDs independently of visible rows. Project those IDs into each page. The master control describes its own scope. Do not copy its state into the global count. “Show all selected” is a temporary projection of the set. Resizing did not create a new set. Changing the query on [Products](products.md#hidden-selections) preserved even hidden checks. Confirm this independently on other indexes. [Export](products.md#export) has its own proposed scope.

## A work grid is a destination

Products → two checked rows → Bulk edit opened a different workspace. The index toolbar disappeared. Undo, Redo and Columns occupied the upper right. This grid has independent cells, including nested rows, editable status and category controls. The number of visible work rows need not equal the number of selected parents.

| Viewport   | Grid origin and size | Column chooser                                                                                                                                           |
| ---------- | -------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1440 × 900 | (60,56) 1201 × 192   | Columns at (1330,16), 90 × 28. White anchored panel (1120,48), 300 × 798, radius 16. Search at (1162,56), 232 × 29.                                      |
| 820 × 1180 | (60,56) 1201 × 192   | Still anchored. Panel (484,48), 316 × 1120. The whole grid no longer fits.                                                                               |
| 390 × 844  | (0,69) 1201 × 192    | Back on the left. Page actions → Undo, Redo, Columns in 92 × 32 rows. Columns opens a dialog (16,30), 358 × 784, radius 24. Search at (60,98), 292 × 30. |

The five visible header tracks measured 400, 160, 240, 240 and 160 px for identity, state, taxonomy, vendor and price. Header height was 32 px. Narrow Escape returned focus to Page actions. Back returned to the index with a return affordance for the bulk editor. No field or column was changed.

**Transfer.** When editing many attributes repeatedly, preserve both row identity and column labels. Keep edits keyed by record and field through horizontal scrolling. An index with a single command for many IDs should keep its toolbar. A spreadsheet needs a separate focus model. Test navigation within and between cells, entry into an editor, Escape without losing other edits, undo scope, paste boundaries and partial rejection before offering this surface. Prefer native controls for editing. A simple table with a detail editor often covers the need without a custom grid.

## Create product

The 1440 creation page put status and publication in the side region, media above title and description in the main region. The 776 × 40 title began at (268,261). At 390 the title began at (24,257), 331 × 40. Status appeared much later at y2114. Compare the [customer-first order draft](drafts.md#responsive-priority). The rail is a layout convenience, not a universal priority rule.

- Opening status on desktop produced a 320 × 174 panel at (1074,104). Three 312 × 54 rows allowed a short explanation under each choice. A state whose consequences differ benefits from more than a bare list of names.
- Adding an option opened an inline row. At 390 focus entered a 239 × 20 search at (80,709). Cancel and confirm moved to a second line at y742 and y743. On desktop search began at (324,568), and row actions stayed on the right. Check whether Escape closed only a suggestion list or removed the row. Explicit row cancellation restored the add affordance.
- Entering a temporary title brought Discard and Save into the top bar at (828,16) and (905,16), 73 × 28 and 55 × 28. Attempting to leave via the parent control moved focus to Save and left the editor visible. Discard cleared the temporary title, removed the bar and returned focus to the title. No product was created.

## Amount off order

The method selection changes the schema of the draft. The wide view started with adjacent 105 × 28 and 133 × 28 choices at (292,209). Switching from a code to automatic changed several regions together.

| Region       | Code                                  | Automatic                            |
| ------------ | ------------------------------------- | ------------------------------------ |
| Identity     | Code and generator                    | Title                                |
| Summary      | Missing code                          | Missing title                        |
| Distribution | Sales channels                        | POS eligibility                      |
| Limits       | Maximum uses group present            | Group gone                           |
| Flow         | Combinations at y1098, schedule y1222 | Combinations at y954, schedule y1078 |

A change in one control moved later sections by 144 px. Use conditional groups in flow. Derive the summary and active validation from the same method. Confirm whether hidden inputs must survive switching back before designing persistence.

**Eligibility.** The 728 × 32 trigger opened a 732 × 142 panel above it. Four 724 × 32 rows covered everyone, markets, segments and individuals. Choosing segments inserted a search and a Browse action. Browse opened a centered 620 × 629 picker at (410,136). Search received focus, checkbox centers were 37 px apart, and Cancel and Add occupied the lower right. The underlying draft retained the selected eligibility mode. The choice of population and the choice of its members are separate decisions.

**Combinations.** An edit button opened a 347 × 218 panel with three independent checkboxes at 54 px intervals. This describes allowed combinations. Use a single choice for the method and independent controls for compatible options. Do not infer which combinations are valid from the layout.

**Scheduling.** In a tall 1440 × 1350 viewport, Set end date expanded the single start control into a pair of 346 × 28 controls. A 272 × 370 calendar opened above the end control, with 28 px month buttons, a seven-column grid of 32 px cells, and separate editable date and time inputs beneath it. Leaving the picker without choosing an end restored the wider start control and Set end date. Preserve the time zone in the summary. The draft was discarded. No discount was saved.
