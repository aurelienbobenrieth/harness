# Try a merchant journey

## Shopify app

Open [Visibilité IA](app-home.html) with network access. This original example uses the [Shopify App Home API](https://shopify.dev/docs/api/app-home/latest) and Polaris 2.0 from Shopify's CDN. Rename a question and reload the tab. Only its local label changes, for this tab's session. Narrow the window to compare the stacked metrics and labeled table values. The [browser journey](app-home.mjs) exercises the local actions, then substitutes an App Bridge spy and tests discard, a failed write, retry and reload. The example never connects to a store.

## Standalone reconstructions

Open [Products and export](products.html), [Order draft and custom item](draft.html) or [Deferred payments](terms.html) in a browser. Keep [admin-shell.js](admin-shell.js) beside the first two files. All three work offline with synthetic records. `?embedded` hides the standalone frame. The controls remain simulations.

| Journey                                | Try this                                                                                                                                                                                                                                                | Compare with                                                                                                         |
| -------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| Move between work areas                | Fold the rail. Hover Products or press Right Arrow. Press Escape, then Ctrl/⌘ K. Search for Create order. On mobile open Menu, close it and revisit the list.                                                                                           | [Frame and navigation](../host.md)                                                                                   |
| Define a set                           | Click the search field. Choose Status, Active and Draft. Try Escape, then repeat and click outside. Add Vendor, Fallow. Reopen Status and change the operator.                                                                                          | [Pending edits](../data-views.md#exercise-the-transitions)                                                           |
| Reuse an ordering                      | Open Display, change Created to Product title, reverse in the heading, reveal Price and move it with Alt + Up on the grip. Save a view, change it and reset.                                                                                            | [Sorting and columns](../data-views.md#sort-and-columns)                                                             |
| Protect a draft                        | Add an item, save locally, change its quantity and select Products. Keep editing and discard the change. Verify the saved quantity.                                                                                                                     | [Exit and save](../host.md#app-bridge-boundary)                                                                      |
| Decide which rows to export            | Open Export before and after searching for `linen`. Repeat with two rows selected. Change format, cancel and reopen. Search for `cotton` to hide the two checked linen items. Try Show all selected, then search for a missing term and inspect Export. | [Products](../products.md#export) and [the scope of bulk actions](../editing.md#a-selection-is-larger-than-one-page) |
| Add one item without leaving the draft | Enter the name alone, cancel and reopen. Add an item locally, change its quantity, then remove it. Compare the contact area at all three widths.                                                                                                        | [Drafts](../drafts.md) and [dialog placement](../overlays.md)                                                        |

These independent HTML, CSS and JavaScript examples take interaction inspiration from Shopify Admin's resource views, editor, navigation and App Bridge. They use original glyphs and local controls. Views and drafts live only in page memory. Export performs no download. In the shared shell, Products and Create order are the two working destinations. Other routes, store identity, assistant and peripheral actions provide context. No store mutation, persistence, real App Bridge rendering or order creation was exercised.

## Deferred payments

[Open the French SEPA prototype](terms.html). The resource index fills the workspace. On a mandate, the orders table sits in a card because the merchant also needs the signatory, terms and history. Settings use a narrow column. The six destinations share one in-memory collection. Reload to reset.

- **Inspect the list.** Open a criterion, choose a value, then press Escape. Repeat and click outside to apply it. Open display options to change the sort and drag a column or use the arrow keys on its grip.
- **Move into settings.** Start with an expanded rail, enter Paramètres and type into its separate search. Select a result with the arrows and Enter. Try the same trip at 768 and 767 px. On a phone, Back from a section leads to the settings directory.
- **Trace a payment.** Search for `alize`, open MD-1048, then #2316. Follow the link back. Compare the client's mandates with the company's. A signature makes a mandate active. Only paid orders count towards the settled amount.
- **Resume incomplete work.** Create a mandate, choose 90 days and try sending without a client. Save the incomplete draft, reopen it and choose a client. Cancel the email preview, check the selection, then send. Try a reminder and simulate signing. The demo limits reminders to one per mandate.
- **Recover a failed save.** In Paramètres, change the default term. Try leaving, keep editing, then choose Simuler un échec de sauvegarde and Enregistrer. Retry from the save bar. The new default applies to new mandates. Existing drafts keep their terms. This example counts 30, 45 or 90 days from the order date.
- **Import selectively.** In Prestataires, try connecting Logardes without selecting an account, then pick one. Import a subset from Mollie. Inspect disabled rows before and after import. A duplicate provider reference and a missing contact need different explanations.

The prototype exercises local interactions only. Provider names are illustrative. No account is connected, email sent, signature collected or payment attempted. Embedded mode uses a local menu and local save bar. The payment screens transfer patterns from other Admin surfaces. They are original designs.

## Render with ShopifyInter

The three demos use ShopifyInter by default. Keep [admin-type.js](admin-type.js) beside them. It uses an existing registered face or requests the [stylesheet observed in Admin](../visual-language.md) from Shopify's CDN. No font files are stored here. Offline, the page falls back to local fonts. Use `?font=local` to skip the request entirely.

For a comparison with the stable Polaris runtime, append `?font=polaris`. On 2026-12-16 the Products comparison rendered identically with both sources. The stylesheet address can change. If Compare reports **Local fallback**, check the registered faces and the current stylesheet in Admin before judging type. The [release candidate observations](../polaris-2-1.md) cover component behavior separately.

## Compare the rendered result

Open [Compare](compare.html) beside the examples on disk. Choose the surface and viewport. Confirm **ShopifyInter loaded** in the footer. Clear **Fit** for an unscaled comparison. On the live reference, use the same language, viewport, record state and open control. Take a full viewport capture without browser chrome or stitching. Keep sensitive data out of the repository. Load the image into Compare. It stays in the tab as a local object URL. Remove releases it.

- Drag **Split** across the rail, toolbar, first row and open panel to catch offsets. The reference is on the left. The interactive page remains underneath.
- Use **Overlay** for radii, glyph sizes, baseline and shadow. Turn off Fit for a 1:1 CSS pixel inspection.
- Use **Difference** for a static, settled match. Black indicates equal pixels. Different content, rendering engines, fonts and the substitute brand produce differences even with correct layout. The tool rejects mismatched aspect ratios. Check the original viewport dimensions separately.
- Repeat after opening Status, choosing two values, reversing sort, folding the rail, opening search and changing the draft. Remove the image to test focus, scroll, animation and cancellation directly. Switch hosts before editing since that reloads the example.

## Run the checks

Open [the check page](check.html) and select `products.html`, `draft.html` and `terms.html` together. Each runs in a sandboxed frame at 1440 × 900, 820 × 1180 and 390 × 844. Each also runs at 820 × 1180 in embedded mode. Products and Create order use a fake App Bridge for save and toast calls. Payments also runs at 800, 799, 768, 767, 520 and 440 px to exercise both sides of navigation thresholds and smaller phones. Keep the tab visible until 18 results appear. No server, dependency installation or store session is required.

The checks compare rounded CSS pixels with motion disabled. The 800 px payment run also checks rail and page alignment halfway through the fold with motion enabled, respecting reduced motion. They inspect rail and dock geometry, menu nesting, filter commit and rollback, header ordering, column visibility and movement, the save dialog, draft navigation and bridge events. Payment checks also exercise incomplete drafts, send and reminder eligibility, order attribution, import deduplication, navigation guards, failed saves and retry. They cover control placement, responsive reordering, default scope, disabled choices, selection, cancellation, focus and draft changes. A row can extend beyond the viewport. The checks measure the row itself, including its offscreen columns. Inspect sticky cells and horizontal scrolling separately. Font metrics and reserved scrollbar space can change geometry. The sandbox blocks remote fonts, so the checks always run with the fallback. Where a position follows a label, such as the criteria panel after an operator or export actions around their text, the check measures it from the rendered label.

## What the exercise revealed

Two independent implementations started from catalogue notes without access to the live reference. Comparing their renders with Admin exposed missing details.

| At 1440 px                       | First render    | Observed target |
| -------------------------------- | --------------- | --------------- |
| First product row                | y226, height 50 | y227, height 52 |
| Export primary and cancel widths | 107 and 56      | 132 and 64      |
| Custom item button               | x367, width 93  | x647, width 111 |

The examples and notes incorporate those corrections. Moving the custom item button and requiring a price before enabling Add each triggered failures in a temporary copy. These checks protect selected measurements and behavior in these examples. They do not compare every painted pixel or establish parity for the rest of Admin. For a different workflow, [select a peer and compare its important states](../reconstruction.md).
