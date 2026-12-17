# Notifications · settings and previews

[Intent index](README.md) · Settings → Notifications → Customer notifications → Order confirmation.

## Settings

```text
Global rail   Settings navigation     Notifications
              Back                    Sender email
              Search                  Customer → event groups
              Organization            Staff
              Store                   Fulfillment provider
                                      Webhooks
```

Global navigation narrowed to 60 px. The adjacent 240 px settings column contained a back control, scoped search and two navigation groups. The main panel centered a 784 px column. Its sender field sat above the destinations. Three recipient links shared one group. Webhooks appeared separately.

Each destination row had a 20 px icon, stacked name and consequence, then a 20 px navigation cue. A 12 px gap separated the columns. The link text used 13 px type on 20 px lines.

```text
Search settings → type “notif” → results replace the settings links
Arrow down      → active option changes, focus stays in the input
Esc             → query clears, navigation returns, current page remains
```

At 390 px the settings column became a separate screen. The back control on Notifications opened that screen with search and both navigation groups. Descriptions wrapped in taller rows. Global destinations stayed in the bottom bar.

**Transfer.** Offer direct access to a shared setting. Give each destination a short description of who is affected. A provider with external verification needs its own connection states. A settings link alone cannot communicate success or failure.

## Event and channel

Opening the customer row led to a grouped directory. Rows paired event names with trigger descriptions. Some rows also had an independent switch. For example, local delivery events exposed switches while the order confirmation link opened a preview.

| Directory area        | Groups observed                                                                                   |
| --------------------- | ------------------------------------------------------------------------------------------------- |
| Order lifecycle       | Processing, pickup, local delivery, shipping updates, order exceptions, returns and cancellations |
| Payment and retail    | Gift cards, store credit, payments, point of sale                                                 |
| Customer relationship | Accounts and outreach, marketing confirmation, remarketing                                        |

The event page widened to about 966 px. An ancestor trail and back link sat above two equal-width tabs.

```text
Order confirmation
├ Email   → framed message preview, test-send and code-edit actions
└ SMS     → text preview, channel information, app link and deactivation action
```

Switching to SMS changed the available actions as well as the preview. Switching back restored the email view. The Notifications ancestor link returned directly to the directory of destinations.

**Transfer.** Use tabs for alternative representations of one event. Re-evaluate the actions with each tab. A switch beside a row and opening its detail should have distinct targets. Use a single preview if there is only one channel.

## Limits

The customer path was followed. Other destinations were inventoried at the first level. No address edit, switch change, test message, code edit or deactivation. Channel availability on other stores and the save lifecycle remain unverified.
