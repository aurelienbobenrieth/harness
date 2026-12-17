# Icon design and substitution

[Intent index](README.md) · [Measured visual language](visual-language.md) · [Implementation boundary](app-home.md)

## Choose by meaning

1. Name the action or noun in the merchant's language. A promotion, a gift card, gift wrapping and marking an order as a gift are different tasks. A seasonal treatment is decoration unless the season changes the decision.
2. Check the icon names and sizes supported by the installed version and [the public App Home icon](https://shopify.dev/docs/api/app-home/latest/web-components/media-and-visuals/icon). Compare with the adjacent control at the intended size. Use an existing semantic match first. A text action can be clearer than an unfamiliar metaphor.
3. For an actual gap, draw an original glyph from simple geometry. Keep it behind one app-owned mapping from intent to renderer. The caller supplies size, accessible name and tone. A future native icon should replace one mapping. Keep private assets, path data and internal names out of the app.

## What was measured

Drafts desktop, including the surrounding navigation. Visible SVG boxes were measured separately from their ink bounds. The table describes this sample, without inferring a universal Polaris specification.

| Context                 | Evidence                                                                                                                                    | Application                                                                                     |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| Navigation and controls | A recurring 16 × 16 viewport with a 16-unit square viewBox. Sample ink bounds before stroke spanned roughly 11–14 units across.             | Compare optical weight at actual size. A round shape may need slightly more room than a square. |
| Line treatment          | The most frequent 16 px path treatment had no fill, 1.5 px current-color stroke, round joins and ends. Some shapes were filled.             | Start with one consistent stroke. Use negative space to separate parts.                         |
| Small marks             | Both 12-unit artwork and scaled 16-unit artwork occurred at 12 px. A check mark rendered at 11 px with a heavier stroke in the source grid. | Redraw or simplify at small sizes if internal detail collapses.                                 |
| Destination rows        | Notification links paired a 20 px leading icon with a 20 px direction cue.                                                                  | Keep identity and navigation cue separate. Do not enlarge every mark to fill its control.       |
| Target                  | 28 px close button and compact toolbar controls. 24 px steppers in a compound field.                                                        | Hit area belongs to the button. Test touch spacing, keyboard focus and the label separately.    |

## Worked fallback · seasonal gift

Example brief for an original icon. The merchant marks an order for seasonal wrapping. If an ordinary gift symbol plus the label communicates the same action, use that. For a required seasonal distinction, let the package silhouette carry “gift” and suggest a fir with the ribbon. At 16 px, a snowflake plus a bow plus a box is unlikely to survive.

```svg
<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16"
     fill="none" stroke="currentColor" stroke-width="1.5"
     stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <path d="M5 5 8 1.75 11 5"/>
  <rect x="1.75" y="5" width="12.5" height="3" rx="1"/>
  <path d="M2.75 8v4.75q0 1.5 1.5 1.5h7.5q1.5 0 1.5-1.5V8M8 5v9"/>
</svg>
```

This is an original sketch for a labeled action. It is not a verified match or a claim that a public gift icon is missing. In an icon-only button the button needs a localized accessible name. Never rely on color or the glyph alone to communicate a consequential state.

## Acceptance

- Render the candidate between two native peers in the same row at 1× and 2×, normal and increased zoom. Compare baseline, apparent center, stroke density, clipping, gaps and recognition without a tooltip.
- Inherit text tone across default, hover, pressed, selected, disabled, critical and high-contrast states. Test against the actual surface. Mirror direction cues in RTL where their meaning changes. Keep object symbols stable.
- If the candidate only works enlarged, simplify the silhouette. If the meaning is still ambiguous, keep the label. Remove the local asset when the public equivalent passes the same checks.
