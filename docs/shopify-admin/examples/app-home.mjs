/** @attribution Shopify App Home (public component API, independent workflow checks) */
import assert from "node:assert/strict";

const hostClick = (control) => control.evaluate((button) => button.click());

export const coverage = {
  dashboard: ["s-grid", "s-table", "s-button"],
  editor: ["s-text-field", "s-button"],
  failed: ["s-text-field", "s-banner"],
  reloaded: ["s-table", "s-button"],
};

export default async ({ page, check, width }) => {
  await page.goto(new URL("./app-home.html", import.meta.url).href, { timeout: 20000 });
  const action = (name) => page.getByRole("button", { name, exact: true });
  const metric = (name) => page.getByRole("heading", { name, exact: true });
  const first = action("Quel vélo pour la ville ?");
  const second = action("Quel casque pour enfant ?");
  const label = page.getByRole("textbox", { name: "Libellé" });
  const apply = action("Enregistrer");
  const back = action("Retour aux questions");
  await first.waitFor();
  await check("dashboard", {
    "s-grid": [metric("120"), metric("32")],
    "s-table": first,
    "s-button": [first, second],
  });
  const a = await metric("120").boundingBox();
  const b = await metric("32").boundingBox();
  if (width <= 596) assert.ok(b.y > a.y + a.height && a.x === b.x);
  else assert.ok(b.x > a.x + a.width && a.y === b.y);
  const row = page.locator("s-table-row").filter({ has: first });
  assert.match(await row.ariaSnapshot(), /ChatGPT[\s\S]*24 sur 60/u);
  await first.click();
  assert.ok(await apply.isHidden());
  assert.ok(await back.isVisible());
  await label.press("End");
  await label.press("Space");
  assert.ok(await back.isVisible());
  assert.ok(await apply.isHidden());
  await label.fill("Test");
  assert.ok(await back.isHidden());
  await label.fill("Quel vélo pour la ville ?");
  assert.ok(await back.isVisible());
  assert.ok(await apply.isHidden());
  await label.fill("   ");
  assert.ok(await apply.isDisabled());
  await label.fill("Trajets urbains");
  await check("editor", { "s-text-field": label, "s-button": apply });
  const prompt = page.waitForEvent("dialog");
  const reload = page.evaluate(() => location.reload());
  const dialog = await prompt;
  assert.equal(dialog.type(), "beforeunload");
  await dialog.dismiss();
  await reload;
  assert.equal(await label.inputValue(), "Trajets urbains");
  await action("Annuler").click();
  assert.ok(await first.evaluate((el) => el.matches(":focus")));
  await first.press("Enter");
  await label.fill("Déplacements");
  await apply.click();
  const updated = action("Déplacements");
  await updated.click();
  assert.equal(await label.inputValue(), "Déplacements");
  await label.fill("Quel vélo pour la ville ?");
  await label.press("Enter");
  await first.waitFor();
  // Exercise the same editor with only the declared App Bridge buttons available.
  await page.addInitScript(() => {
    window.calls = [];
    window.shopify = {
      saveBar: {
        show: (id) => window.calls.push(["show", id]),
        hide: (id) => window.calls.push(["hide", id]),
      },
    };
    customElements.define(
      "ui-save-bar",
      class extends HTMLElement {
        connectedCallback() {
          this.style.display = "none";
        }
      },
    );
  });
  await page.reload();
  const calls = () => page.evaluate(() => window.calls);
  const hostSave = page.locator('ui-save-bar button[variant="primary"]');
  const hostDiscard = page.locator("ui-save-bar button:not([variant])");
  const show = ["show", "question-actions"];
  const hide = ["hide", "question-actions"];
  await first.click();
  await label.fill("");
  assert.deepEqual(await calls(), [show]);
  assert.ok(await hostSave.isDisabled());
  await hostClick(hostDiscard);
  assert.deepEqual(await calls(), [show, hide]);
  await first.click();
  assert.equal(await label.inputValue(), "Quel vélo pour la ville ?");
  await label.fill("Trajets urbains");
  assert.ok(await apply.isHidden());
  assert.ok(await hostSave.isEnabled());
  await page.evaluate(() => {
    const write = Storage.prototype.setItem;
    Storage.prototype.setItem = function (key, value) {
      if (key !== "demo:question:city") return write.call(this, key, value);
      Storage.prototype.setItem = write;
      throw new DOMException("Full", "QuotaExceededError");
    };
  });
  await hostClick(hostSave);
  await check("failed", { "s-text-field": label, "s-banner": metric("Enregistrement impossible") });
  assert.ok(await back.isHidden());
  assert.equal(await label.inputValue(), "Trajets urbains");
  assert.deepEqual(await calls(), [show, hide, show]);
  await hostClick(hostSave);
  await hostClick(hostDiscard);
  assert.deepEqual(await calls(), [show, hide, show, hide]);
  const renamed = action("Trajets urbains");
  await renamed.waitFor();
  await page.reload();
  await check("reloaded", { "s-table": renamed, "s-button": [renamed, second] });
  await renamed.click();
  assert.equal(await label.inputValue(), "Trajets urbains");
  assert.deepEqual(await calls(), []);
};
