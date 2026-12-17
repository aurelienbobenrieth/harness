/** @attribution Shopify Admin (independent kit calibration against the local examples) */
import assert from "node:assert/strict";
import { join } from "node:path";

// Match subpixel origins before rasterizing the same content in two different grids.
const align = (locator) =>
  locator.evaluate((node) => {
    const backing = document.createElement("div");
    Object.assign(backing.style, {
      position: "fixed",
      left: "40px",
      top: "290px",
      width: "100px",
      height: "40px",
      background: "white",
      zIndex: "99",
    });
    node.before(backing);
    Object.assign(node.style, { position: "fixed", left: "50px", top: "300px", zIndex: "100" });
  });

export default async ({ page, check, width, peer, compare }) => {
  await page.setContent(`<!doctype html><style>body{margin:0}</style>
    <main data-admin class="adm-page">
      <header class="adm-bar">
        <h1 class="adm-title">Products</h1>
        <div class="adm-actions"><button class="adm-btn adm-btn--secondary">Export</button>
        <button class="adm-btn adm-btn--primary">Add product</button></div>
      </header>
      <search class="adm-query"><input type="search" aria-label="Find products"></search>
      <table class="adm-table">
        <thead><tr><th></th><th>Product</th><th>Status</th></tr></thead>
        <tbody><tr>
          <td class="adm-cell-check"><input aria-label="Select" type="checkbox" class="adm-check"></td>
          <td><a class="adm-name" href="#"><img class="adm-thumb" alt="" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg'/%3E"><b>Emerald</b></a></td>
          <td><span class="adm-badge adm-badge--success">Active</span></td>
        </tr></tbody>
      </table>
      <h2 class="adm-heading">Details</h2>
      <section class="adm-card">
        <label class="adm-field">Name<input class="adm-input" value="Emerald"></label>
        <input type="checkbox" role="switch" class="adm-switch" aria-label="Visibility">
        <input type="radio" name="choice" class="adm-check" aria-label="Default">
      </section>
    </main>`);
  await page.addStyleTag({ path: join(import.meta.dirname, "../assets/admin.css") });
  const primary = page.getByRole("button", { name: "Add product" });
  const title = page.getByRole("heading", { name: "Details" });
  const control = page.getByRole("switch");
  const initial = await check("kit", { primary });
  assert.ok(initial.results.some(({ pattern }) => pattern === "index"));
  const radio = page.getByRole("radio");
  assert.equal(await radio.evaluate((el) => getComputedStyle(el).backgroundImage), "none");
  await radio.check();
  assert.match(await radio.evaluate((el) => getComputedStyle(el).backgroundImage), /radial-gradient/u);
  await check("editor", { title, visible: page.getByText("Emerald") });
  await control.focus();
  await page.keyboard.press("Space");
  assert.ok(await control.isChecked());
  await check("enabled", { switch: control });

  async function fault(css, targets, message) {
    const sheet = await page.addStyleTag({ content: css });
    try {
      await assert.rejects(check("altered", targets), message, css);
    } finally {
      await sheet.evaluate((node) => node.remove());
    }
  }
  await fault("body{min-width:1600px}", { visible: title }, /page overflows/u);
  const index = { query: page.getByRole("search"), table: page.getByRole("table") };
  await fault(".adm-query::before{mask:none!important}", { index }, /search glyph/u);
  await fault(".adm-query input{padding-left:0!important}", { index }, /search text inset/u);
  await fault("table{box-shadow:0 0 2px black}", { index }, /frame around/u);
  await fault("table{margin-top:28px}", { index }, /gap below query/u);
  await fault('body::after{content:"";position:fixed;inset:0;z-index:10}', { visible: title }, /covered/u);
  await fault("button{background-image:none!important}", { primary }, /reflections/u);
  await fault("tbody tr{height:68px!important}", { "record-row": page.locator("tbody tr") }, /height/u);
  await fault("[data-admin] button.adm-btn{transition:all 123ms ease!important}", { primary }, /transition/u);

  if (width !== 1280) return;
  const alternate = await page.context().newPage();
  await alternate.setViewportSize(page.viewportSize());
  await alternate.setContent("<body style='margin:0'><div style='height:16px;width:16px'></div>");
  const original = await page.context().newPage();
  await original.setViewportSize(page.viewportSize());
  assert.equal((await compare(alternate, original)).changed, 0);
  await alternate.addStyleTag({ content: "div{background:black;transform:translate(24px,8px)}" });
  const moved = await compare(alternate, original);
  assert.equal(moved.changed, 256);
  assert.deepEqual(moved.bounds, { left: 24, top: 8, right: 39, bottom: 23 });
  await assert.rejects(compare(alternate, title), /two pages or two locators/u);
  await Promise.all([alternate.close(), original.close()]);
  const products = await peer("products");
  const sample = page.getByText("Active", { exact: true });
  if (await page.evaluate(() => CSS.supports("corner-shape", "superellipse(1.333)")))
    await fault(".adm-badge{corner-shape:round!important}", { badge: sample }, /corner shape/u);
  const badge = products
    .locator("small")
    .filter({ hasText: /^Active$/u })
    .first();
  await Promise.all([align(sample), align(badge)]);
  const baseline = await compare(sample, badge);
  console.log("Local Active badge", baseline);
  assert.equal(baseline.changed, 0, JSON.stringify(baseline));
  await page.addStyleTag({ content: ".adm-badge{background:red!important}" });
  const altered = await compare(sample, badge);
  assert.ok(altered.mean > baseline.mean + 10);
  await assert.rejects(compare(sample, title), /Crop dimensions differ/u);
};
