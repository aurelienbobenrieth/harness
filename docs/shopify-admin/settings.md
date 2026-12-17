# Settings and access

[Intent index](README.md) · [Notifications](notifications.md) · [Store measurements](measurements/account.md) · [Commerce](measurements/checkout.md) · [Data and policies](measurements/policy.md)

## Choose the container

A setting can be a single value, a list, a gateway to another page, or a guide to making the feature available. Use the smallest one that lets the merchant understand scope, see the current value and recover from a change.

| Observed family             | Composition                                                                                                                              | What matters when adapting                                                                                                             |
| --------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| General                     | Contact and address, store defaults, order identifier format, processing, assets, resources, organization and transfer options           | Separate routine defaults from rare ownership decisions. Use a summary and a destination for an independently meaningful group.        |
| Users, apps, sales channels | One contained directory, sometimes with tabs, search or selection                                                                        | A single directory can justify a frame. Keep row actions and filters local. A connection is distinct from launching a workspace.       |
| Billing                     | Organization-level context, summary and invoice rows                                                                                     | Name who is billed. Carry that scope through a drill-down and back.                                                                    |
| Locations                   | All locations, default location, point of sale and app or custom fulfillment groups                                                      | A default is a reference to one row. Show the effect of replacing it beside that decision.                                             |
| Checkout                    | Configurations, contact method, customer fields, marketing consent, tipping, abandonment email timing, language, advanced choices, rules | Distinguish the version being configured from its live state. Prefer linked groups when there are several dependent choices.           |
| Accounts                    | Current legacy status, sign-in links, existing account experience, alternate experience, authentication                                  | Existing stores may have different settings. State which experience currently applies before presenting a replacement.                 |
| Payments                    | Test-only development context, gateway, methods, additional and manual methods, configuration                                            | Separate test availability, connection and activation. A visible brand or provider logo proves none of them.                           |
| Shipping                    | Shipping options, estimates, labels, packages, carriers, routing, local delivery and pickup, documents, customizations, fulfillment      | Anchor each rule to its owner. The observed screen also redirected attention to Markets. Give a moved setting one editing destination. |
| Taxes                       | Service, regions, duties, customs information and calculation options                                                                    | Split store defaults from region-specific work. Avoid assuming that a region row is an enabled service.                                |
| Custom data                 | Resource types lead to definitions. Metaobject definitions form a separate section                                                       | Choose owner type before schema. Editing one resource's value is a different task.                                                     |
| Privacy and policies        | Automation status, notices, marketing, storage. Return rules and written policies were distinct groups                                   | A text editor and a rule engine can describe the same business area. Keep their effects separate.                                      |

These are section-level observations on a development store. Billing, payment, account and policy changes were not exercised.

## Navigation within Settings

At 1168 × 730, the [host rail](host.md) stays folded. A fine divider at x60 separates it from the 240 px navigation for settings. Back at (73,14) returns to the previous work area. Search at (75,58) occupies 211 × 32. Group organization access above store preferences, with the current store's identity beside its avatar. Pin the account below the scrolling list. Use 30 px rows, 16 px icons and text at x107.

Align the back label, search text and destination names at x107. The back label measured 13 px at weight 600 with normal tracking. The organization name and subtitle use 12/18 at 500 and 450, with −0.06 px tracking. The search input starts at y61 with a 24 px line height.

After loading, each destination travelled from 60 px left, faded in and cleared a 2 px blur over 400 ms on the rail curve. Start successive rows 10 ms apart. The capture included a separate loading stage. Avoid delaying rows whose data is already available. On a section change keep the list mounted and move the highlight.

Typing replaced the groups with results below the input at y95. The first 28 px row was highlighted and matching text was emphasized. Keep focus in search as arrows change the active result. Escape clears the query. The payment example searches within defaults and providers.

The page starts at x300 through 820, 800, 799 and 768 px. At 1168 the 784 px reading column starts at (332,64), with a 26/32 title and external section headings. On General at 1280 the title used −0.52 px tracking. Headings used 15/22 at 500 with −0.15 px tracking, 15 px above their surface and 35 px below the previous one. Labels used 13/20 at 500, 6 px above a 30 px select. Help text used 12/18 at 400 in #4a4a4a, 6 px below. Place related controls inside one surface with 16 px padding. A second breadcrumb above that title costs a row.

On Customer accounts at 1280 an on/off setting filled a 40 px row. A 20 px icon column, a 12 px gap, a title and a description, then a 32 × 16 switch centered on the right. Both text lines used 13/20 at 400 with −0.13 px tracking, #101010 for the title and #4a4a4a for the description. The 16 px glyph was #707070. The text sits in shadow DOM, so read the computed style through the slot that renders it, or sample pixels. The light DOM parent reported #101010 for both lines.

At 767 px and below, the section list becomes a separate destination. On a 390 px phone the detail's 28 px back control at (16,12) opens that list. Its title begins at (32,60), search at (32,116) is 48 px high and destinations occupy 44 px rows with trailing chevrons. The bottom dock remains available. Distinguish returning to this list from leaving Settings entirely.

## Why the same setting grows taller

The main **Users** frame kept 10 px between its outer edge and the table on both sides. A separate 300 px settings navigation area remained at 820. At 390 the toolbar changed and the section kept its own insets.

```text
Viewport   Frame x / width    Table x / width    Tab strip x / width
1440       468 / 784          478 / 764          476 / 660
 820       332 / 436          342 / 416          340 / 312
 390        32 / 326           42 / 306           40 / 178
```

In **General**, the first major group heading was at y128, 128 and 124 respectively. The second started at 402, 442 and 518. The seventh reached 1926, 2210 and 2454. Wrapping and changes inside individual groups accumulate. Match the recurring gaps locally. Absolute y coordinates will drift with translation and field content.

For **Shipping**, the 784 px outer group contained a 752 px inner area with a 730 px table. This is a different inset from Users. Scope controls to that local table when they manipulate only its rows. Avoid adding another frame inside each row.

## Transfer to an app setting

```text
Index of capabilities
    setup needed       → show the next prerequisite
    unavailable here   → explain scope, role or store restriction if known
    configured         → current summary and Manage

Manage one capability
    global default     → value and its effect
    local overrides    → scoped table with a way back to default
    preview            → realistic sample with its own local controls
    external effect    → explicit audience and action
```

This is a candidate interaction model. Ask which setting wins when a global default and local override disagree. Keep the override and effective value distinct. A success message needs confirmation from the owner of the change. When that cannot be observed, retain a pending or unknown state. Test permission loss between viewing and saving.

For narrower layouts, ensure an action still names the item after moving into overflow. Preserve the selected owner, filter and unsaved change when a directory becomes its own destination. See [the notification event and preview](notifications.md#event-and-channel) for a worked drill-down.
