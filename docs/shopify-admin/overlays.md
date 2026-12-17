# Choose the interruption

[Intent index](README.md) · [Drafts](drafts.md) · [Product export](products.md#export) · [Motion](visual-language.md#motion) · [Nested filters and sorting](data-views.md) · [Global dialogs](host.md)

Choose by what the merchant must remember and what committing does. Check the narrow treatment separately. The same 620 px width on desktop led to different narrow presentations.

| Task                      | Anchor or owner            | Inside                                                                                 | Observe on exit                                                       |
| ------------------------- | -------------------------- | -------------------------------------------------------------------------------------- | --------------------------------------------------------------------- |
| Explain a count           | Product cell               | Local list of related channels                                                         | Same scroll and row                                                   |
| Edit tags                 | Product rail               | Focused search, checked values and suggestions                                         | Escape returned to edit                                               |
| Choose a time span        | Products metrics           | Three periods with comparison text and a selection indicator                           | Escape dismissed the choices                                          |
| Edit a compound predicate | Search bar                 | Criterion → operator and value                                                         | First Escape went back one level                                      |
| Find another screen       | Global Search              | 648 px panel with focused search                                                       | Escape returned focus to Search                                       |
| Choose an object subtype  | Discounts → Create         | Scrollable action rows, each pairing a short outcome with a description and a category | Close or cancel. No type selected here                                |
| Choose catalog lines      | Create order → Product     | Search, filtering and hierarchical selection                                           | Cancel must leave the parent usable                                   |
| Enter a local value       | Create order → Custom item | Small independent form                                                                 | Cancel must discard its local values only                             |
| Confirm scope and format  | Products → Export          | Two independent radio groups and an explicit submit                                    | Same checked rows, fresh proposed scope on reopen                     |
| Drill into a metric       | Attribution → View all     | Date, comparison, query, chart and breakdown                                           | Escape returned focus to the source action                            |
| Work on an entity         | Name link in Products      | Addressable page with sibling navigation                                               | Check return to prior query, selection and position in the target app |

## Three narrow outcomes

| Surface               | Desktop or tablet                            | 390 × 844                                                                                                                 |
| --------------------- | -------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| Discount type chooser | Centered 620 × 840 at 1440, 620 × 908 at 820 | Centered x11 y30, 358 × 784, radius 24. Scrolling body y90 to 758. A choice can grow to 112 high. Cancel at bottom right. |
| Custom order item     | Centered 620 × 352 at 820                    | Centered 358 × 552. Fields stack. Footer actions remain horizontal.                                                       |
| Export                | Centered 620 × 448 at 1440                   | Bottom-aligned 390 × 544, actions stacked at full width                                                                   |
| Report controls       | 280 right rail                               | Dedicated full-width panel with its own close action                                                                      |

The discount picker and custom item used the same centered geometry with very different content heights. The chooser had a 20 px title inset and a 28 px close button 16 px from the trailing and top edges. First focus landed on Close. In a desktop-to-narrow resize with the picker open, Escape dismissed it and focus resolved to the body. Resizing can remove the invoker.

**Working choice.** Prefer the host dialog's responsive treatment. A bounded chooser needs a stable title and exit while rows scroll. A decision sheet can place the final action near the bottom. A tool rail needs to recover the result underneath. A separate URL is useful for independent history, deep links or further pages. Which renderer Shopify used is not evidence that every subtype chooser must always be centered.

## Overflow before a sheet

At 390 the Products header kept two 28 × 28 targets at (313,12) and (347,12). The first opened Page actions at (148,44), 193 × 179, radius 16. The items were 185 × 32 with 4 px insets. Import started at y82 and Export at y116. Opening Export replaced that menu with the bottom sheet. Escape returned to the page action trigger. A narrow menu item can disappear before its child even opens. Use the persistent trigger as the return point.

## Policy editor

At 1440, opening the refund policy left the Policies page behind the editing layer. The dialog host spanned the viewport from y207 to 693. Its controls were centered in a narrower region. The title started at (430,226), close at (986,223), a 32 × 16 switch at (965,310) and a rich-text toolbar at (434,373). The first tool was 100 × 24. Others measured 24 or 40 across and 24 high. Reconstruct the inner work area from controls. The host width would give a misleading full-bleed form. No text was changed and no publication was attempted.

## Overlay contract for an app

1. Remember the opener by purpose and object ID. On narrow screens its equivalent may live in overflow.
2. Keep the parent inert while modal. Name the dialog by its task. Focus search for a finder or the first meaningful, safe point in a form. Give the panel a keyboard exit. Keep headings and the dismissal affordance reachable with a software keyboard.
3. Keep the working choice separate from the page's confirmed value. A search can update visible results without changing the saved view or selected IDs. Clear a filter only on an explicit action.
4. Dismiss the deepest layer first. Return to the still-visible opener or a logical fallback. Verify stale focus when the page resized, the item vanished or the trigger moved under overflow.
5. Give errors a recovery inside the affected layer. Confirming twice must not repeat an external action. A closed overlay alone cannot prove the operation succeeded.

Test with a wrapped title, one very long option, an empty result, a disabled scope and a scrolled body. Check keyboard, touch and zoom separately. These are acceptance criteria for the new app. No discount, export or payment was submitted during observation.
