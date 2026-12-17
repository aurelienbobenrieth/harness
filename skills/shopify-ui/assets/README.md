# Admin kit

For Shopify apps, start with `examples/app-home.html` in the catalogue. Keep [admin.css](admin.css) scoped to gaps in the public API. Standalone tools can use the full kit. Put `data-admin` on the smallest enclosing element, including in portals. Classes use `adm-` and tokens use `--adm-`.

## Peers

| Classes                                                                   | Measured peer                                      | Public component to try first  |
| ------------------------------------------------------------------------- | -------------------------------------------------- | ------------------------------ |
| `adm-page`, `adm-bar`, `adm-title`, `adm-actions`, `adm-crumb`            | Products header, order composer bar                | `s-page` with its action slots |
| `adm-btn` and `--primary`, `--secondary`, `--filled`, `--icon`            | Add product, Export, Add custom item               | `s-button`                     |
| `adm-query`, `adm-query-view`, `adm-chip`                                 | Products search and filter bar                     | `s-table` filters, 2.1 table   |
| `adm-table`, `adm-sort`, `adm-name`, `adm-thumb`, `adm-bulk`, `adm-check` | Products and Discounts grids                       | `s-table`                      |
| `adm-badge` and `--success`, `--info`, `--caution`                        | Active, Draft, Unfulfilled, Archived pills         | `s-badge`                      |
| `adm-card`, `adm-group`, `adm-setting`, `adm-heading`, `adm-subheading`   | Settings sections, 784 column                      | `s-section`                    |
| `adm-field`, `adm-input`, `adm-input-group`, `adm-choice`                 | Custom item and Settings fields                    | `s-text-field`, `s-select`     |
| `adm-switch`                                                              | Customer accounts switch, Polaris 2.1 RC motion    | `s-switch`                     |
| `adm-dialog`, `adm-menu`, `adm-option`                                    | Create discount and Export dialogs, Products menus | `s-modal`, `s-popover`         |
| `adm-savebar`                                                             | Local design from `examples/terms.html`            | Save Bar API when embedded     |

## Across renderers

Share the markup contract and stylesheet. For [Effect UI](https://foldkit.dev/blog/foldkit-joins-effect) (`effect/ui`, `effect/ui/html`), keep the route, draft and tentative selection separate in the model. Key rows by record ID and the page by route. Use `.modal(true)` on the dialog, handle cancel and return focus with `HtmlCommand.focus` and a stable trigger ref after the update. In React, use the same identities and restore focus through refs after commit. Keep the incoming page title focusable with `tabindex="-1"` for keyboard navigation. Leave initial focus alone.

Render each translated phrase with its substitutions as one string. Separate JSX text nodes can shift glyphs even with identical font settings. [Compare the two views](../verification.md#compare-a-missing-pattern-or-optical-detail) before adding local CSS.

## Standalone markup

Use a flat index when the collection owns the page. Put an optional summary above the search. Keep the query and table adjacent. `adm-query` supplies the 12 px gap. Wrapping both in a stack adds a second gap. Reserve framed tables for subordinate tasks such as related orders inside a record. Omit selection and thumbnails when the task has neither bulk actions nor meaningful imagery.

```html
<div data-admin class="adm-page">
  <header class="adm-bar">
    <h1 class="adm-title">Mandates</h1>
    <div class="adm-actions">
      <button class="adm-btn adm-btn--secondary">Export</button>
      <button class="adm-btn adm-btn--primary">Add mandate</button>
    </div>
  </header>

  <search class="adm-query">
    <button class="adm-query-view" aria-expanded="false"><span>All</span><svg>…</svg></button>
    <span class="adm-chip"><button>Status</button><em>Active</em><button aria-label="Remove Status">×</button></span>
    <input type="search" aria-label="Search mandates" placeholder="Search" />
    <button class="adm-btn adm-btn--icon" aria-label="Display"><svg>…</svg></button>
  </search>

  <div class="adm-table-scroll">
    <table class="adm-table">
      <thead>
        <tr>
          <th class="adm-cell-check">
            <input type="checkbox" class="adm-check" aria-label="Select all" />
          </th>
          <th aria-sort="ascending">
            <button class="adm-sort">Client<svg>…</svg></button>
          </th>
          <th>Status</th>
          <th class="adm-end adm-wide-only">Amount</th>
        </tr>
      </thead>
      <tbody>
        <tr aria-selected="true">
          <td class="adm-cell-check">
            <input type="checkbox" class="adm-check" checked aria-label="Select Alizé" />
          </td>
          <td>
            <a class="adm-name" href="/mandates/1048">
              <img class="adm-thumb" src="…" alt="" />
              <span><b>Alizé SARL</b><span class="adm-small adm-narrow-only">MD-1048 · €1,240.00</span></span>
            </a>
          </td>
          <td><span class="adm-badge adm-badge--success">Active</span></td>
          <td class="adm-end adm-num adm-wide-only">€1,240.00</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>
```

For search alone, use the following siblings around the same table. A lone search input gets the magnifier and inset from the kit. Omit the summary unless the merchant needs a collection-wide value while filtering.

```html
<section class="adm-summary" aria-label="Overdue">
  <span class="adm-label">Overdue</span><strong>2</strong>
  <span class="adm-small adm-muted">Across all loans</span>
</section>
<search class="adm-query">
  <input type="search" aria-label="Search borrowers" placeholder="Search borrowers" />
</search>
<div class="adm-table-scroll">…</div>
<p class="adm-result-count adm-small adm-muted" role="status">1 of 4 loans</p>
```

Drop `adm-thumb` for text rows. While rows are selected, replace the heading cells with one `<th colspan>` holding `<div class="adm-bulk">` with the checkbox, the count and `adm-btn` actions.

Editing page with the simulated save bar. The bar repeats the record so the merchant sees what will change.

```html
<div data-admin class="adm-page adm-page--narrow">
  <header class="adm-bar">
    <a class="adm-crumb" href="/mandates"><svg>…</svg>Mandates</a>
    <div class="adm-savebar" role="region" aria-label="Unsaved changes">
      <span class="adm-savebar-record">MD-1048</span>
      <span class="adm-savebar-status" role="status">Unsaved changes</span>
      <div class="adm-actions">
        <button class="adm-btn">Discard</button>
        <button class="adm-btn adm-btn--primary">Save</button>
      </div>
    </div>
  </header>
  <div class="adm-heading-row">
    <h1 class="adm-heading" tabindex="-1">MD-1048</h1>
    <span class="adm-badge">Draft</span>
  </div>

  <div class="adm-stack adm-stack--loose">
    <section class="adm-group">
      <h2 class="adm-subheading">Terms</h2>
      <div class="adm-card adm-stack">
        <label class="adm-field">
          Reference
          <input class="adm-input" aria-invalid="true" aria-describedby="ref-error" />
          <small id="ref-error" role="alert">Enter a reference</small>
        </label>
        <label class="adm-field">
          Payment term
          <select class="adm-input">
            <option>30 days</option>
          </select>
          <small>Counted from the order date</small>
        </label>
      </div>
    </section>

    <section class="adm-group">
      <h2 class="adm-subheading">Reminders</h2>
      <div class="adm-card">
        <label class="adm-setting">
          <span>Send a reminder<small>One email, three days before the due date</small></span>
          <input type="checkbox" role="switch" class="adm-switch" />
        </label>
        <a class="adm-setting" href="/settings/providers"><span>Providers</span><svg>…</svg></a>
      </div>
    </section>
  </div>
</div>
```

Hide the save bar with `hidden`. Use `adm-page--editor` with `adm-split` for a main column and a rail.

Picker in a native dialog. Open it with `showModal()`.

```html
<dialog data-admin class="adm-dialog" aria-labelledby="pick-title">
  <form method="dialog">
    <header class="adm-dialog-head">
      <h2 id="pick-title">Select a client</h2>
      <button class="adm-btn adm-btn--icon" aria-label="Close"><svg>…</svg></button>
    </header>
    <div class="adm-dialog-body adm-dialog-body--list">
      <input class="adm-input" type="search" aria-label="Search clients" />
      <label class="adm-option"><input type="radio" name="client" class="adm-check" />Alizé SARL</label>
      <label class="adm-option"><input type="radio" name="client" class="adm-check" disabled />Brume SAS</label>
    </div>
    <footer class="adm-dialog-foot">
      <button class="adm-btn adm-btn--secondary" value="cancel">Cancel</button>
      <button class="adm-btn adm-btn--primary" value="select">Select</button>
    </footer>
  </form>
</dialog>
```

`adm-menu` with `adm-option` rows styles a `popover` menu. The app positions it.

Shopify Admin inspired the independent designs in this kit. See `visual-language.md` and `examples/README.md` under the catalogue path printed by `node scripts/catalogue.mjs`.

Helpers: `adm-stack` (`--tight`, `--loose`), `adm-row` (`--between`, `--loose`), `adm-split`, `adm-fill`, `adm-truncate`, `adm-label`, `adm-small`, `adm-muted`, `adm-num`, `adm-end`, `adm-link`, `adm-well`, `adm-card-foot`, `adm-empty`, `adm-paging`, `adm-row-action`, `adm-error`, `adm-sr`, `adm-wide-only`, `adm-narrow-only`.

## Limits

- **Type.** The kit names ShopifyInter and loads nothing. It renders when the page already registers the family, as the Polaris runtime does. Otherwise it falls back to Inter, then Segoe UI Variable Text at 108.5%, then system UI.
- **Host.** Embedded, Shopify owns navigation, the save bar, toasts and modals over the frame. Use the kit versions only in standalone tools.
- **Width.** Layout follows the `adm-page` container, so `adm-split`, `adm-wide-only` and `adm-narrow-only` need that ancestor. Field height, 16 px entry text and the dialog sheet follow a 767 px viewport. `adm-table--sticky` pins the heading only outside `adm-table-scroll`.
- **Unmeasured.** Critical tones (`adm-btn--critical`, `adm-badge--critical`, `adm-error`, invalid fields), the save bar, the press scale and the disabled switch are local choices.
- **Not covered.** Rail and global navigation, sticky identity columns, column chooser, toast, tooltip, metrics and charts. Behavior stays in the app: focus return, Escape, selection scope, menu placement.
- **Engines.** The kit needs CSS nesting and container queries. `corner-shape`, `@starting-style` and `linear()` easing refine Chrome. Other engines draw a plain radius and may skip entry and thumb motion.
- **Icons.** Supply original 16 px glyphs with `currentColor`. Wrap the label in a `span` when an icon trails it.
