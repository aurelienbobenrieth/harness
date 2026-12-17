# Measured Admin surfaces

[Intent index](README.md) · [Responsive behavior](responsive.md) · [Reconstruction](reconstruction.md)

## Reading the evidence

First-hand inspection of an English development store on 2026-12-15. **98 destinations or states, each sampled at 1440 × 900, 820 × 1180 and 390 × 844 CSS pixels.** The 294 layout samples include a permission boundary, two channel shells, related reports, a graph view and editors over parent pages. A destination can reuse several patterns. A single pattern can have many unobserved states.

- Use the links below for geometry. Each introduction gives a task or design cue. For actually exercised controls, follow the [intent index](README.md). A visible action says nothing about its result. [Drafts](drafts.md) explicitly separates visible, opened and proposed behavior.
- Each block starts with the viewport width. Coordinates are rounded from rendered boxes relative to the viewport. For example, `236,195 1180×888` starts at x236 y195, with width 1180 and height 888. A box can extend beyond the fold or a scrolling parent. Headings show origins only. Heading levels can repeat and DOM order can differ from reading order.
- The sample keeps up to eight boxes per role or element type from the primary work area. A surface is a candidate painted or outlined group, including nested groups, with width ≥200, height ≥44 and top >5. Up to eight distinct rectangles are shown from a bounded scan. Suffixes report sampled corner radius, top border width and shadow presence. A painted region can be a banner, control or card. The numbers alone cannot classify it.
- Heights are distinct control-box heights in the sample. SVG sizes describe rendered viewports, not the artwork inside. A missing line can reflect a different role, a custom element, an embedded frame, clipping, loading or the sampling limit. Verify the actual interaction before omitting a control.
- Settings can switch to organization scope. Billing redirected there. Bill Pay exposed only an access error. Refund policy geometry describes the underlying page. See [the editor](overlays.md#policy-editor). A file editor's canvas depends on the asset. Neither merchant values nor private assets are included.
- This was a browser resized in CSS pixels. Touch, device keyboards, native app chrome, translations, zoom, dark and high-contrast modes, other plan states, post-submit responses and alternative roles require separate validation. Charts, late content, row counts and scrollbars affect measurements. No global coverage percentage can be inferred.

## Orders and drafts

[Orders](measurements/orders.md#orders) · [Draft orders](measurements/orders.md#draft-orders) · [Shipping labels](measurements/orders.md#shipping-labels) · [Abandoned checkouts](measurements/orders.md#abandoned-checkouts) · [Create order](measurements/orders.md#create-order) · [Order detail](measurements/orders.md#order-detail) · [Saved draft](measurements/orders.md#saved-draft) · [Abandoned checkout detail](measurements/orders.md#abandoned-checkout-detail)

## Merchandise and stock

[Products](measurements/catalog.md#products) · [Collections](measurements/catalog.md#collections) · [Inventory](measurements/catalog.md#inventory) · [Purchase orders](measurements/catalog.md#purchase-orders) · [Transfers](measurements/catalog.md#transfers) · [Gift cards](measurements/catalog.md#gift-cards) · [Product detail](measurements/catalog.md#product-detail) · [Add product](measurements/catalog.md#add-product) · [Collection detail](measurements/catalog.md#collection-detail) · [Create collection](measurements/catalog.md#create-collection) · [Create purchase order](measurements/catalog.md#create-purchase-order) · [Create transfer](measurements/catalog.md#create-transfer)

## Customers and companies

[Customers](measurements/people.md#customers) · [Segments](measurements/people.md#segments) · [Companies](measurements/people.md#companies) · [Customer detail](measurements/people.md#customer-detail) · [Company detail](measurements/people.md#company-detail) · [Segment detail](measurements/people.md#segment-detail)

## Marketing and discounts

[Marketing](measurements/growth.md#marketing) · [Attribution](measurements/growth.md#attribution) · [Campaign Autopilot](measurements/growth.md#campaign-autopilot) · [Campaigns](measurements/growth.md#campaigns) · [Discounts](measurements/growth.md#discounts)

## Content and publishing

[Metaobjects](measurements/content.md#metaobjects) · [Files](measurements/content.md#files) · [Menus](measurements/content.md#menus) · [Blog posts](measurements/content.md#blog-posts) · [Metaobject entries](measurements/content.md#metaobject-entries) · [Menu detail](measurements/content.md#menu-detail) · [File editor](measurements/content.md#file-editor) · [Create blog post](measurements/content.md#create-blog-post)

## Markets, rollouts and finance

[Markets](measurements/markets.md#markets) · [Market graph](measurements/markets.md#market-graph) · [Catalogs](measurements/markets.md#catalogs) · [Catalog detail](measurements/markets.md#catalog-detail) · [Rollouts](measurements/markets.md#rollouts) · [Credit](measurements/markets.md#credit) · [Bill Pay](measurements/markets.md#bill-pay) · [Create rollout](measurements/markets.md#create-rollout)

## Home and analytics

[Home](measurements/insights.md#home) · [Analytics](measurements/insights.md#analytics) · [Reports](measurements/insights.md#reports) · [Live View](measurements/insights.md#live-view) · [Sales over time](measurements/insights.md#sales-over-time) · [Conversion breakdown](measurements/insights.md#conversion-breakdown) · [Sessions by location](measurements/insights.md#sessions-by-location) · [Customer cohorts](measurements/insights.md#customer-cohorts) · [Customer RFM analysis](measurements/insights.md#customer-rfm-analysis) · [Finance summary](measurements/insights.md#finance-summary) · [Current visitors](measurements/insights.md#current-visitors) · [Sessions by device](measurements/insights.md#sessions-by-device)

## Store setup and access

[General](measurements/account.md#general) · [Users](measurements/account.md#users) · [Plan](measurements/account.md#plan) · [Billing](measurements/account.md#billing) · [Apps](measurements/account.md#apps) · [Sales channels](measurements/account.md#sales-channels) · [Domains](measurements/account.md#domains) · [Languages](measurements/account.md#languages) · [Brand](measurements/account.md#brand) · [Activity log](measurements/account.md#activity-log) · [Contact details](measurements/account.md#contact-details)

## Checkout, payments and fulfillment

[Payments](measurements/checkout.md#payments) · [Payment customizations](measurements/checkout.md#payment-customizations) · [Checkout](measurements/checkout.md#checkout) · [Customer accounts](measurements/checkout.md#customer-accounts) · [Authentication](measurements/checkout.md#authentication) · [Shipping and delivery](measurements/checkout.md#shipping-and-delivery) · [Local delivery](measurements/checkout.md#local-delivery) · [Pickup in store](measurements/checkout.md#pickup-in-store) · [Pickup points](measurements/checkout.md#pickup-points) · [Taxes and duties](measurements/checkout.md#taxes-and-duties) · [Locations](measurements/checkout.md#locations) · [Location detail](measurements/checkout.md#location-detail)

## Data, messaging and policies

[Customer events](measurements/policy.md#customer-events) · [Notifications](measurements/policy.md#notifications) · [Customer notifications](measurements/policy.md#customer-notifications) · [Staff notifications](measurements/policy.md#staff-notifications) · [Webhooks](measurements/policy.md#webhooks) · [Custom data](measurements/policy.md#custom-data) · [Product metafields](measurements/policy.md#product-metafields) · [Customer privacy](measurements/policy.md#customer-privacy) · [Consent banner](measurements/policy.md#consent-banner) · [Policies](measurements/policy.md#policies) · [Refund policy](measurements/policy.md#refund-policy) · [Data sharing opt-out](measurements/policy.md#data-sharing-opt-out) · [Fulfillment request preview](measurements/policy.md#fulfillment-request-preview)

## Online store

[Themes](measurements/channels.md#themes) · [Pages](measurements/channels.md#pages) · [Online store preferences](measurements/channels.md#online-store-preferences)

### Channel notes

The host frame alone was comparable at all three widths for Themes and Preferences. At 390, the Themes inner content included a 254 × 28 heading at (48,511), a 77 × 28 section action at (265,659), then repeated headings at x192, y715 and y860, with 66 and 28 px wide actions at y799 and y944. Online store preferences began its access section at (32,96), with the sharing and search section at (32,842). Pages exposed an index directly. Do not infer the theme editor or publishing workflow from its entry page.

## Extending the catalogue

Add an observation when it changes a design decision. Record the task, role and prerequisites, container width, initial data state, action, result, surviving state and exit. Capture only the minimum distinguishing geometry. Check a sibling where the choice differs. Separate the observed result from what the app should implement. Exclude store URLs, identifiers, private copy, actual records, credentials, DOM source and proprietary assets.
