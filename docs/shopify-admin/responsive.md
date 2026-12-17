# Responsive behavior

[Intent index](README.md) · [Measured layouts](inventory.md) · [Drafts](drafts.md) · [Motion](visual-language.md#motion) · [Rail, drawer and dock](host.md#reflow-and-interruption)

## Available space is not monotonic

The same Products list was resized in a desktop browser. These are observed adjacent CSS widths. Breaks can move with the host version, locale, scrollbar and page. The navigation is owned by the host. Measure the space actually given to an embedded app.

| Viewport | Table x | Table width | Heading row y | Evidence                                                                                         |
| -------- | ------- | ----------- | ------------- | ------------------------------------------------------------------------------------------------ |
| 1440     | 236     | 1180        | 195           | Full navigation, labeled actions and strip                                                       |
| 820      | 236     | 560         | 195           | Same navigation at portrait tablet width                                                         |
| 800      | 236     | 540         | 195           | Last sample with the large left inset                                                            |
| 799      | 76      | 699         | 195           | 159 extra pixels for the table as navigation contracts                                           |
| 768      | 76      | 668         | 195           | Narrow rail                                                                                      |
| 767      | 16      | 736         | 191           | Left rail gone. Header actions collapse.                                                         |
| 490      | 16      | 459         | 191           | Compact header with metrics still above the toolbar                                              |
| 489      | 16      | 458         | 276           | Search moved from y228 to y147 in the reverse direction. The metrics area now takes more height. |
| 390      | 16      | 359         | 276           | Period choices side by side, horizontal overflow within results                                  |

The 490/489 transition was reproduced in both directions. Screen height was 844 for these adjacent samples. The 820 and 1440 references used 1180 and 900 respectively. A design fitted only at “phone, tablet, desktop” would miss the tightest intermediate state.

## A form changes its reading order

The [new order workspace](drafts.md) changed independently of the Products strip. The context rail sat to the right at 1024 and below at 1023. A control in it moved from (716,260) to (252,729). Reversing the resize restored the original position.

| Width | Work area      | Context                                                     |
| ----- | -------------- | ----------------------------------------------------------- |
| 1440  | x276, 760 wide | x1084, width 280. 48 gap                                    |
| 1280  | x252, 648 wide | x948, width 280                                             |
| 1100  | x252, 468 wide | x768, width 280                                             |
| 1024  | x252, 416 wide | x716, width 256                                             |
| 960   | x252, 656 wide | Below at y527                                               |
| 820   | x252, 516 wide | Below at y545                                               |
| 768   | x92, 624 wide  | Below at y527                                               |
| 750   | x32, 675 wide  | Contact precedes products. Remaining context below at y802. |
| 390   | x32, 315 wide  | Contact still first. Remaining context below at y822.       |

A small available width can trigger a single column while the main navigation is still expanded. Restore a rail only if the main task can keep its own minimum width. Choose reading order from dependencies. Keep a single edit session while controls move. Verify that focus order and announcements match the visual order.

## Bottom navigation and return

Observed from the blank order at 390 × 844. Treat these as host constraints, especially for app-owned sticky actions.

- Search sat at (12,768), 56 square. Home, Orders, Products and Menu started at x80, 135, 190 and 245, y772. Each measured 54 × 48. Reserve the actual safe area. Do not copy these offsets into the app.
- Search focused a 252 × 20 search input at (57,23) inside a 306 × 48 pill with a 65 high header. Escape returned to the lower Search trigger.
- Menu revealed a 343 wide navigation area with 44 high rows. The page moved right by roughly 347 and the bottom targets shrank. Focus landed in the revealed region. Escape restored Menu and its 2 px blue outline. [Motion trace](visual-language.md#transitions-caught-in-flight).
- A menu choice may be followed by a sheet, a centered dialog, a near-full-screen creation form or a separate page. [Compare the narrow outcomes](overlays.md#three-narrow-outcomes).

## One screen, several kinds of overflow

At 390 the Products grid contained a 1054 px scrolling body in a 359 px window. After checking one row, a horizontal scroll by 370 moved both the header scroll container and the body by 370. The product-name cell moved from x100 to −270. Selection at x16 (36 wide), thumbnail at x52 (48 wide) and the trailing action at x331 (44 wide) stayed put. Sticky cells had an opaque surface matching their row.

The 31 high header showed a 90 × 24 selected-count trigger and 24 × 24 Actions. Opening Actions focused Bulk edit in a 212 × 48 row. Escape focused Actions. Clearing the checkbox removed selection. No action was applied. A mobile action for checked records belongs to this toolbar, separately from page overflow.

At the same viewport a company detail had a 295 px table, a catalog detail had a 587 px table and the Marketing table was 327 px wide. A box wider than its viewport is a reason to check scrolling, clipping and header alignment. Only the Products scroll was demonstrated here.

## Adaptation checks

1. Measure the container with its actual host and navigation in place. Vary width across a transition in both directions. Include the longest translated label, an empty result and a selected row.
2. Keep the highest priority identifier and action reachable. If fixing both edges leaves no useful center, offer fewer visible columns, a detail route or a different row presentation. Never shrink every cell until it fits.
3. Scroll inside the long region and then the page. Verify header, sticky backgrounds, focus outline, overlays, touch targets, keyboard escape and the last row above host controls.
4. Open an editor, change width, then cancel. Confirm the same parent, working values, scroll and next logical focus. Repeat on actual devices with keyboard, zoom, safe areas and reduced motion. Those device checks remain outside this capture.
