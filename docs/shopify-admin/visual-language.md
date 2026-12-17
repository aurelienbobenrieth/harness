# Visual language · evidence for app-owned gaps

[Intent index](README.md) · [Layout records](inventory.md) · [Public starting points](app-home.md) · [Icons](icons.md) · [Frame anatomy and interactions](host.md)

Use public components and their current theme first. Numbers here are CSS pixels sampled from the English desktop browser on 2026-12-15. Reuse relationships, then compare the running app with a sibling surface at the same available width. These are measurements of rendered UI, independent of Shopify's public token names.

## Frame and navigation

```text
1440 wide
     0          220  236                                      1416 1436
     global nav │    index heading and contextual actions         │    │
                │    strip or editor when relevant                │    │
                │    view / query / display                       │    │
                │    rows                                         │    │

Settings
     0   60                300            468              1252
     rail│ settings nav     │              784 column         │
```

- The main desktop shell began at (220,4), 1216 × 892 with 16 px outer corners. An inner region measured 1200 across. The regular wide index spanned 1180. The left edge of an editing page was x276 in the order example.
- The upper line can be compact navigation and actions, followed by a larger editable page identity. Avoid adding a second competing title when the host already supplies one. A back target represents the parent collection. A sibling switcher changes record identity. A view switch changes presentation within one record.
- At 820 the Settings content started at x332 with 436 available in Users. The draft already stacked while the outer navigation was still wide. At 390 global destinations and search sat at the bottom. The settings directory became its own destination. Test which controls move under overflow.
- An embedded app owns its content region and its declared destinations. The host owns global navigation, search, store identity and surrounding frame. Measure the actual available content box. Subtracting a 220 px shell inside an embedded app would count that space twice.

## Scale and type

The observed family was ShopifyInter. Measure the rendered advance as well as the declared weight. At 1168 × 730, navigation used 13/20 with −0.13 px tracking. Ordinary labels used weight 450 in #dcdcdc, children 450 in #a6a6a6 and the current label 500 in #fcfcfc. Search used 400. Products table headers used 12/18, 500, normal tracking and #4a4a4a. Row text used 13/20, 400, −0.13 px tracking and #101010. Links used 500.

Reference widths in CSS pixels were Home 36.06, selected Products 54.70, Collections 68.42 and Settings 49.55. Admin loaded the family from a public stylesheet, `https://shopify-assets.shopifycdn.com/static/fonts/shopifyinter/v0/styles.css`, and enabled the `calt`, `cv02`, `cv03`, `cv04`, `cv09` and `ss03` features. On 2026-12-16 Shopify's public Polaris runtime, `polaris-2.js` as well as the 2.1 release candidate, appended a ShopifyInter stylesheet to the page head. It styles its own components only. Declare the family and features on other text yourself. Tabular digits appeared on amounts and counters, while identifiers and running text kept proportional digits.

Links rendered #1650d0, #1347b9 on hover and #0d3faa when pressed. Keyboard focus used #5083f0. Offline, the examples fall back to local Inter, then Segoe UI Variable Text at 108.5% size adjustment, then system UI. Check wrapping and digit alignment in the target language. No font files travel with the catalogue.

| Observed role         | Size / line height       | Weight              | Placement                                                 |
| --------------------- | ------------------------ | ------------------- | --------------------------------------------------------- |
| Pre-launch question   | 28 / about 34            | See live peer       | Centered within about 600                                 |
| Page identity         | 26 / 32                  | 500                 | Second title line in the order composer and Settings      |
| Compact title         | 13 / 28                  | 500                 | In the page action bar                                    |
| Body and form content | 13 / 20                  | 400, occasional 500 | Labels, values, short explanations                        |
| Table controls        | 12 / 18                  | 500                 | 6 px vertical padding in sampled discount heading buttons |
| Compact action        | 12 / 16                  | 500                 | 28 high, pill outline                                     |
| Section headings      | 20 or 22 high line boxes | Varies              | Local ownership above a group                             |

## Surfaces and color

| Peer                     | Observed geometry or color                                                                                                               | Transfer                                                                                                                     |
| ------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| Action row               | Discount header actions at y16, height 28, gap 6. Primary base #101010. Icon and label variant had leading 6 and trailing 12 padding.    | One emphasized next action. Recede secondary controls. Measure the painted label separately from its wrapper.                |
| Form                     | 30 high selects, 32 high customer trigger, 16 checkboxes in the sampled desktop forms                                                    | Group the label, field, help and error. Grow for wrapped content and touch.                                                  |
| Card                     | Settings and draft groups frequently used a 20 radius. Settings sections drew `0 0 2px` at 24% black plus three 2% shadows.              | Separate whole tasks. A rounded search field does not imply a surrounding card.                                              |
| Overlay                  | 24 radius, white, fine dark outline and several soft shadows with increasing offsets                                                     | Elevate over the parent. Use native dialog behavior and depth.                                                               |
| Dashboard                | 26 radius, white on white, elevation visible on hover                                                                                    | Reserve the space for a reveal to prevent reflow. Provide keyboard and touch access.                                         |
| Neutral samples          | White, #f7f7f7, #f0f0f0, #ebebeb, #ddd occurred as opaque fills. #101010 primary text, #4a4a4a secondary, #606060 and #8c8c8c on glyphs. | Derive contrast from the final composited pair. Disabled and secondary are separate roles.                                   |
| Tinted fills in Settings | #b3f782, #d2f6fe, #fff5c5, #ffe45c, #ede6fe and #ffbf80 occurred in this session.                                                        | These are palette samples only. Select the semantic tone by meaning, include a status label and check the rendered contrast. |

In Chrome, cards, fields, menus and their options, badges, tooltips and dialogs drew `corner-shape: superellipse(1.333)` on their radius. Pills, checkboxes and the outer workspace stayed circular. Other engines draw a plain radius.

For a custom gap, bind surface, text, border, focus, selected and disabled roles once in the renderer. Prefer the public control's actual state colors. Sample the painted element in each state before adding a local override. Check the visible stroke at 1× and 2× and with forced colors. Keep brand colors out of the Admin frame.

## From a measured control to a new workflow

Products at 1168 × 730, rail expanded. The white workspace starts at (220, 4), the search control at (236, 147) and the table heading at (236, 195). Measure the border box. The search shadow extends one pixel farther. The [payment example](examples/terms.html) keeps those anchors on desktop and lets translated actions size to content.

| Sample                 | Rendering and movement                                                                                                                                                                                                                                                                                                                                                 |
| ---------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Add product            | 84 × 28 at (1060, 16). White on #101010 settles to #ddd on #0a0a0a on hover. Background color, shadow and transform declare 400 ms cubic-bezier(0.2, 0.8, 0, 1).                                                                                                                                                                                                       |
| Reflections            | Two elliptical white highlights. The upper one is centered at the top, radii 50% × 50%, fading from 20% opacity. The lower one is centered at 50% × 102%, radii 50% × 37%, fading from 15% to transparent at 67%.                                                                                                                                                      |
| Depth                  | Multiple black shadows around 13% opacity, 1–4 px below the button, with a near-black inset edge and a faint inner light. Check against white and gray.                                                                                                                                                                                                                |
| Export button          | 61 × 28, 12/16 medium with 6 px vertical and 12 px horizontal padding.                                                                                                                                                                                                                                                                                                 |
| Export dialog          | At this desktop width it also rises 24 px and fades in over 150 ms ease. Dismissal fades the panel and backdrop over 100 ms. Keep this motion separate from the scale and blur on Add custom item.                                                                                                                                                                     |
| Notifications settings | A 60 px rail and 240 px settings navigation precede a 784 px content column. Heading at (332, 64), 26/32 medium. Input height 32 px. Transfer the reading width when no secondary navigation is needed.                                                                                                                                                                |
| Switch                 | Settings > Customer accounts and the Products display menu at 1280. A 32 × 16 round track with a 1 px transparent border and 2 px inline padding: #ddd off, #d0d0d0 hovered, #101010 on, #0a0a0a hovered on. The color changes over 100 ms ease-in-out. A white 16 × 12 thumb with a soft four-layer shadow travels 11 px over 250 ms and overshoots by about 0.85 px. |

In the payment example, `--light` and `--bevel` approximate those reflections and edges. The 0.965 press scale over 80 ms, 480 ms tooltip delay and 340 ms simulated save are local choices.

At rest at 1280, off and on, the example switches differed from the Admin switch by at most one color level. For press and motion, the reference was [Polaris 2.1 RC](polaris-2-1.md) `s-switch` in isolation. Pressing darkens the off track to #c0c0c0 or returns the on track to #101010. The thumb stays 16 × 12. The examples interpolate 21 positions sampled in each direction every 12.5 ms. The [motion check](examples/check.html) verifies 6.27 px at 50 ms, 11.85 px at 162.5 ms and 11 px at 250 ms, alongside the rail timings.

## Tones in context

Sampled status pills were 20 high with 8 px corners and 12/18 type at weight 500. The same tone can serve several meanings. Carry the label and the domain state separately from the color.

| Where                           | State                                | Foreground | Fill                         |
| ------------------------------- | ------------------------------------ | ---------- | ---------------------------- |
| Products, Discounts and Markets | Active                               | #214b03    | #b3f782                      |
| Products                        | Draft                                | #01596f    | #8ce1f8                      |
| Orders                          | Unfulfilled                          | #574100    | #ffe45c                      |
| Products, Discounts and Orders  | Archived, Expired, Paid respectively | #4a4a4a    | Black at 5% over the surface |

Paid appeared neutral while Unfulfilled drew attention. A completed step can stop asking for attention even if its business outcome is positive. Confirm which outstanding decision each badge supports. Use the actual pair on the selected row to test contrast.

The Discounts grid had #4a4a4a headings on #f7f7f7, 12/18 at 500, height 31, with 10 px outer corner radii at the two ends. Product import and export were fully rounded, 28 high, #101010 on white with 12/16 at 500. The rounded field, heading strip and status pills each have their own edge. None establishes a shared card.

### Control states

The 390 wide order composer was probed with a pointer in a desktop browser. These samples describe the painted layers. A transparent button can sit over a separately styled container.

| Control                   | Rest                                                                                                      | Interaction                                                                    |
| ------------------------- | --------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------ |
| Add product               | 283 × 28, white text on #101010. Radius fully round, padding 6 × 12.                                      | After hover settled, #dddddd on #0a0a0a. Multiple small shadows still present. |
| Add custom item           | Same size, padding and 12/16 medium type, #101010 on transparent                                          | A secondary choice with the same hit area.                                     |
| Customer lookup           | 283 × 32, 12 radius, 13/20 regular, white. Thin black ring at 13% opacity and two faint downward shadows. | Container changed to #f7f7f7 on hover. Opening focused the search input.       |
| Selected Products row     | #f2f2f2 once the pointer moved away, including sticky cells                                               | Active selection toolbar remained while the body scrolled.                     |
| Product selection Actions | 24 square with #ebebeb fill                                                                               | #d0d0d0 while open. After Escape, 2 px solid #5083f0 outline.                  |
| Global Menu and Search    | Different target sizes in the [bottom bar](responsive.md#bottom-navigation-and-return)                    | The same 2 px #5083f0 keyboard return indicator appeared on both.              |

Use the target surface's focus treatment and leave room for it at clipping edges. Keep the underlying selection visible when a popover or focus ring appears. A pointer probe at narrow width cannot establish touch feedback.

## Motion

### Transitions caught in flight

These are endpoints and timing read from the browser while opening or dismissing specific surfaces. Durations are animation settings. Actual time to usable content can be longer.

| Interaction                           | Movement                                                                                        | Paint                                                   | Timing                                                                          |
| ------------------------------------- | ----------------------------------------------------------------------------------------------- | ------------------------------------------------------- | ------------------------------------------------------------------------------- |
| Discounts → Create, 1440              | Dialog starts 12 px below rest at scale 0.96                                                    | Opacity 0 to 1, blur 2 px to clear                      | 150 ms cubic-bezier(0.2, 0.8, 0, 1). Dimmer goes to 50% black over 200 ms ease. |
| Same dialog → Escape                  | Reverse toward +12 px and 0.96                                                                  | Fade and blur return                                    | 150 ms on the dialog                                                            |
| Products → Page actions → Export, 390 | Sheet moves up 24 px into place                                                                 | Opacity 0 to 1                                          | 150 ms cubic-bezier(0.25, 0.1, 0.25, 1)                                         |
| Same sheet → Escape                   | Sheet descends 24 px                                                                            | Opacity to 0 and 50% black dimmer to clear              | Travel 150 ms, fades 100 ms, same curve                                         |
| Draft → Menu → Escape, 390            | Displaced page returns from about 347 px on the x axis. Smaller controls return from scale 0.6. | A dimming layer fades from 0.7 to 0. Controls reappear. | 400 ms cubic-bezier(0.2, 0.8, 0, 1)                                             |

The last row describes the host shell. Let Shopify own it. Avoid adding an app transition that doubles the motion of the platform. For local motion, decide what stays spatially anchored and use a single owner for entry and dismissal.

### Declared effects

The browser exposed these **computed transitions**. Durations describe declared properties. They cannot establish travel distance, actual elapsed time, dropped frames or reduced-motion behavior.

| Element sampled                    | Property                                        | Duration and curve                                                                             |
| ---------------------------------- | ----------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| Discount type / custom item dialog | Display, overlay, opacity, transform and filter | 150 ms, cubic-bezier(0.2, 0.8, 0, 1)                                                           |
| Same dialog                        | Backdrop transitions                            | 200 ms. The sampled backdrop color alone was transparent.                                      |
| Same dialog                        | Shadow                                          | Separate 2 s declaration. Do not hold focus or delay dismissal for it.                         |
| Header and close buttons           | Fill, shadow and transform                      | 400 ms, cubic-bezier(0.2, 0.8, 0, 1)                                                           |
| Discounts view trigger             | Control transition                              | 300 ms, cubic-bezier(0.42, 0, 0.58, 1)                                                         |
| Settings sample                    | Background, border and shadow                   | 100 ms ease-in-out for background. Border effects also used cubic-bezier(0.19, 0.91, 0.38, 1). |
| Draft and Settings sample          | Opacity with translation                        | 150 ms, cubic-bezier(0.19, 0.91, 0.38, 1)                                                      |

For a local transition, settle focus and selection from state. Let the animation be interruptible. On rapid reopen, preserve the latest requested state. Do not depend on a timer or transition-end event to commit an action. Respect reduced motion, keep focus visible and avoid moving distant content to explain a local change. Compare rest, entry, interrupted entry, exit and scroll while open. Record a live trace if the trajectory matters.
