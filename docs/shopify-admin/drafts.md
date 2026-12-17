# Compose an order before it exists

[Intent index](README.md) · Orders → Drafts → Create order · [Measurements](inventory.md) · [Overlays](overlays.md) · [Top bar, exit guard and Save Bar](host.md)

## A draft is a workspace

Three places can involve the same nouns. **Drafts** finds work in progress. **Create order** starts an unsaved composition. A saved draft has its own identity. The ability to open a form says nothing about whether an incomplete record can be saved.

The empty composer presented these dependencies. Read each line as an available interaction or a state observed on entry.

```text
Contact       Search or create customer
Products      Choose catalog item | Enter custom item
Payment       Subtotal → adjustments → estimated tax → total with currency
              Missing input → prompt to add a product before payment options
Context       Notes · market / currency · tags
```

Zero amounts appeared alongside tax awaiting calculation. Keep “not calculated” distinct from a computed zero. The visible delivery and discount controls alone do not prove availability.

## Responsive priority

Measured CSS pixels. Follow visual position, since the first headings in the DOM came from the rail.

| Viewport   | First work                                                    | Context                                                     | What changed                                                                                     |
| ---------- | ------------------------------------------------------------- | ----------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| 1440 × 900 | x276, 760 wide. Product actions at y165, payment surface y297 | x1084, 280 wide. Contact at y64 then notes, market and tags | 48 gap. The merchant can look up the buyer while assembling lines.                               |
| 820 × 1180 | x252, 516 wide. Same first two groups                         | Contact at y551 below payment, notes then market and tags   | The 220 navigation rail still occupies space. The second column has already collapsed.           |
| 390 × 844  | x32, 315 wide. **Contact first**, then products, then payment | Market, notes, tags below                                   | Product and custom item become two stacked, verb-led actions. Invoice affordance beside Payment. |

A narrow draft did more than stack columns. For a different workflow, decide which input changes eligibility or available choices. Move it before those choices if a late change would undo work. Check reading and tab order after reflow. Keep one draft and the same control identities across widths.

## Two ways of adding a line

| Path opened                      | Initial attention                            | Decision surface                                                                                                                         | Exit observed                                                      |
| -------------------------------- | -------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------ |
| Product at desktop               | Search input                                 | Search and filters above selectable parent and indented child rows. In this example parent checkboxes started at x427, children at x459. | Escape dismissed the picker. Focus resolved to the page body.      |
| Custom item                      | Close button at narrow width                 | Name, amount and quantity with steppers, checkboxes and further fields. Compact local confirmation.                                      | Escape dismissed the form without adding a line.                   |
| Search or create customer at 390 | Input, then Close in the new-customer dialog | Anchored results and a separate creation action                                                                                          | Escape from creation returned focus to the original lookup button. |

At 820 the custom form occupied 620 × 352. Three fields shared a row. At 390 it occupied 358 × 552 with three rows, a 60 high header, 436 high scrolling middle and 56 high footer. The 24 × 24 steppers stayed beside quantity. Cancel and add remained side by side. Give the app an explicit focus return even where the observed page did not.

## The line editor

[Local exercise](examples/draft.html) · [Measured checks](examples/README.md)

Desktop puts **Add custom item** at x647 y181, 111 × 28. At 820 it starts at x501, same size. At 390 it fills the second row, x48 y327, 283 × 28. Keep the two actions adjacent even when a search input occupies the rest of the line.

| Width | Dialog with physical item | Name, price, quantity         | Without physical item |
| ----- | ------------------------- | ----------------------------- | --------------------- |
| 1440  | 410,274 620×352           | 274 / 137 / 137 wide, gaps 16 | 410,323 620×254       |
| 820   | 100,414 620×352           | Same single row               | 100,463 620×254       |
| 390   | 11,146 358×552            | 318 wide stacked              | 11,223 358×398        |

Offsets from the dialog. Content starts 20 px in. Labels begin at y64. Fields start at y90, height 30. Stacked inputs start at y90, 162 and 234. Both 14 px checkboxes start checked. Quantity starts at 1. Clearing physical item hides the weight group and recenters the surface. The two footer actions remain side by side even at 390. Cancel is 64 × 28, Add is 74 × 28, gap 8, right and bottom inset 16.

**Enablement matters.** Add started disabled. With only a name entered, Add became available. No price was entered and no line was submitted. Do not infer the persisted amount or server validation. Cancelling left the draft without a line.

**Compare the product picker.** At 390 a query with no matches kept search at 14,74 330×30, with Close at 346,16. The empty heading at 129,510 132×22 sat 4 px above a 231×20 hint to change the query or filters. Disabled Add and available Cancel filled 358×28 rows at x16 y764 and y800. Two ways to add a line yield different mobile surfaces. The search needs space for a result set. The short form can stay centered.

## Nested creation

At 390 the contact button occupied (48,155), 283 × 32. Opening it put focus in search at (80,158), 239 × 20. The creation action sat below the results at (50,519), 279 × 32. It opened a transient busy dialog and then a New customer dialog at (4,12), 382 × 828. Close measured 28 square at (334,24). This editor used almost the entire screen, while the custom line editor on the same page kept much wider margins.

Escape closed creation and focused the original lookup. No record was chosen or created. Distinguish cancellation before any change, dismissal with dirty fields, and successful creation with a new ID. Only the first was exercised. In an app, establish whether a successful child creation should survive later discard of the parent.

## App recipe

One page owns draft identity, line IDs and entered values. Compute totals from a single pricing result keyed to the current inputs. An item picker owns its tentative selection until confirmation. Discarding that picker should leave other edits in the page untouched. A catalog entity keeps its identity. A custom line needs no new catalog record unless the merchant asks to create one.

```text
Unchanged → edit → dirty → save requested → pending
                         ↘ discard → last confirmed values
Pending   → confirmed → replace baseline, retain edits made since submission
          → rejected  → keep entered values and identify the failing field
```

This state model is a proposal for an app. Confirm what constitutes a draft, whether the server assigns its ID before save, and which actions send or charge. Keep those actions distinct from saving. Use the host's supported unsaved-change mechanism once per editing scope. Check pending navigation, browser Back, closing a child dialog and failure after partial input.

**Observed limits.** No contact selected, line added, draft persisted, invoice sent or payment initiated. The unsaved transition model above needs verification in the target app.
