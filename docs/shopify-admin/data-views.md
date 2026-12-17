# Compose a resource view

[Intent index](README.md) · [Products](products.md) · [Try the interactions](examples/products.html) · [Host and App Bridge](host.md)

Use this pattern when finding a set of records is the work itself. A few rows inside a settings card usually need only a local action or a scoped search. An [analytics breakdown](analytics.md) may need a metric selector and a reporting period instead. Keep global search, metric period and list query independent unless a product decision connects them.

## Read the control as one field

The English Products index showed a **single rounded surface**. Left to right, the current view and paired carets, a magnifier, inline criteria and editable text, then Display options. The latter opens sort and columns together. A filter starts in the text field. The initial row reserves no separate Filter or Sort buttons.

| Element               | 1440 × 900           | 390 × 844          |
| --------------------- | -------------------- | ------------------ |
| Outer field           | (236,147) 1180 × 36  | (16,220) 359 × 44  |
| All view              | (240,151) 51 × 28    | (20,228) 51 × 28   |
| Editable area, clean  | (315,151) 1065 × 28  | (97,222) 240 × 40  |
| Display options       | (1384,151) 28 × 28   | (343,228) 28 × 28  |
| Criteria              | (319,185) 316 × 292  | (75,262) 268 × 292 |
| Status values         | (377,≈186) 200 × 185 | (75,262) 268 × 233 |
| Display options panel | (1136,183) 276 × 367 | (95,260) 276 × 85  |

Measured after opening. Widths depend on the label, available room and session. The Vendor panel grew to about 246 px. Status with selections narrowed to 240 px on the phone. The reference uses an editable text surface. The [example](examples/products.html) uses a native input alongside buttons in a scrolling strip.

**Measure the scrollport separately.** The desktop criteria list measured 300 × 512 inside that 316 × 292 opening. Eighteen 28 px rows plus two 4 px insets account for the full height. Leave a scrollbar gutter with a thin thumb. On opening the menu fades in over 100 ms ease. Arrow Down in the initial list highlights Vendor. Status opens a 200 × 185 panel anchored to the end of the pending label with its first value highlighted. Arrow Down then reaches Draft. Escape abandons that edit and returns to criteria.

**Painting order.** A thin ring and diffuse shadow separate the white surface from the page. Keep the view, magnifier and trailing actions fixed while a long condition scrolls into view. Use a neutral rounded segment for the criterion and operator. Attach the selected values in a blue segment with a separate remove target. A pending condition makes clear, reset and save actions visible. The compact header folds view actions into overflow. Avoid moving the table as chips accumulate.

## Exercise the transitions

```text
All → open view picker → All / Active / Draft / Archived
Search → criteria → Status → pending “Status is”
  choose Active → pending “Status is Active” → choose Draft → two values
  switch to Is not → keep the values and the panel open
  Escape → previous committed conditions and criteria → Escape → close
  click outside → apply changed condition → reopen the chip to edit
```

On desktop, the view picker measured 188 × 120 with four 28 px rows in the observed state. The criteria menu keeps text focus, highlights a row and shows the Enter hint. A value row has a check box. A divider separates values from the operator choices, where a checkmark signals one choice. The status menu moved horizontally with the label when **is** became **is not**. On mobile the chooser anchors within the bar, rows grow to 36 px and choices scroll. The reference showed these criteria in order.

```text
Vendor · Tag · Status · Category · Sales channel
Region catalog · B2B catalog · Company location catalog
Channel catalog · Retail catalog · Unassigned catalog
Type · Collection · Publishing errors · Gift card
EU Deforestation Regulation (EUDR) · Combined listings · App
```

The example reproduces this menu and the observed Status interaction with Active, Draft, Archived and Unlisted. Other fields use synthetic values and one shared selector. Do not infer the available values, operators or specialized drill-downs for a real store from these fixtures.

**Implementation decisions in the example.** Keep a copy of the pending condition. Arrow keys move the active descendant, Enter toggles a value, clicking outside commits and Escape drops only the edit. Typing inside a criterion narrows its values and preserves the page query. OR within a field, negate that group for exclusion, AND across fields. Combine with the named view's base and free text. Render selection by immutable row identity. Test reordering while rows are selected, hiding a selection by filtering and the [resulting export scope](products.md#export).

## Sort and columns

Desktop Display options anchors to the right of its trigger. The first line holds an arrow glyph, Sort by and a second trigger (1330,191), 76 × 24. Hide archived is a switch, initially off. A divider and Columns introduce 26 px rows with a six-dot grip, label and eye or crossed-out eye. At phone width only the first two lines remain. Preserve column choices when that section disappears.

| Decision                           | Behavior to preserve                                                                                                                                                                         |
| ---------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Current ordering                   | Created, Newest first. Created starts hidden. No active header arrow is correct here.                                                                                                        |
| Change key                         | Nested menu at (1264,219), 142 × 269. Product title, Inventory, Product type, Vendor, Created, Updated, Publishing error. Below a divider, choose direction. Keep one check in each group.   |
| Choose Product title from the menu | Retain descending direction. Close the child, update the parent and table. Return focus to the trigger. Escape from the child leaves the parent open.                                        |
| Click a sortable heading           | A different heading starts ascending. A repeated click reverses. Keep the menu, glyph and accessible sort state aligned.                                                                     |
| Arrange columns                    | Initially show Status, Inventory, Category, Channels, Catalogs, Product type and Vendor. Hide Price, Created and Updated. Reorder header and body together. Keep the identity column stable. |

In the example dragging and Alt + Up or Down move columns. The keyboard alternative is a local design choice. Hidden columns remain sortable through Display. Compute ordering on typed values, preserve ties and derive arrows only for visible headings. A displayed currency string, localized date or dash for unknown stock cannot serve as a general comparator.

## Name a view

Observed **Save view as** opened a 620 × 180 dialog at (410,360) with a close button, focused name field, 40-character counter, Discard and an initially disabled Save. No live save was attempted.

In the example, a view stores the base, text, committed criteria, archived visibility, sort and ordered column visibility. Changing one marks the view as modified. Reset restores the named snapshot. Save creates an independent in-memory copy. Selection and the metric period stay outside the snapshot. Test a blank name, an existing name, cancel, save, change the sort and reset. Verify the reset against the saved sort, even when it differs from All.

## Replaceable parts

| Part         | Its owner supplies                                       | It emits                                                |
| ------------ | -------------------------------------------------------- | ------------------------------------------------------- |
| View toolbar | Current view, query, criterion definitions, pending edit | Begin, apply, cancel, remove, reset, save as            |
| Display menu | Sort key, direction, column identities and visibility    | Change key or direction, hide archived, reorder, toggle |
| Index table  | Ordered rows, visible columns, selected identifiers      | Sort, select, open record, act on the current scope     |
| Host         | Route, capabilities, unsaved work                        | Navigation, leave decision, feedback                    |

Start with the [public table and filter slot](app-home.md). Add the smallest missing piece, such as a staged query editor or a keyboard-operable column chooser. A custom table becomes useful when the shared header, sticky identity and selection behavior cannot be expressed through the available surface. Keep model and events stable when replacing any renderer. A test that reads the public control and the resulting rows survives that change.
