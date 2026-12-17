# Record, collection or workspace

[Intent index](README.md) · [Product detail](product.md) · [Orders](drafts.md) · [Responsive behavior](responsive.md)

## Choose the object that stays in view

A persistent object gives the page its name. Attach a section to that object only if changing the object should change the section too. Give destinations that survive switching objects their own navigation. A related-items table can stay inside the page even when it needs filters.

| Merchant task                                                                    | Observed structure                                                                                  | Design implication                                                                                                                    |
| -------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| [Inspect an order](measurements/orders.md#order-detail)                          | Main transaction and right context. The context starts at y58, 692 and 923 across the three widths. | Keep fulfillment actions close to the items they affect. Distinguish order-wide actions from shipment actions.                        |
| [Resume a saved draft](measurements/orders.md#saved-draft)                       | Similar desktop rail. At 390 its remaining secondary group starts at y1407.                         | A saved draft has an identity. Decide how changes to lines, customer and pricing are reconciled on resume.                            |
| [Review an abandoned checkout](measurements/orders.md#abandoned-checkout-detail) | Right context begins at y58, then 838 and 1038.                                                     | Distinguish inspecting recovery history from sending a new message. Keep the current outcome visible before another contact.          |
| [Review a customer](measurements/people.md#customer-detail)                      | Main record plus a rail starting at y58, then 513 and 602.                                          | Distinguish customer-level actions from navigating into an order. Preserve the active customer's identity when returning.             |
| [Manage a company](measurements/people.md#company-detail)                        | A 740 wide local table at x286 with separate 280 wide context. Table narrows to 496 then 295.       | Keep the company, person and location distinct. Show which one a permission or address belongs to.                                    |
| [Define a segment](measurements/people.md#segment-detail)                        | Wide query area at (236,57), 1180 × 187. A second heading begins at y268.                           | A reusable population has a definition. A temporary search within its members must not silently change that definition.               |
| [Edit a menu](measurements/content.md#menu-detail)                               | One 784 wide column at x428. Parent identity above a separate group of 752 × 46 rows, 4 px apart.   | Item-level editing and ordering belong to the parent structure. Test keyboard reorder and nested destinations before relying on drag. |

The geometry is observed. Each implication is a proposal for a similar task in an app. Vertical positions depend on the sampled content. Do not infer the order of every field from the start of the remaining context group.

## Several editors, different dependencies

**Product.** The blank form exposed organization, collections, tags, variants, price, inventory, shipping, purchase options, metafields and search listing. Compare a [populated product](product.md) before deciding whether price and stock belong to the parent or to variants. Keep one current child while switching between editing and comparison.

**Collection.** A title and description precede the item and search-presentation work. [Creation](measurements/catalog.md#create-collection) and [detail](measurements/catalog.md#collection-detail) shared a rich-text footprint. Decide whether items are chosen, computed, or both. A rule change can invalidate a previously meaningful manual action.

**Blog post.** Content, excerpt and search presentation coexisted with visibility, image, organization and template selection. Keep the working text recoverable when changing its destination. Distinguish preview, saving and publication. Test the first two without publishing.

| Rich-text viewport           | 1440      | 820       | 390       |
| ---------------------------- | --------- | --------- | --------- |
| Product, new or populated    | 752 × 150 | 508 × 150 | 307 × 295 |
| Collection, new or populated | 752 × 150 | 508 × 150 | 307 × 150 |
| Blog post                    | 728 × 150 | 484 × 150 | 283 × 150 |

The desktop product and collection editing frames match. Their narrow heights diverge. Check the real toolbar and content before making all rich-text editors grow together. A 150 px frame gives no evidence about the height of its surrounding controls.

## Two operations involving stock

- [Purchase order](measurements/catalog.md#create-purchase-order) paired a 633 wide area for ordered products with a 317 wide column, 16 px apart. Origin and destination, costs, order details and tags had their own groups. The cost summary depends on lines and their context.
- [Transfer](measurements/catalog.md#create-transfer) used two 966 wide surfaces. Items occupied the first region. Transfer details followed below. There was no matching right-hand cost column in this sample.

Both editors involve moving inventory. Choose the purchase-order arrangement if the merchant needs to see changing quantities and cost context together. Use a single flow if the next decision depends on completing one preceding group. In a new app, specify what happens to incompatible lines when either endpoint changes. Do not assume changing a selector authorizes a stock movement.

## Other workspaces

| Reference                                                | Observed at 1440                                                                                                                | What to preserve                                                                                                                                               |
| -------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [Market graph](measurements/markets.md#market-graph)     | A tree in a 1180 × 843 area, with 365 wide groups and inset 347 wide rows. Compare [the list](measurements/markets.md#markets). | Use a graph when relationships are the task. Maintain a keyboard-accessible route to the same objects. Verify that changing representation preserves identity. |
| [File editor](measurements/content.md#file-editor)       | Viewport-sized dialog with a square 716 × 716 canvas. It measured 396 square at 820 and 390 square at 390.                      | Size to the artwork and editing area. Keep crop and zoom local until confirmation. The canvas aspect ratio is specific to the sampled asset.                   |
| [Catalog detail](measurements/markets.md#catalog-detail) | 966 wide table begins at y601. Narrow samples retained a 587 wide table.                                                        | A table can be subordinate to settings above it while needing more horizontal space than the form. Keep row identity visible as prices scroll.                 |
| [Create rollout](measurements/markets.md#create-rollout) | 760 wide work area with multiple groups and a 280 wide rail, which moved below at 820.                                          | Separate “what changes” from “when it goes live”. Identify what the merchant can still edit, reschedule or cancel.                                             |

No save, reorder, release, upload, deletion or operational action was needed to measure these examples. Their post-action behavior needs separate evidence.
