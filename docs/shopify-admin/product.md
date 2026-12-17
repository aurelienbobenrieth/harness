# Product detail · parent and variants

[Intent index](README.md) · Products → product name · one product with three variants and purchase options.

## Product

The header stayed visible while scrolling. Back navigation, product identity, viewing options, preview, sharing, more actions and previous/next controls surrounded the record. The main column measured about 760 px, with a 48 px gap to a 280 px rail.

```text
Main                                      Rail
Media, title, rich description            Status, channels, catalogs
Variant option and values                 Category, type, vendor, template
Variant list  │ active variant details    Collections, tags
Purchase options
Product metafields
Search result preview
```

| Region             | Observed components and behavior                                                                                                                                         |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Identity           | Three media items, primary marker, add affordance, editable name, formatting toolbar and a framed rich-text editor.                                                      |
| Organization       | The tag edit button opened a rail-width popover with a focused search/add input, frequent and other tags, and checked values. Escape returned focus to the edit control. |
| Purchase options   | Rows grouped options by type, with edit actions, linked variant counts and a purchase restriction control.                                                               |
| Product metafields | Collapsing hid field rows, disclosures and Add. Expanding restored them. Variant metafields had their own disclosure inside the child panel.                             |
| Search appearance  | A search result preview and an edit affordance followed the product fields.                                                                                              |

**Transfer.** Group shared attributes on the parent. Show a child's identity next to fields whose meaning changes with selection. Opening a tag picker is cheaper than navigating away if there is only one bounded attribute to change.

## Variants

An option control showed its values and a separate add affordance. Two presentations occupied the same area. The table view put local controls and rows on one raised, 760 px wide surface with 20 px corners. The table sat 16 px inside each edge. Its 31 px header and 49–52 px rows closely matched the [Products grid](products.md#grid) despite the different frame.

| View    | Composition                                                                                                                                                         |
| ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Details | A searchable, filterable list with add, checkboxes, images, names, prices and availability. Beside it, a named region about 544 px wide for one child.              |
| Table   | About 728 px wide. One row per variant, with price, availability, channels and catalogs for comparison. Location, search, filter and add controls stayed available. |

The active child had its own image, name, distribution, pricing and inventory. Pricing offered comparison, cost, unit and tax controls. Inventory included availability and barcode controls. Shipping grouped weight, dimensions, package, markets, origin and classification. Purchase options and variant metafields followed.

```text
Open first child → choose second → child heading, image, price and purchase options change
                                 → parent title stays put
Details → table → details        → second child still current
```

At 390 px the details region filled the column. A button combined the variant count and current name. Opening it revealed a 347 px popover with search, filter, add and three rows. The parent rail followed the main sections below the search preview.

**Transfer.** Distinguish the active child, checked rows and presentation mode. A merchant can inspect one variant without requesting an operation on it. If siblings have no shared task or common parent, use a [resource index](products.md#grid) instead.

## Limits

View changes and local disclosures were exercised. No product fields were changed. Reload persistence, unsaved edits across children, bulk operations and save failures remain unverified.
