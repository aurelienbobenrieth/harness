/** @attribution Shopify App Home (independent controls for the public component checks) */
import assert from "node:assert/strict";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { root } from "./catalogue.mjs";
import { checkHostSaveBar } from "./verify.mjs";

export const coverage = { dashboard: ["s-table", "s-button"] };

export default async ({ page, check }) => {
  const url = pathToFileURL(join(root, "examples/app-home.html")).href;
  await page.goto(url, { timeout: 20000 });
  const action = page.getByRole("button", { name: /Quel vélo/u });
  const button = { "s-button": action };
  await action.waitFor();
  await check("dashboard", { "s-table": action, ...button });
  await assert.rejects(page.evaluate(checkHostSaveBar, { frameTitle: "Demo", state: "clean" }), /Shopify Admin/u);
  await assert.rejects(check("wrong owner", { "s-text-field": action }), /upgraded s-text-field/u);
  const inject = (html) => page.evaluate((markup) => document.body.insertAdjacentHTML("beforeend", markup), html);
  const remove = () => page.evaluate(() => document.body.lastElementChild.remove());
  async function reject(html, error) {
    await inject(html);
    await assert.rejects(check("decoy", button), error);
    await remove();
  }
  await reject('<div style="position:fixed;inset:0;z-index:100"></div>', /covered/u);
  await reject('<div class="adm-savebar" data-admin-gap="chart">Save</div>', /App Bridge/u);
  await reject('<table class="adm-table"><tr><td>Clone</td></tr></table>', /s-table/u);
  await reject('<table data-admin-gap="chart"><tr><td>Clone</td></tr></table>', /s-table/u);
  await reject("<button>Clone</button>", /public control/u);
  await reject('<a href="#record">Record</a>', /public control/u);
  await reject('<div role="link" tabindex="0">Edit</div>', /public control/u);
  await reject('<div onclick="void 0">Edit</div>', /public control/u);
  await reject('<div style="background:white;box-shadow:0 1px 2px black">Card</div>', /s-section/u);
  await reject('<span style="background:green;border-radius:8px">Active</span>', /s-badge/u);
  await reject('<div style="border-bottom:1px solid grey">Row</div>', /s-divider/u);
  await inject('<div style="width:160px"><s-text id="wrapped">Long enough to split across lines</s-text></div>');
  const wrapped = page.locator("#wrapped");
  await check("wrapped", { "s-text": wrapped });
  await wrapped.evaluate((el) => (el.parentElement.style.opacity = "0"));
  await assert.rejects(check("invisible", { "s-text": wrapped }), /hidden/u);
  await remove();
  await inject('<iframe title="other" style="border:0" src="app-home.html"></iframe>');
  const foreign = page.frameLocator('iframe[title="other"]').getByRole("button", { name: /Quel vélo/u });
  await foreign.waitFor();
  await check("one document", button);
  await assert.rejects(
    check("mixed documents", { "s-button": [action, foreign] }),
    /different document|context|different frame|upgraded/iu,
  );
  await assert.rejects(
    check("foreign text", { ...button, visible: foreign }),
    /different document|context|different frame/iu,
  );
  await remove();
  await inject('<div data-admin-gap="comparison-table"><table><tr><td>Totals</td></tr></table></div>');
  assert.deepEqual((await check("exception", button)).gaps, ["comparison-table"]);
  await remove();
  await inject('<span id="plain">Plain text</span>');
  await assert.rejects(check("script only", { "s-button": page.locator("#plain") }), /upgraded s-button/u);
  await remove();
  await page.route("https://cdn.shopify.com/shopifycloud/polaris-*.js", (route) => route.abort());
  await page.reload();
  await assert.rejects(check("offline", { "s-button": page.locator("s-button").first() }), /upgraded s-button/u);
  await syntheticHost(page);
};

// Intercept the whole document in this isolated context. No store session or real navigation.
async function syntheticHost(page) {
  const url = "https://admin.shopify.com/store/harness-fixture/apps/example";
  await page.route(url, (route) =>
    route.fulfill({
      contentType: "text/html",
      body: `<div hidden><button>Discard</button><button aria-label="Save" aria-disabled="true">✓</button></div>
             <iframe title="Example" srcdoc="<button>Save</button>"></iframe>`,
    }),
  );
  await page.goto(url);
  const bar = (state, frameTitle = "Example") => page.evaluate(checkHostSaveBar, { state, frameTitle });
  await bar("clean");
  await assert.rejects(bar("clean", "Unknown"), /app frame/u);
  await page.locator("div").evaluate((node) => node.removeAttribute("hidden"));
  await bar("blocked");
  await assert.rejects(bar("clean"), /count/u);
  await assert.rejects(bar("ready"), /availability/u);
  const save = page.getByRole("button", { name: "Save" });
  await save.evaluate((node) => node.removeAttribute("aria-disabled"));
  await bar("ready");
  await assert.rejects(bar("blocked"), /availability/u);
  await page.addStyleTag({ content: "body::after { content: ''; position: fixed; inset: 0; }" });
  await assert.rejects(bar("ready"), /covered/u);
}
