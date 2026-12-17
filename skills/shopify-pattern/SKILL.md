---
name: shopify-pattern
description: Measure, compare or score embedded Shopify screens against observed Admin patterns and value sheets. Use for visual parity and explicit shopify-pattern requests. Start new merchant workflows with shopify-ui. For submission readiness use shopify-review.
---

# Shopify pattern

| Command                                                           | Does                                                                  | Changes the app                    |
| ----------------------------------------------------------------- | --------------------------------------------------------------------- | ---------------------------------- |
| `/shopify-pattern <what to build or change>`                      | the whole loop                                                        | yes                                |
| `/shopify-pattern compare <route or element>`                     | steps 1, 2, 6 and 8 on what exists                                    | no                                 |
| `/shopify-pattern score <component, section, page, route or app>` | [score](references/score.md)                                          | not until the owner picks findings |
| `/shopify-pattern measure <intent or entry id>`                   | steps 1, 2, 4 and 7: measure the admin, write the entry and its sheet | no                                 |

For a build, start with the surface and verification rules in shopify-ui when installed. Use this loop for measured parity. Compare and score are read-only.

The admin is the reference. A [value sheet](references/sheets.md) holds what was measured there; the catalog, existing components and neighbour screens only point to it.

## Two folders

- **This skill** says what the admin does: `catalog.md`, `catalog/<family>.md`, `sheets/<entry id>.json`, `recipes/<UI kit>.md`, `scripts/`. It knows no app. Do not write in it.
- **The project folder,** `.agents/shopify-pattern/` at the repo root, says what is true of this app ([project](references/project.md)). It starts absent; each file appears the first time a pass has something to record. Read what exists at the start of a pass; every write-back goes there.

## Loop

Per element the task touches ([loop](references/loop.md) has each step in full):

1. **Intent:** one line: what the merchant learns and does next.
2. **Lookup** the project's `catalog.md`, then [catalog.md](catalog.md). No entry: research and write one.
3. **Resolve** only unanswered merchant decisions that affect behavior.
4. **Get the admin's values** from a sheet under 30 days old, or measure the admin. A failed measurement leaves that element unverified.
5. **Build** with public Polaris first. Isolate genuine gaps.
6. **Compare** each state the sheet holds until 0 differences are left.
7. **Record** authorized measurements in the project folder.
8. **Report** with the block in [report](references/report.md): an element not compared in this pass is not done.

## Rules

- **Form, not substance.** Layout, shape and wording may change; no setting, fact or behaviour the merchant needs disappears.
- **The admin wins over the sheet, the sheet over the entry's text.** Differs today: measure again, correct both.
- **The owner's rules** in `project.md` apply unless a sheet shows otherwise.
- **The host draws the chrome** (`chrome.*`: modal, save bar, toast, title bar, navigation). Ask for it through App Bridge; an app screen never draws it.
- **Admin writes.** Read only unless explicitly authorized to create and remove one dev-store fixture. Follow [method](references/method.md).
- **No analog.** Search the whole admin and Shopify's own apps first, then compose the nearest entries and write `Admin: none` with the reason.
- **UI kit.** Use public interfaces. Keep inspection of private markup confined to measurement tools.
- **Copy is part of the pattern.** The admin's wording and length in every locale ([catalog/copy.md](catalog/copy.md)).
