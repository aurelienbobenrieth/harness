# Shopify Admin pattern catalogue

**Start with the merchant's decision.** For Shopify apps, open the [App Home example](examples/app-home.html), [choose the composition](tables.md) and [check the public primitives](app-home.md). The normal path needs no live Admin session.

For a full redesign, use [the reconstruction workflow](reconstruction.md) and [the merchant language example](merchant-language.md). For an exact sibling, jump to [98 measured destinations and states](inventory.md). Measurements are evidence for a specific store and width. The public app surface determines what can ship.

| Merchant intent                                        | Go to                                                          | Decision to carry over                                        |
| ------------------------------------------------------ | -------------------------------------------------------------- | ------------------------------------------------------------- |
| Build an internal dashboard or embedded app            | [Frame, top bar and App Bridge](host.md)                       | Who handles navigation and unsaved work?                      |
| Filter, sort or save a view                            | [Resource view](data-views.md)                                 | What happens when the merchant cancels an edit?               |
| Finish setting up                                      | [Launch](home.md#launch)                                       | What can the merchant do next?                                |
| Resume pending work                                    | [Task link](home.md#task-link)                                 | Where does the count lead?                                    |
| Add context without leaving a draft                    | [Composer](home.md#composer)                                   | What keeps focus when the menu closes?                        |
| Monitor a collection while working on it               | [Metrics strip](products.md#metrics)                           | Do period and row filters have the same scope?                |
| Combine counts, shortcuts and a list                   | [Metaobjects](tables.md#mixed-pages)                           | What opens when a merchant clicks a count?                    |
| Configure or compare a subset                          | [Framed tables](tables.md#framed-tables)                       | What belongs inside the same boundary?                        |
| Scan several trends                                    | [Dashboard](analytics.md#dashboard)                            | Which controls act on a single panel?                         |
| Compare ranked breakdowns                              | [Attribution](analytics.md#attribution)                        | Where does a summary lead?                                    |
| Find a report or inspect its numbers                   | [Directory and report](analytics.md#directory-and-report)      | What do rows represent here?                                  |
| Find a subset                                          | [Views and search](products.md#views-and-search)               | What can the merchant clear or save?                          |
| Inspect one value or act on several rows               | [Grid](products.md#grid)                                       | What changes on selection?                                    |
| Choose which records an action covers                  | [Export](products.md#export)                                   | Which scope is proposed, and which options are available?     |
| Work on one resource                                   | [Product](product.md#product)                                  | Which attributes belong to the parent?                        |
| Compare or edit children                               | [Variants](product.md#variants)                                | Which child remains current across views?                     |
| Configure defaults and find exceptions                 | [Notification settings](notifications.md#settings)             | What applies across destinations?                             |
| Inspect an event in context                            | [Event and channel](notifications.md#event-and-channel)        | Which actions make sense in each preview?                     |
| Create, save or resume a composition                   | [Order drafts](drafts.md)                                      | What does cancel discard, and who owns the current draft?     |
| Plan a multi-section editor                            | [Record anatomy](records.md)                                   | Which inputs govern other groups, and what is merely context? |
| Choose a dialog, sheet, menu or side panel             | [Overlays](overlays.md)                                        | Where does focus go after the opener moves?                   |
| Change a store rule or its local exceptions            | [Settings](settings.md)                                        | Is this a default, an override or the effective value?        |
| Reflow a page                                          | [Responsive behavior](responsive.md)                           | Which tasks change order when the shell changes?              |
| Match density, tone, elevation or animation            | [Visual language](visual-language.md)                          | Which property carries meaning across states?                 |
| Replace a missing glyph                                | [Icon design](icons.md)                                        | Can its meaning and optical weight survive at 16 px?          |
| Translate internal operations into a merchant workflow | [Mandates and attempts](merchant-language.md)                  | Which record owns the decision?                               |
| Expand a selection past the current page               | [Discounts](editing.md#a-selection-is-larger-than-one-page)    | Do selected rows and matching rows mean the same thing?       |
| Edit several records in place                          | [Bulk editor](editing.md#a-work-grid-is-a-destination)         | When should the grid replace the list?                        |
| Create a product or leave an unfinished edit           | [Create product](editing.md#create-product)                    | What triggers the save bar and confirms departure?            |
| Combine eligibility, dates and rules                   | [Amount off order](editing.md#amount-off-order)                | Which choice reveals the next inputs?                         |
| Explore a report                                       | [Query and configuration](exploration.md#exploration-controls) | What stays visible while adjusting the result?                |
| Navigate nested scopes                                 | [Markets](exploration.md#hierarchy-beside-a-list)              | When does a tree give way to tabs?                            |
| Fix one item before saving its parent                  | [Menu items](exploration.md#inline-menu-items)                 | Where does validation happen?                                 |
| Select media inside an editor                          | [Image picker](media.md#insert-an-image-into-text)             | Does the next choice replace the first?                       |
| Reach secondary editor actions                         | [Formatting](media.md#formatting-a-description)                | Which toolbar actions move into overflow?                     |
| Manage a channel                                       | [Theme preview](media.md#active-preview-and-alternatives)      | What belongs to the active theme?                             |
| Check a reconstruction                                 | [Three runnable examples](examples/README.md)                  | Does the same task survive a change of width?                 |

## Choose the surface

| Observed interaction                                                                     | Candidate when designing an app                              |
| ---------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| [Channel count](products.md#grid) opens a list beside the cell                           | Explain a value in place.                                    |
| [Tags](product.md#product) opens a searchable picker                                     | Change a bounded attribute without losing the parent.        |
| [Export](products.md#export) takes focus, with separate scope and format choices         | Isolate one decision with an explicit exit.                  |
| [Variants](product.md#variants) keeps siblings beside the active child                   | Support repeated comparison within a parent.                 |
| [Notifications](notifications.md#event-and-channel) leads to a page with its own actions | Give a task its own address when it needs deeper navigation. |

## Example transfer · payment mandates

[Try the SEPA prototype](examples/terms.html) or [follow the payment, draft, recovery and import scenarios](examples/README.md#deferred-payments).

A merchant asks to connect a provider and find mandates needing review. **What should they see when no mandates appear?** These are candidate states to validate with the product owner.

```text
Provider setup incomplete     → next setup step, if connection is required
Connected, none need review   → explain that the queue is clear
Review items hidden by search → keep the search visible and offer a reset
One mandate needs inspection  → open its details from the filtered list
```

If “needs review” already exists on the record, try a saved view before building a queue. Add a dedicated queue if the work needs ownership or ordering that a filter cannot express. A store-wide export default says nothing about permission to act on a batch of mandates. Verify that decision separately.

## Observation boundary

First-hand inspection of the English Shopify Admin on a development store, 2026-12-15. [Layout samples and limits](inventory.md) distinguish browser geometry at three widths from exercised interactions. Only selected flows have interaction traces. Real touch, device keyboards and consequential submissions remain untested.

The [shared frame](host.md) and [resource controls](data-views.md) have separate interaction notes. The [three offline reconstructions](examples/README.md#standalone-reconstructions) simulate the host even when their navigation is hidden.

Page inventories and interaction traces describe this session. Transfer notes are design hypotheses. Component names describe roles. Verify availability on the [target surface](https://shopify.dev/docs/api) before choosing a Polaris component or claiming a requirement. All routes omit store and record identifiers.
