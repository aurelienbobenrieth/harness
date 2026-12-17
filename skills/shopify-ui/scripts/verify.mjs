/** @attribution Shopify Admin (independent rendering checks against the Harness observations) */
import { createRequire } from "node:module";
import { resolve, join } from "node:path";
import { pathToFileURL } from "node:url";
import { parseArgs } from "node:util";
import { reviewed, root, surfaceFor } from "./catalogue.mjs";
import { inspect, patterns } from "./inspect.mjs";

// A fixed save bar can hide the record even when Playwright considers the heading visible.
async function surface(element, container) {
  const doc = element.ownerDocument;
  await doc.fonts.ready;
  const reasons = [];
  const visibility = { opacityProperty: true, visibilityProperty: true };
  const contents = element.shadowRoot && getComputedStyle(element).display === "contents";
  const range = doc.createRange();
  range.selectNodeContents(element);
  // An inline slot can span multiple lines with the bounding-box center in the gap between them.
  const lines = container ? [] : range.getClientRects();
  const rects = Array.from(lines.length ? lines : element.getClientRects()).filter((r) => r.width && r.height);
  if (!rects.length || (!contents && !element.checkVisibility(visibility))) reasons.push("hidden");
  const tree = element.getRootNode();
  for (const r of rects) {
    const center = (start, span, limit) =>
      container ? (Math.max(0, start) + Math.min(limit, start + span)) / 2 : start + span / 2;
    const x = center(r.left, r.width, innerWidth);
    const y = center(r.top, r.height, innerHeight);
    // Chromium can retarget slotted text to the host. The hit stack retains the painted child.
    const hit = tree.elementsFromPoint(x, y)[0];
    if (!hit || !element.contains(hit)) {
      reasons.push(hit ? "covered at content center" : "outside viewport");
      break;
    }
    if (contents && !element.shadowRoot.elementsFromPoint(x, y)[0]?.checkVisibility(visibility)) {
      reasons.push("hidden");
      break;
    }
  }
  const family = getComputedStyle(element).fontFamily.split(",")[0].replace(/['"]/gu, "").trim();
  const registered = Array.from(doc.fonts).some(
    (face) => face.family.replace(/['"]/gu, "") === "ShopifyInter" && face.status === "loaded",
  );
  return { reasons, family, registered };
}

// Discovery can use our own public classes. Measurement is independent of every selector here.
const kit = {
  primary: ".adm-btn--primary:enabled:not(.adm-btn--icon, .adm-btn--compact)",
  secondary: ".adm-btn--secondary:enabled:not(.adm-btn--icon, .adm-btn--compact)",
  "compact-title": ".adm-title",
  title: "h1.adm-heading",
  column: ".adm-table th:not([colspan],.adm-cell-check)",
  "record-row": ".adm-table tbody tr:not(:has(.adm-empty,td[colspan]))",
  badge: ".adm-badge:not(.adm-badge--critical)",
  field: ":is(input, select).adm-input:enabled:not([aria-invalid=true],.adm-input-group *)",
  card: ".adm-card",
  switch: ".adm-switch:enabled",
};

/** Sample the first visible example of each supported kit pattern in the active surface. */
export async function discover(page) {
  const modal = page.locator("dialog:modal").last();
  const scope = (await modal.count()) ? modal : page;
  const controls = {};
  await Promise.all(
    Object.entries(kit).map(async ([pattern, selector]) => {
      const locator = scope.locator(selector).filter({ visible: true }).first();
      if (!(await locator.count())) return;
      if (
        pattern === "record-row" &&
        (await locator.locator(".adm-thumb:visible").count()) &&
        (await locator.locator(".adm-check:visible").count())
      )
        controls.row = locator;
      else controls[pattern] = locator;
    }),
  );
  const query = scope.locator(".adm-query:visible");
  const table = scope.locator(".adm-table:visible");
  if (controls["compact-title"] && (await query.count()) === 1 && (await table.count()) === 1)
    controls.index = { query, table };
  return Object.fromEntries(Object.entries(controls).toSorted(([a], [b]) => a.localeCompare(b)));
}

// Measure the combined surface. The search pill and the heading cells have their own rounded edges.
async function flatIndex({ query, table }) {
  const [bar, grid] = await Promise.all(
    [query, table].map((locator) =>
      locator.evaluate(
        (element) => {
          const rect = element.getBoundingClientRect();
          let { x, width } = rect;
          const { y, height } = rect;
          const style = getComputedStyle(element);
          const single =
            element.matches(".adm-query") && element.querySelector(':scope > input[type="search"]:only-child');
          const icon = single && getComputedStyle(element, "::before");
          const search = single && {
            icon:
              !["none", "normal"].includes(icon.content) &&
              icon.display !== "none" &&
              icon.visibility === "visible" &&
              Number(icon.opacity) > 0 &&
              icon.maskImage !== "none" &&
              icon.backgroundColor !== "rgba(0, 0, 0, 0)",
            width: parseFloat(icon.width),
            height: parseFloat(icon.height),
            inset: single.getBoundingClientRect().x - rect.x + parseFloat(getComputedStyle(single).paddingLeft),
          };
          let framed = false;
          for (let node = element; node && node !== document.body; node = node.parentElement) {
            const css = getComputedStyle(node);
            if (css.boxShadow !== "none" || parseFloat(css.borderLeftWidth)) framed = true;
            if (css.overflowX === "auto" || css.overflowX === "scroll") {
              const viewport = node.getBoundingClientRect();
              if (viewport.width < width) {
                x = viewport.x;
                width = viewport.width;
              }
            }
          }
          return {
            x,
            y,
            width,
            height,
            framed,
            search,
            pill: parseFloat(style.borderRadius) >= height / 2,
            shadow: style.boxShadow !== "none",
            phone: matchMedia("(max-width:767px)").matches,
          };
        },
        undefined,
        { timeout: 5000 },
      ),
    ),
  );
  const checks = [];
  function near(name, value, target) {
    checks.push({
      name,
      expected: target + " ±1",
      actual: value,
      pass: Math.abs(value - target) <= 1,
    });
  }
  near("query height", bar.height, bar.phone ? 44 : 36);
  if (bar.search) {
    checks.push({
      name: "search glyph",
      actual: bar.search.icon,
      expected: true,
      pass: bar.search.icon,
    });
    near("search glyph width", bar.search.width, 16);
    near("search glyph height", bar.search.height, 16);
    near("search text inset", bar.search.inset, 36);
  }
  near("gap below query", grid.y - bar.y - bar.height, 12);
  near("leading edge offset", grid.x - bar.x, 0);
  near("trailing edge offset", grid.x + grid.width - bar.x - bar.width, 0);
  checks.push({
    name: "raised query pill",
    expected: true,
    actual: bar.pill && bar.shadow,
    pass: bar.pill && bar.shadow,
  });
  checks.push({
    name: "frame around page-level rows",
    expected: false,
    actual: grid.framed,
    pass: !grid.framed,
  });
  return { pattern: "index", checks };
}

/** Check named, currently visible controls. Use the same function in the app's own Playwright tests. */
export async function verify(page, state, targets, { strictFont = false, includeKit = !targets } = {}) {
  await page.bringToFront();
  const problems = [];
  const fonts = new Set();
  const results = [];
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  if (overflow > 1) problems.push(`page overflows by ${overflow}px`);
  const sample = { ...targets };
  if (includeKit) {
    for (const [pattern, target] of Object.entries(await discover(page)))
      if (!Object.hasOwn(sample, pattern)) sample[pattern] = target;
  }
  if (sample.index) {
    const result = await flatIndex(sample.index);
    results.push(result);
    for (const { name, expected, actual, pass } of result.checks)
      if (!pass) problems.push(`index ${name} expected ${expected}, got ${actual}`);
  }
  // Hover, focus and scroll share a single pointer and viewport.
  /* oxlint-disable no-await-in-loop */
  for (const [pattern, group] of Object.entries(sample)) {
    if (pattern === "index") continue;
    if (pattern !== "visible" && !patterns.includes(pattern)) throw new Error("Unknown pattern: " + pattern);
    const locators = Array.isArray(group) ? group : [group];
    if (!locators.length) throw new Error("No targets for " + pattern);
    for (const locator of locators) {
      if (!Object.hasOwn(targets ?? {}, pattern)) await locator.scrollIntoViewIfNeeded({ timeout: 5000 });
      const area = await locator.evaluate(surface, ["row", "record-row", "card"].includes(pattern), { timeout: 5000 });
      const role = `${pattern} (${locator})`;
      for (const reason of area.reasons) problems.push(`${role} ${reason}`);
      if (pattern === "visible" || area.reasons.length) continue;
      if (pattern !== "switch" && (area.family !== "ShopifyInter" || !area.registered))
        fonts.add(area.family + (area.registered ? "" : " (ShopifyInter unconfirmed)"));
      const result = await inspect(locator, pattern);
      if (!result.checks.length) throw new Error("No measurements for " + role);
      results.push(result);
      for (const { name, actual, expected, pass } of result.checks)
        if (!pass) problems.push(`${role} ${name} expected ${expected}, got ${actual}`);
    }
  }
  /* oxlint-enable no-await-in-loop */
  if (!Object.keys(sample).length) throw new Error("No targets for " + state + ". Provide explicit locators.");
  if (fonts.size && strictFont) problems.push("Check font registration and first family: " + [...fonts].join(", "));
  if (problems.length) throw new Error([state, ...problems].join("\n"));
  return { state, results, unconfirmedFonts: [...fonts] };
}

const publicTag = (name) => typeof name === "string" && /^s-[a-z][a-z0-9-]*$/u.test(name);

/**
 * Run with page.evaluate in a connected Admin tab, after the host settles.
 * Read the parent only. Controls in the app, even with identical names, cannot satisfy this check.
 */
export function checkHostSaveBar({ frameTitle, state, save = "Save", discard = "Discard" }) {
  if (
    window !== window.top ||
    location.origin !== "https://admin.shopify.com" ||
    !/^\/store\/[^/]+\/apps\/[^/]+/u.test(location.pathname)
  )
    throw new Error("Open the embedded app in Shopify Admin to check the host save bar.");
  if (!["clean", "blocked", "ready"].includes(state) || !frameTitle || !save || !discard || save === discard)
    throw new Error("Supply the app frame title, distinct host action names and clean, blocked or ready.");
  const { innerHeight, innerWidth } = window;
  const painted = (node) => {
    if (!node.checkVisibility({ opacityProperty: true, visibilityProperty: true })) return false;
    const box = node.getBoundingClientRect();
    return (
      box.width > 0 &&
      box.height > 0 &&
      box.top < innerHeight &&
      box.bottom > 0 &&
      box.left < innerWidth &&
      box.right > 0
    );
  };
  const frames = Array.from(document.querySelectorAll("iframe")).filter(
    (node) => node.title === frameTitle && painted(node),
  );
  if (frames.length !== 1) throw new Error("Expected one visible app frame.");
  const buttons = Array.from(document.querySelectorAll('button, [role="button"]')).filter(painted);
  function check(name, disabled) {
    const matches = buttons.filter((node) => (node.getAttribute("aria-label") || node.innerText || "").trim() === name);
    if (matches.length !== (state === "clean" ? 0 : 1)) throw new Error("Unexpected host action count for " + name);
    if (!matches.length) return;
    const [button] = matches;
    if (button.matches(':disabled, [aria-disabled="true"]') !== disabled)
      throw new Error("Wrong host action availability for " + name);
    const box = button.getBoundingClientRect();
    if (!disabled && !button.contains(document.elementFromPoint(box.x + box.width / 2, box.y + box.height / 2)))
      throw new Error("Host action covered: " + name);
  }
  check(discard, false);
  check(save, state === "blocked");
  return { state, width: innerWidth, appWidth: frames[0].clientWidth };
}

// Inspect the app document only. The host can itself be an Admin page containing unrelated controls.
function appMarkup(anchor) {
  const doc = anchor.ownerDocument;
  const problems = new Set();
  const gaps = new Set();
  const runtime = Array.from(doc.scripts).find((script) =>
    /^https:\/\/cdn\.shopify\.com\/shopifycloud\/polaris(?:-[\d.]+(?:-rc)?)?\.js(?:\?|$)/u.test(script.src),
  );
  if (!runtime) problems.add("Cannot confirm the official Shopify Polaris runtime in the app document.");
  const visibility = { opacityProperty: true, visibilityProperty: true };
  const frame = ".adm-page, .adm-savebar, .adm-bar, aside#rail, #admin-rail";
  const substitutes = ".adm-btn, .adm-card, .adm-input, .adm-switch, .adm-badge, .adm-dialog, .adm-menu";
  const controls =
    'button, select, textarea, input, a[href], summary, [role="link"], [role="button"], [role="switch"], [onclick], [tabindex]:not([tabindex="-1"])';
  const tables = 'table, [role="grid"], [role="table"], .adm-table';
  for (const el of doc.querySelectorAll("[data-admin-gap]")) {
    const reason = el.dataset.adminGap.trim();
    if (!reason || el.matches("html, body, main, s-page") || el.querySelector("s-page"))
      problems.add("Scope data-admin-gap to a specific custom fragment and name its missing capability.");
    else if (el.checkVisibility(visibility)) gaps.add(reason);
  }
  for (const el of doc.body.querySelectorAll("*")) {
    if (
      (el.localName.startsWith("s-") && el.matches(":defined")) ||
      el.closest("ui-save-bar, ui-title-bar, ui-nav-menu") ||
      !el.checkVisibility(visibility)
    )
      continue;
    if (el.matches(frame)) problems.add("Leave the Admin frame and save bar to App Bridge.");
    else if (el.matches(substitutes)) problems.add("Use the public Polaris control for " + el.className);
    else if (el.matches(tables)) {
      if (!el.closest('[data-admin-gap="comparison-table"]'))
        problems.add("Use s-table or isolate a comparison-table gap.");
    } else if (!el.closest("[data-admin-gap]")) {
      if (el.matches(controls))
        problems.add("Use a public control or isolate a missing capability for " + el.localName);
      if (!(el instanceof HTMLElement)) continue;
      const css = getComputedStyle(el);
      const rounded = css.borderRadius !== "0px" && css.backgroundColor !== "rgba(0, 0, 0, 0)";
      const bordered = [css.borderTopWidth, css.borderRightWidth, css.borderBottomWidth, css.borderLeftWidth].some(
        (value) => parseFloat(value) > 0,
      );
      if (css.boxShadow !== "none" || rounded || bordered)
        problems.add(
          "Use s-section, s-box, s-badge or s-divider for the painted " +
            el.localName +
            " or isolate a missing capability.",
        );
    }
  }
  const overflow = doc.documentElement.scrollWidth - doc.defaultView.innerWidth;
  if (overflow > 1) problems.add("App overflows by " + overflow + "px");
  return { gaps: [...gaps], problems: [...problems], runtime: runtime?.src };
}

// Public hosts can be display:contents. Follow the painted target through slots and shadow boundaries.
function belongsTo(element, { tag, doc }) {
  if (element.ownerDocument !== doc) return false;
  if (!tag) return true;
  const type = element.ownerDocument.defaultView.customElements.get(tag);
  if (!type) return false;
  for (let node = element; node; node = node.assignedSlot ?? node.parentElement ?? node.getRootNode().host) {
    if (node.localName === tag && node instanceof type && node.shadowRoot) return true;
  }
  return false;
}

/** Check upgraded App Home controls through their painted roles, without prescribing Shopify's styles. */
export async function verifyAppHome(page, state, targets = {}) {
  const { visible = [], ...components } = targets;
  const entries = Object.entries(components);
  if (!entries.length) throw new Error(state + ": provide painted locators keyed by public s-* components.");
  const anchors = [];
  for (const [pattern, group] of entries) {
    if (!publicTag(pattern)) throw new Error("Expected an App Home component, got " + pattern);
    const locators = Array.isArray(group) ? group : [group];
    if (!locators.length) throw new Error("No targets for " + pattern);
    for (const locator of locators) anchors.push({ pattern, locator });
  }
  const { problems, gaps, runtime } = await anchors[0].locator.evaluate(appMarkup);
  if (problems.length) throw new Error([state, ...problems].join("\n"));
  for (const locator of [visible].flat()) anchors.push({ locator });
  const doc = await anchors[0].locator.evaluateHandle((node) => node.ownerDocument);
  try {
    await Promise.all(
      anchors.map(async ({ pattern, locator }) => {
        if (!(await locator.evaluate(belongsTo, { tag: pattern, doc }))) {
          if (!pattern) throw new Error(state + ": target in different document.");
          throw new Error(`${state}: ${locator} is not inside an upgraded ${pattern}. Check the Polaris runtime.`);
        }
      }),
    );
  } finally {
    await doc.dispose();
  }
  const painted = new Set(anchors.map(({ locator }) => locator));
  await verify(page, state, { visible: [...painted] });
  return {
    state,
    gaps,
    runtime,
    results: entries.map(([pattern]) => ({ pattern })),
    unconfirmedFonts: [],
  };
}

function browserFor(file) {
  const require = createRequire(file);
  for (const id of ["playwright", "@playwright/test", "playwright-core"]) {
    try {
      const resolved = require.resolve(id, { paths: [resolve(file, ".."), process.cwd()] });
      return require(resolved).chromium;
    } catch (error) {
      if (error.code === "MODULE_NOT_FOUND") continue;
      throw error;
    }
  }
  throw new Error("Run from a journey in a project with Playwright, or use the manual comparison in verification.md.");
}

const screens = [
  { width: 1280, height: 800 },
  { width: 820, height: 1180 },
  { width: 390, height: 844 },
];

async function capture(target, path) {
  const page = typeof target.page === "function" ? target.page() : target;
  await page.bringToFront();
  await page.evaluate(() => document.fonts.ready.then(() => undefined));
  return target.screenshot({
    path,
    animations: "disabled",
    caret: "hide",
    scale: "css",
    timeout: 5000,
  });
}

/** Compare two viewports or two fragments in the same settled state. */
export async function compare(actual, reference, { actualPath, referencePath } = {}) {
  if (typeof actual.page !== typeof reference.page) throw new Error("Compare two pages or two locators.");
  const a = await capture(actual, actualPath);
  const b = await capture(reference, referencePath);
  const context = (typeof actual.page === "function" ? actual.page() : actual).context();
  const blank = await (context.browser() ?? context).newPage();
  try {
    return await blank.evaluate(
      async (images) => {
        const pixels = await Promise.all(
          images.map(async (src) => {
            const image = new Image();
            image.src = "data:image/png;base64," + src;
            await image.decode();
            const { width, height } = image;
            const ctx = new OffscreenCanvas(width, height).getContext("2d");
            ctx.drawImage(image, 0, 0);
            return { width, height, data: ctx.getImageData(0, 0, width, height).data };
          }),
        );
        const [x, y] = pixels;
        const [actualSize, expectedSize] = pixels.map((image) => image.width + "×" + image.height);
        if (actualSize !== expectedSize)
          throw new Error("Crop dimensions differ: " + actualSize + " vs " + expectedSize);
        let sum = 0,
          max = 0,
          changed = 0;
        let left = x.width,
          top = x.height,
          right = -1,
          bottom = -1;
        for (let i = 0; i < x.data.length; i += 4) {
          let delta = 0;
          for (let j = i; j < i + 3; j++) {
            const d = Math.abs(x.data[j] - y.data[j]);
            sum += d;
            delta = Math.max(delta, d);
          }
          max = Math.max(max, delta);
          if (delta) {
            changed++;
            const column = (i / 4) % x.width,
              row = Math.floor(i / 4 / x.width);
            left = Math.min(left, column);
            top = Math.min(top, row);
            right = Math.max(right, column);
            bottom = Math.max(bottom, row);
          }
        }
        return {
          size: actualSize,
          changed,
          bounds: changed ? { left, top, right, bottom } : null,
          max,
          mean: sum / (x.width * x.height * 3),
        };
      },
      [a.toString("base64"), b.toString("base64")],
    );
  } finally {
    await blank.close();
  }
}

// Run the same contracts on the independent examples, with no kit CSS or app state.
async function crossCheck(peer, measured) {
  const anchors = {
    products: {
      index: (p) => ({ query: p.locator("#bar"), table: p.getByRole("table") }),
      primary: (p) => p.getByRole("button", { name: "Add product", exact: true }),
      secondary: (p) => p.getByRole("button", { name: "Export", exact: true }),
      "compact-title": (p) => p.locator("h1"),
      badge: (p) => p.locator("small").first(),
      row: (p) => p.locator("[data-probe=row]").first(),
      "record-row": (p) => p.locator("[data-probe=row]").first(),
    },
    draft: {
      title: (p) => p.locator("h1"),
      field: (p) => p.locator("input:visible").first(),
      card: (p) => p.locator(".card.payment").first(),
    },
  };
  // Each hovered reference must be the front tab.
  /* oxlint-disable no-await-in-loop */
  for (const [name, selectors] of Object.entries(anchors)) {
    const active = Object.entries(selectors).filter(([pattern]) => measured.has(pattern));
    if (!active.length) continue;
    const reference = await peer(name);
    const targets = Object.fromEntries(active.map(([pattern, locate]) => [pattern, locate(reference)]));
    await verify(reference, "Reference " + name, targets);
    console.log("Reference", name, Object.keys(targets).join(", "));
    await reference.close();
  }
  /* oxlint-enable no-await-in-loop */
}

/** A match on a different screen cannot cover a missing control on this one. */
export function verifyCoverage(coverage, observations, mode = "standalone") {
  if (!coverage || typeof coverage !== "object" || Array.isArray(coverage) || !Object.keys(coverage).length)
    throw new Error("Declare at least one journey state.");
  const missing = [];
  for (const [state, expected] of Object.entries(coverage)) {
    if (!state.trim() || !Array.isArray(expected) || !expected.length)
      throw new Error("Declare measured patterns for state " + state);
    for (const pattern of expected) {
      if (mode === "embedded" ? !publicTag(pattern) : pattern !== "index" && !patterns.includes(pattern))
        throw new Error("Unknown " + mode + " pattern: " + pattern);
      if (!observations.get(state)?.has(pattern)) missing.push(state + " / " + pattern);
    }
  }
  if (missing.length) throw new Error("Unmeasured journey targets: " + missing.join(", "));
}

async function main() {
  const { values, positionals } = parseArgs({
    allowPositionals: true,
    options: {
      channel: { type: "string" },
      "strict-font": { type: "boolean" },
      page: { type: "boolean" },
      surface: { type: "string" },
    },
  });
  if (positionals.length !== 1)
    throw new Error(
      "Usage: node scripts/verify.mjs <journey.mjs | --surface standalone --page index.html> [--channel chrome] [--strict-font]",
    );
  reviewed();
  const mode = surfaceFor(values.surface);
  const embedded = mode === "embedded";
  if (embedded && (values.page || values["strict-font"]))
    throw new Error("App Home requires a journey. --page and --strict-font are for --surface standalone.");
  const file = resolve(positionals[0]);
  const spec = values.page ? undefined : await import(pathToFileURL(file).href);
  if (embedded && !spec.coverage) throw new Error("Declare App Home coverage by state in the journey.");
  const journey = values.page
    ? async ({ page, check }) => {
        await page.goto(pathToFileURL(file).href);
        await page.locator(Object.values(kit).join(",")).filter({ visible: true }).first().waitFor();
        await check("initial render");
      }
    : spec.default;
  const browser = await browserFor(file).launch({ channel: values.channel });
  const fonts = new Set();
  if (embedded) console.log("App Home · host integration unverified. Check App Bridge separately.");
  try {
    // A journey can write to a shared fixture. Never replay it concurrently.
    /* oxlint-disable no-await-in-loop */
    // At 820 px the expanded Admin rail left 596 px for the embedded document.
    const viewports = embedded ? [...screens, { width: 596, height: 1122 }] : screens;
    for (const viewport of viewports) {
      const { width } = viewport;
      const context = await browser.newContext({
        viewport,
        reducedMotion: width === 390 ? "reduce" : "no-preference",
      });
      const page = await context.newPage();
      page.setDefaultTimeout(5000);
      const failures = [];
      const measured = new Set();
      const observations = new Map();
      const runtimes = new Set();
      page.on("pageerror", (error) => failures.push(error.message));
      async function peer(example, referenceMode = "embedded") {
        if (!["products", "draft", "terms"].includes(example) || !["embedded", "standalone"].includes(referenceMode))
          throw new Error("Choose products, draft or terms and embedded or standalone.");
        const url = pathToFileURL(join(root, "examples", example + ".html"));
        url.search = referenceMode === "embedded" ? "font=local&embedded" : "font=local";
        const reference = await context.newPage();
        reference.setDefaultTimeout(5000);
        reference.on("pageerror", (error) => failures.push(example + ": " + error.message));
        await reference.goto(url.href);
        return reference;
      }
      async function check(
        state,
        targets,
        { includeKit = !targets || measured.size === 0 || Object.hasOwn(spec?.coverage ?? {}, state) } = {},
      ) {
        const report = embedded
          ? await verifyAppHome(page, state, targets)
          : await verify(page, state, targets, { strictFont: values["strict-font"], includeKit });
        if (report.gaps?.length) console.warn(width, state, "Review custom gaps:", report.gaps.join(", "));
        if (report.runtime) runtimes.add(report.runtime);
        const seen = observations.get(state) ?? new Set();
        for (const result of report.results) {
          measured.add(result.pattern);
          seen.add(result.pattern);
        }
        observations.set(state, seen);
        for (const font of report.unconfirmedFonts) fonts.add(font);
        return report;
      }
      try {
        await journey({ page, check, width, peer, compare });
        if (spec?.coverage !== undefined) verifyCoverage(spec.coverage, observations, mode);
        if (!measured.size) throw new Error("Include at least one measured pattern in the journey.");
        if (!embedded && width === 1280) await crossCheck(peer, measured);
        if (failures.length) throw new Error(failures.join("\n"));
        console.log(width, ...runtimes, [...measured].join(", "));
      } catch (error) {
        console.error(width, error.message);
        process.exitCode = 1;
      } finally {
        await context.close();
      }
    }
    /* oxlint-enable no-await-in-loop */
    if (fonts.size) console.warn("Type unverified:", [...fonts].join(", "));
  } finally {
    await browser.close();
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href)
  main().catch((error) => {
    console.error(error.message);
    process.exitCode = 1;
  });
