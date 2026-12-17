# Verify the rendered workflow

Use trusted journeys with synthetic data or a test account. The CLI resolves Playwright, Playwright Test or playwright-core from the journey or working directory. It installs nothing and saves no screenshots by default. It runs Chromium at 1280 × 800, 820 × 1180 and 390 × 844 in isolated contexts. The last simulates reduced motion. Omit `--channel chrome` for Playwright's Chromium.

## Shopify apps, including prototypes

```sh
node path/to/shopify-ui/scripts/verify.mjs ./journey.mjs --channel chrome
```

Run `examples/app-home.mjs` from the catalogue as a first journey. It uses Shopify's CDN. Embedded journeys also run at 596 × 1122, the space left by the expanded rail and header on the observed 820 px tablet. Key layout assertions to content width. Declare the required public components per state in `coverage` and target the painted roles by accessible name. A single row action can prove both its button and its enclosing table. On phones the same table can lose its grid role.

`check` looks for the official script, upgraded ancestors, unobstructed targets and overflow. Use locators in the same app frame. Cover the collection with `s-table` or the section owning a non-tabular list, alongside its actions. For slotted text without a role, target the public `s-text` or `s-badge` by text. The check inspects light DOM for substitute links, controls, painted cards and copies of the Admin frame. It cannot certify script contents, catch every custom replica or judge composition. Assert merchant outcomes separately. For metrics compare the relevant items' relative positions and reachability on phones.

Mark each necessary custom fragment with `data-admin-gap` naming the missing capability. For a table that needs shared axes use `data-admin-gap="comparison-table"`. Review reported exceptions against public APIs and measure the custom parts separately. Never annotate a page to excuse local controls.

For edits, check what the merchant can actually click. A `hidden` attribute on a custom element can leave its button exposed. Try returning after the first edit. Discard must restore the previous value. Fail one write at the service boundary, check the draft and available actions, then retry. Reload from the authoritative store and reopen the same record. Check a neighboring record too. A toast or a list backed by the same memory cannot establish persistence.

**Separate app and host evidence.** Outside Admin, record App Bridge calls and exercise the declared buttons as in the example. In an authorized session import `checkHostSaveBar` from [verify.mjs](scripts/verify.mjs) and run it on the parent after each transition.

```js
const host = (state) => page.evaluate(checkHostSaveBar, { frameTitle, state, save: "Save", discard: "Discard" });
await host("clean");
// After an incomplete edit that prevents saving
await host("blocked");
// After completing the draft
await host("ready");
```

Use the visible app iframe's title and localized host action names. Skip states the workflow cannot enter. Verify route and draft values in the app after attempting navigation and after discarding. Use synthetic data for writes. Report the exact app tested. Run `scripts/calibrate-app-home.mjs` as a journey for negative controls, including mixed documents, missing runtime and a synthetic host.

## Standalone tools

Pass `--surface standalone`. For a first kit render replace the journey with `--page ./index.html`. Use `scripts/calibrate.mjs` as a journey to check independent references and injected faults.

```js
// journey.mjs
import assert from "node:assert/strict";

export const coverage = {
  collection: ["index", "record-row"],
  dirty: ["title", "primary"],
};

export default async ({ page, check, width }) => {
  await page.goto(new URL("./index.html", import.meta.url).href);
  const action = (name) => page.getByRole("button", { name, exact: true });
  const record = page.getByRole("link", { name: "Maison Iris" });
  await record.waitFor();
  await check("collection");
  await check("identity", {
    primary: action("Nouveau fournisseur"),
    visible: [record, page.getByText("Lyon", { exact: true })],
  });
  await record.click();
  const note = page.getByLabel("Note", { exact: true });
  const saved = await note.inputValue();
  await note.fill("Vendredi");
  await action("Enregistrer").waitFor();
  await check("dirty", {
    visible: [page.getByRole("heading", { name: /Maison Iris/ }), action("Annuler")],
  });
  await action("Annuler").click();
  assert.equal(await note.inputValue(), saved);
  await page.screenshot({ path: `review-${width}.png` });
};
```

Without targets, `check` samples the first visible instance of each recognized kit pattern in the active modal or page. For one compact title, query and table it also checks a flat page index. This checks alignment, the raised search pill (36 px, 44 px on phones), 12 px gap and absence of an outer frame. A table inside a task card needs its own reference. Supply explicit targets there and for non-kit controls. To opt into the flat contract explicitly, pass `{ index: { query, table } }` with the two painted locators.

Declare the required patterns by state in `coverage`. The CLI checks each state at each width. A passing button on the list cannot cover a missing one in the editor. Without `coverage`, the CLI only requires one measured pattern per width.

Kit discovery runs on the first measurement and on declared states, even with partial targets. Explicit locators take precedence. For a different composition such as a framed subtask, pass `{ includeKit: false }` as the third argument and measure the relevant targets explicitly. Other explicit maps and the standalone `verify` function use discovery only when requested with `includeKit: true` or when targets are omitted.

Automatic checks may scroll and change focus. Check keyboard focus restoration before measuring a field. Adapt the states and locators, including for a host frame. Choose the **painted** part under your control. Read the exported `patterns` in [inspect.mjs](scripts/inspect.mjs) for available targets. Use `visible` on short, unobstructed identifiers and controls in the viewport. It checks content centers, including text behind a fixed bar. Scroll intentionally before inspecting later content. Assert domain outcomes with the project's own test tools.

`check` fails on missing, covered or mismatched targets and page overflow. At least one measured pattern must pass per width. At 1280 px the CLI reruns matching contracts on the independent Products and Draft examples and lists the patterns checked there. This calibrates the checks. Optical comparison still needs matched content. The CLI flags unconfirmed typography. Use `--strict-font` where ShopifyInter is expected. Registration and first CSS family still leave glyph fallback and rendering differences to inspect.

## Compare a missing pattern or optical detail

The journey also receives `peer` and `compare`. Open a local example with `await peer("products")`, `await peer("terms")` or `await peer("draft", "standalone")`. These use offline fonts. Match language, content, zoom, state and device scale before comparing. For example, on two synthetic fixtures with the same label and icon:

```js
const reference = await peer("products");
const button = (p) => p.getByRole("button", { name: "Add product", exact: true });
const diff = await compare(button(page), button(reference));
assert.equal(diff.changed, 0, JSON.stringify(diff));
```

Size mismatches fail. The result gives changed pixels, maximum channel difference and mean absolute RGB difference. Use exact equality only on controlled fixtures. Inspect small regions separately so a large white area cannot hide a missing stroke. Matching crops exclude surrounding shadows, layout, timing and behavior.

For two renderers of the same view, drive each through the same keyboard and pointer sequence. Assert focus, visible content and saved state independently. Match the data, viewport, loaded glyphs, motion preference and scroll position. Then compare whole pages. The optional paths save the exact frames used. `bounds` gives the inclusive rectangle of differing pixels or `null` for an exact match.

```js
const diff = await compare(page, referencePage, {
  actualPath: "current.png",
  referencePath: "reference.png",
});
assert.equal(diff.changed, 0, JSON.stringify(diff));
```

This checks settled frames. Verify transitions separately. Keep the independent Admin peer check even when both renderers match.

Existing Playwright tests can import `verifyAppHome(page, state, targets)`, `verify(page, state, targets, options)` for custom styles, and `compare(actual, reference)` from [verify.mjs](scripts/verify.mjs). Run the catalogue check first. Other tools can compare computed styles, bounds and captures. For manual alignment see `examples/compare.html` in the catalogue.

## Match the fragment to its job

Use `column` on a painted index heading cell, `record-row` on a 52 px index entry and `row` when it also has selection and a thumbnail. Include a separate `visible` check on the key comparison within the row. Use `compact-title` for the index, `title` for a 26 px heading. Buttons `primary` and `secondary` are text capsules. `badge` covers Active, Draft, Unfulfilled and neutral tones. Use `card` for a raised panel, `field` for single-line editing and `switch` for the painted track. Phone field sizing and narrow card radius follow the local examples or kit. Check other variants separately. Never manufacture a feature to fit the probe.
