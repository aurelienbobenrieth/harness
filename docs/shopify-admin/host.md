# Who owns the frame?

[Intent index](README.md) · [Local shell and embedded adapter](examples/admin-shell.js) · [Responsive transitions](responsive.md) · [Overlay families](overlays.md)

Choose the host before sketching the page. A merchant can search all of Admin, filter one resource list and narrow the choices in a dialog. Those are three different scopes. Opening one must never quietly change another.

| Responsibility                                                     | Embedded Shopify app                                                 | Standalone operations dashboard                                             |
| ------------------------------------------------------------------ | -------------------------------------------------------------------- | --------------------------------------------------------------------------- |
| Identity, store switch, global destinations, alerts, global search | Shopify surrounds the app                                            | Supply one persistent frame. Use your own identity, routes and permissions. |
| App destinations and page actions                                  | Declare destinations and use the public host surface where supported | Keep the current group open. Put page actions on the content surface.       |
| List query, view, selection, editing                               | App owns these in both modes                                         | Same page model and local components                                        |
| Save, discard, prevent unwanted exit                               | Bind host controls to the draft's real operations                    | Connect the page action bar and route guard to the same draft               |
| A decision that must block the whole host                          | Use a supported host overlay                                         | A modal owned by the frame can cover the navigation too                     |

## Anatomy observed in Admin

English desktop session, 1440 × 900. Coordinates are CSS pixels from the viewport origin. The top of this version has **two aligned areas**. Brand, collapse and global search live in the dark left column. The upper action row belongs to the inset white page. A second full-width black header would move the entire page down.

```text
 x0                220   236                                1416 1436
 ┌──────────────────┬────────────────────────────────────────────────┐
 │ mark        fold │   back · page name               page actions  │ y16
 │ global search    │   metric strip or workspace title              │ y58
 │ home             │                                                │ y100
 │ orders     count │   view · query · criteria             display  │ y147
 │ products         │   selection / headers                          │ y195
 │   child routes   │   rows                                         │ y227
 │ …scroll…         │                                                │
 │ channels / apps  │                                                │
 │ settings         │            contextual assistant                │ y834
 │ store     alerts │                                                │
 └──────────────────┴────────────────────────────────────────────────┘
```

- Near-black surround, page at (220,4), 1216 × 892, 16 px outer radius. The initial page action row sits at y16 with 28 px controls. Products uses a back and resource glyph pair, title, preview, import, export, overflow and primary creation action. Drafts gives that space to the parent route and save controls. The larger heading belongs to the working area.
- Fold control (180,17), 32 × 30. Search pill (14,58), 192 × 28 with a larger 220 × 36 target. Keep the shortcut visible. The navigation scrolls between the search area and the settings and account footer. Keep the current page reachable when groups expand.
- First three rows begin at y100, 130, 160. Hit area x12, 198 × 30, glyph near x22, text at x46, 13/20 medium. Put counts at the trailing edge. Selected row has a lighter rounded fill, subtle inner highlight and stronger text. Children align to the parent text. Channel and app headings form separate groups. Settings opens a [second level of navigation](notifications.md#settings).
- Folded rail takes 60 px. The first targets start at x14 and keep their 30 px rhythm. Children leave the flow. On Drafts at 1280 the parent Orders target kept the selected pill at (14,130), 32 × 30, with its glyph at #fcfcfc. Hover on Products revealed a 124 × 186 flyout at (65,160), with 28 px child rows. In the example, Right Arrow enters it and Escape restores the trigger. Keep the pointer path across the gap alive. Reposition a low flyout to keep its last item reachable.
- [Global search](#global-search) opened at (396,210), 648 × 480 with the input focused. Escape returns focus to Search. Keep the scoped query independent of the page filters.
- A floating assistant occupied roughly 376 × 50 near y834, centered on the work surface. Keep row actions and the end of the scroll range reachable. The offline example reserves this space and renders a nonfunctional placeholder. Omit it on dashboards without such a feature.

## Global search

On Products at 1280 × 800, the centered surface started at (316,160). Its 24 px superellipse corners framed a white surface over a 71% black scrim. Opening took 300 ms, easing in and out from 96% scale and zero opacity. Honor reduced motion.

| Region          | Desktop measurement                                               | At 390 × 844                                              |
| --------------- | ----------------------------------------------------------------- | --------------------------------------------------------- |
| Surface         | 648 × 480, centered through 768 px                                | Full viewport from 767 px down                            |
| Query           | 61 px row including divider, input (356,182) 568 × 20, type 13/20 | Field (16,9) 306 × 48, input (57,23) 252 × 20, type 16/20 |
| Scope           | Five 20 px chips at y233, 8 px gaps, 13/20 regular                | Hidden                                                    |
| Empty hint      | Center of the remaining region, 15/22                             | Centered horizontally at y73, 12/18                       |
| Exit and action | Click outside or Escape. Enter hint in a 49 px footer             | Close target (330,11) 44 × 44. No footer                  |

Measure the rendered label. The outer chip declared 12/18 medium, but its nested text used 13/20 regular. Apps, Customers, Orders, Products and Sales channels measured 47.23, 81.53, 57.14, 69.81 and 107.56 px wide.

Choosing Orders moves the chip into the query line. Its removable 69 × 20 form moves the input origin from x356 to x433 and releases 28 px for results. Backspace on an empty field restores the category strip. Removing the chip also works with a query present. In the local examples, arrows move through the two available destinations and Enter requests navigation.

## Reflow and interruption

Observed boundaries on Products were 800 → 799 for the rail and 768 → 767 for the dock. A user can also fold the rail on a wide viewport. Treat the available page width, folded state and mobile drawer as separate inputs. At 820 the rail still takes 220 while the [draft](drafts.md) has already stacked.

At 390 × 844, page back and icon occupy (16,12), 60 × 28. Title starts at x84. Overflow and create become 28 px controls at x313 and x347. Search is a 56 px circle at (12,768). The dock at (76,768) is 227 × 56, with four 48 px targets for Home, Orders, Products and Menu. A separate assistant target sits at x311. Use safe-area padding on a device.

Opening Menu revealed the dark navigation and shifted the rounded, dimmed page right by about 347 px. The drawer search was at (12,72), 319 × 44. Rows began at (12,126) with 44 px pitch. The product group included an explicit All products entry. Settings and Close replaced the dock. See [return paths](responsive.md#bottom-navigation-and-return).

The prototype uses this interaction policy for operations dashboards.

```text
Page → open drawer → page inert and scroll locked
     ← close, Escape or resize → restore access, preserve query and scroll
Page → open global search → dismiss local popover, keep committed query
     → select route → check draft before changing location
Local dialog open → keep global shortcut out of the dialog
Dirty draft → request other route → keep editing → same draft
                                   → discard and leave → requested route
```

### Motion observed at 1168 × 730 and on phones

The desktop search background measured 192 × 29 here. The selected row paints the same width at x14 inside the larger target. A 20 px icon box at x20 centers its 16 px artwork at x30. Neutral icons used #8c8c8c at 90% opacity, reaching full opacity on hover over 150 ms ease. The footer reserves two 30 px rows for Settings and the account. The bell sits alongside the account while expanded. On collapse it gains its own row and Settings moves up 42 px.

| Action                                                   | Coordinated movement                                                                                                                                     |
| -------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Fold or expand                                           | Rail and content edge move together between 220 and 60 px in 250 ms, cubic-bezier(0.2, 0.8, 0, 1). Sample both edges mid-flight.                         |
| Fold control arrives                                     | Scale from 0.75 and clear a 2 px blur over 250 ms on collapse or 400 ms on expansion. The extra footer control enters over 400 ms after 100 ms.          |
| Hover the folded brand                                   | Exchange mark and expand glyph in the same 32 × 30 target at (14, 17). Fade and scale between 0.8 and 1 over 150 ms ease. Provide the same cue on focus. |
| Enter [Settings](settings.md#navigation-within-settings) | Rail contracts to 60 px while the page moves to x300 in 250 ms. The second column fades from 0.5 to 1 in 200 ms, cubic-bezier(0.19, 0.91, 0.38, 1).      |

On phones, move the page to reveal the drawer. Observed offsets at 320, 375, 390 and 414 px were 285.6, 334, 347.2 and 364 px. The last offset held through 767 px. The examples approximate this with `min(88vw + 4px, 364px)`. The page corners round to 55 px except at top right. Dim to 0.7 and shrink the fading dock to 0.6. Rows enter from 60 px left with a 10 ms stagger over 400 ms on the fold curve. Leave room for a 48 px close target beside Settings.

Remove travel for reduced motion. Settle focus independently of animation completion. See [observed motion samples](visual-language.md).

## App Bridge boundary

Use the APIs supported by the installed version. Keep product state outside the host adapter. The local example chooses its mode at mount. A real integration gets that choice from deployment configuration.

| Public contract                                                                                                | Integration rule                                                                                                                                                                                      | Offline evidence                                                                                                                                                                      |
| -------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [Navigation](https://shopify.dev/docs/api/app-home/latest/apis/user-interface-and-interactions/navigation-api) | Use normal app routes for app content. For a Shopify destination use a supported admin link, e.g. `<a href="shopify://admin/products" target="_top">Products</a>`.                                    | Embedded mode mounts no rail, command palette, dock or global shortcut. Standalone navigation sends a cancelable `admin:navigate` before changing location.                           |
| [Save bar](https://shopify.dev/docs/api/app-home/latest/apis/user-interface-and-interactions/save-bar-api)     | Choose automatic `data-save-bar` on a form or an explicit `ui-save-bar`. For an explicit bar, bind its primary and discard buttons, show on the first change, hide after a confirmed save or discard. | The embedded adapter consumes `admin:dirty`, calls `shopify.saveBar.show(id)` and `hide(id)` once per transition and forwards the buttons. The fake host tests the restored quantity. |
| [Toast](https://shopify.dev/docs/api/app-home/latest/apis/user-interface-and-interactions/toast-api)           | Send a short result through `shopify.toast.show(message)`. A durable failure needs a visible recovery point.                                                                                          | `admin:toast` reaches a spy in embedded tests and a live region in standalone mode.                                                                                                   |
| [Modal](https://shopify.dev/docs/api/app-home/latest/apis/user-interface-and-interactions/modal-api)           | Use a supported, registered modal with the host's show and hide API when content must cover Admin. Keep local menus anchored inside the page.                                                         | HTML dialogs exercise local focus and cancellation. The sandbox cannot demonstrate a modal crossing the iframe boundary.                                                              |

For a connected app, verify the host chrome, route history and Back, Save failure with the draft retained, leave confirmation, focus after dismissing a host modal and safe areas on a device. The mock records calls only. It cannot certify rendering, permissions, navigation interception or persistence.

### Connected editor observation, 2026-12-17

In a development app, trying to leave an incomplete draft kept the route and first field intact. Save was blocked via `aria-disabled` even with `disabled` false. Completing the second field enabled Save. Discard returned to the list. No write was submitted.

| Admin width | App content width | Host actions above the iframe           |
| ----------- | ----------------- | --------------------------------------- |
| 1280        | 1056              | Text, 28 px high                        |
| 820         | 596               | Text, 28 px high                        |
| 768         | 704               | Text, 28 px high                        |
| 767         | 767               | Icons, 28 × 28 px with accessible names |
| 390         | 390               | Icons, 28 × 28 px with accessible names |

The expanded rail made the app narrower at 820 than at 768. Measure the actual container. Keep breakpoints and host button presentation under Shopify's control.
