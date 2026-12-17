# Polaris 2.1 in App Home

The [11 December 2026 release candidate](https://shopify.dev/changelog/posts/polaris-2-1-r-c-1) changes which controls an app needs to build. Keep the [Admin observations](data-views.md) as the comparison target.

## Choose the runtime

[Stable channels](https://shopify.dev/docs/api/app-home/latest/web-components/versioning) serve 2.x on `polaris-2.js` and 1.x on `polaris.js`. The former picks up 2.1 when stable. Use `polaris-2.0.js` to reproduce the [2.0 baseline](app-home.md).

Test `https://cdn.shopify.com/shopifycloud/polaris-2.1-rc.js` in a separate document. The RC updates in place. Check the resolved `@shopify/polaris-types@next` version. Check icon and font access to `shopify-assets.shopifycdn.com`, Chrome 125+, Safari 18+ on desktop and iOS, and React 18+ where applicable.

## Replace an index toolbar

Start with the [2.1 table](https://shopify.dev/docs/api/app-home/v2.1-rc/web-components/layout-and-structure/table). Put one `s-table-header-row` before `s-table-body`. Place views and filters in `s-table-filters` in the `filters` slot. The app owns the query, paging and persistence.

We exercised a two-row mandate list in desktop Chromium on 2026-12-16. These observations cover the RC outside App Bridge.

| Action                                       | Observed                                                                     | Check in the app                                                                                                                |
| -------------------------------------------- | ---------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| Pick Active, then press Escape in the filter | Two `input` events. The second restored the empty filter.                    | Let the first response arrive last. Rows and chips must still match. Reopen a saved view after reload.                          |
| Sort by Client                               | Only the header received `sortrequest`. Rows and direction stayed unchanged. | Listen on each sortable header. Apply the sort, update `sortDirection` and clear the other arrows.                              |
| Select the page, then all six results        | `selectedIds` still held two IDs. `allResultsSelected` became true.          | Bind bulk actions to explicit IDs or the matching query. Clear both on a new search. Verify the count before sending reminders. |
| Narrow to 390 px                             | Header controls disappeared. The bulk action moved behind Actions.           | Reach sorting and bulk actions by keyboard. Check focus after returning to desktop.                                             |

Use stable row `resourceId` values, `selectionMode="multiple"`, `retainSelection` and the matching `totalItems` for cross-page selection. Before removing custom [Display controls](data-views.md#sort-and-columns), test sorting by a hidden column.

## Check the surrounding page

- Scroll an embedded [Page](https://shopify.dev/docs/api/app-home/v2.1-rc/web-components/layout-and-structure/page) past its heading. Check that the host takes over the title and the sticky table header stays clear of it.
- Use [Payment icon](https://shopify.dev/docs/api/app-home/v2.1-rc/web-components/media-and-visuals/payment-icon) with `type="sepa-direct-debit"` for the method. In the RC, both this and `sepa-bank-transfer` showed visually identical 37 × 24 SEPA marks with different accessible names. Name the method visibly when the distinction matters. Keep provider and mandate status separate.
- For a [money field](https://shopify.dev/docs/api/app-home/v2.1-rc/web-components/forms/money-field), set `min="0"` when the domain excludes negatives. Keep edits that require a joint review in the draft.

## Compare the same control across releases

We toggled `s-switch` in both runtimes in desktop Chromium with motion enabled, then moved the pointer away. Compare the off state first.

| Runtime    | Off track / thumb | On track / thumb  | Accessible role |
| ---------- | ----------------- | ----------------- | --------------- |
| 2.0 stable | White / `#606060` | `#101010` / white | Checkbox        |
| 2.1 RC     | `#ddd` / white    | `#101010` / white | Switch          |

Both tracks measured 32 × 16 px. Track color changed over 100 ms. The 16 × 12 px thumb traveled 11 px over 250 ms, overshooting by about 0.85 px before settling. Check mid-transition and with reduced motion. Keep the [navigation rail animation](host.md) independent.

## Verify the typeface

Both the stable and RC scripts registered ShopifyInter at weights 100–900 in isolated documents on 2026-12-16, even without rendered components. After the script loads, run `await document.fonts.load('450 13px ShopifyInter', 'Mandats')` in the rendering frame. Check for a loaded face and ShopifyInter first in the element's computed font stack. An empty result leaves typography unverified.
