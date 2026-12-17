import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { cpSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { test } from "node:test";
import { checkSkills } from "./check-skills.mjs";
import { fingerprint, intents, root, surfaceFor } from "../skills/shopify-ui/scripts/catalogue.mjs";
import { inspect } from "../skills/shopify-ui/scripts/inspect.mjs";
import { verifyCoverage } from "../skills/shopify-ui/scripts/verify.mjs";

test("the journey must measure each required pattern in its own state", () => {
  const expected = { list: ["index", "record-row"], edit: ["field"] };
  const seen = new Map([["list", new Set(["index", "record-row", "field"])]]);
  assert.throws(() => verifyCoverage(expected, seen), /edit \/ field/u);
  seen.set("edit", new Set(["title"]));
  assert.throws(() => verifyCoverage(expected, seen), /edit \/ field/u);
  seen.get("edit").add("field");
  verifyCoverage(expected, seen);
  for (const invalid of [{}, { list: [] }, { edit: ["visible"] }, { list: "index" }])
    assert.throws(() => verifyCoverage(invalid, seen));
});

test("App Home requires public controls in their own states, even for prototypes", () => {
  const expected = { summary: ["s-button"], questions: ["s-table", "s-button"] };
  const seen = new Map([
    ["summary", new Set(["s-button", "s-table"])],
    ["questions", new Set(["s-button"])],
  ]);
  assert.equal(surfaceFor(), "embedded");
  assert.throws(() => verifyCoverage(expected, seen, "embedded"), /questions \/ s-table/u);
  seen.get("questions").add("s-table");
  verifyCoverage(expected, seen, "embedded");
  for (const invalid of [undefined, {}, { questions: ["index"] }, { summary: ["visible"] }])
    assert.throws(() => verifyCoverage(invalid, seen, "embedded"));
  assert.throws(() => verifyCoverage(expected, seen, "standalone"));
});

const source = resolve(import.meta.dirname, "../skills/shopify-ui");
const read = (file) => readFileSync(file, "utf8");
const check = (folder, ...args) =>
  spawnSync(process.execPath, [join(folder, "scripts/catalogue.mjs"), ...args], {
    encoding: "utf8",
  });

function install(t) {
  const dir = mkdtempSync(join(tmpdir(), "shopify-ui-"));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  const app = join(dir, "shopify-ui");
  cpSync(source, app, { recursive: true });
  const refs = join(app, "references");
  cpSync(root, refs, { recursive: true });
  return { dir, app, refs };
}

test("the default verifier cannot certify a kit screenshot or a journey without App Home coverage", (t) => {
  const { dir, app, refs } = install(t);
  const journey = join(dir, "journey.mjs");
  writeFileSync(journey, "export default async () => {};");
  for (const [args, message] of [
    [["--page", join(refs, "examples/products.html")], /App Home requires a journey/u],
    [[journey], /Declare App Home coverage by state/u],
  ]) {
    const result = spawnSync(process.execPath, [join(app, "scripts/verify.mjs"), ...args], { encoding: "utf8" });
    assert.equal(result.status, 1);
    assert.match(result.stderr, message);
  }
});

test("all indexed decisions lead to a file and an existing section in the reviewed revision", () => {
  const lock = JSON.parse(read(join(source, "catalogue.json")));
  assert.deepEqual(fingerprint(root), lock.files);
  assert.deepEqual(fingerprint(join(source, "assets")), lock.assets);
  const rows = intents(read(join(root, "README.md")));
  assert.ok(rows.length > 0);
  for (const { href } of rows) {
    const [file, fragment] = href.split("#");
    assert(Object.hasOwn(lock.files, file), file);
    if (fragment) {
      const slugs = Array.from(read(join(root, file)).matchAll(/^#+ (.+)$/gmu), (match) =>
        match[1]
          .toLowerCase()
          .replaceAll(/[^\p{L}\d -]/gu, "")
          .replaceAll(" ", "-"),
      );
      assert(slugs.includes(fragment), href);
    }
  }
  assert.throws(() => intents("| a | b |\n| -- | -- |\n| edit | missing | what? |"), /Incomplete intent/u);
});

test("families narrow the index without changing the observation boundary", () => {
  const result = check(source, "draft", "settings", "--polaris", "2.0");
  assert.equal(result.status, 0, result.stderr);
  assert.match(result.stdout, /drafts\.md/u);
  assert.match(result.stdout, /settings\.md/u);
  assert.doesNotMatch(result.stdout, /products\.md/u);
  assert.match(result.stdout, /preview only/u);
  assert.match(result.stdout, /draft\.html/u);
  assert.match(result.stdout, /examples\/app-home\.html.*draft\.html/su);
  assert.doesNotMatch(result.stdout, /assets\/admin\.css/u);
  const internal = check(source, "--surface", "standalone", "index");
  assert.equal(internal.status, 0, internal.stderr);
  assert.match(internal.stdout, /assets\/admin\.css/u);
  assert.match(internal.stdout, /verify\.mjs .*--surface standalone/u);
  assert.equal(check(source, "--surface", "offline").status, 1);
  assert.match(result.stdout, /scripts\/verify\.mjs/u);
  assert.equal(check(source, "unknown").status, 1);
  const all = check(source, "draft", "settings", "index", "home", "detail", "analytics", "host", "visual");
  assert.equal(all.status, 0, all.stderr);
  for (const { href } of intents(read(join(root, "README.md")))) assert.ok(all.stdout.includes(href + " |"), href);
});

test("a complete installed copy accepts CRLF and rejects both drift and incomplete updates without rewriting either tree", (t) => {
  const { dir, app, refs } = install(t);
  assert.equal(checkSkills(dir)[0].name, "shopify-ui");
  const incoming = join(dir, "incoming");
  cpSync(refs, incoming, { recursive: true });
  const page = join(incoming, "polaris-2-1.md");
  const original = read(page);
  writeFileSync(page, original.replaceAll(/\r?\n/gu, "\r\n"));
  assert.equal(check(app, "--candidate", incoming).status, 0);
  const before = fingerprint(refs);
  writeFileSync(page, original.replace("release candidate", "stable release"));
  const drift = check(app, "--candidate", incoming, "index");
  assert.equal(drift.status, 2);
  assert.match(drift.stderr, /polaris-2-1\.md/u);
  assert.match(drift.stdout, /products\.md/u);
  assert.match(read(page), /stable release/u);
  assert.deepEqual(fingerprint(refs), before);
  writeFileSync(page, original);
  rmSync(join(incoming, "measurements", "orders.md"));
  assert.equal(check(app, "--candidate", incoming).status, 2);
  const current = join(refs, "settings.md");
  writeFileSync(current, read(current) + " ");
  const result = check(app, "settings");
  assert.equal(result.status, 1);
  assert.match(result.stderr, /settings\.md/u);
  assert.equal(result.stdout, "");
  cpSync(join(root, "settings.md"), current);
  rmSync(join(refs, "measurements", "orders.md"));
  const partial = check(app, "index");
  assert.equal(partial.status, 1);
  assert.match(partial.stderr, /measurements\/orders\.md/u);
  assert.equal(partial.stdout, "");
});

test("old dates and a runtime beyond the baseline prompt a targeted check", (t) => {
  const { app } = install(t);
  const file = join(app, "catalogue.json");
  const lock = JSON.parse(read(file));
  lock.evidence.admin = "2020-01-01";
  writeFileSync(file, JSON.stringify(lock));
  const run = check(app, "--polaris", "2.1");
  assert.equal(run.status, 0);
  assert.match(run.stderr, /90 days/u);
  assert.match(run.stderr, /Unverified Polaris/u);
});

test("changed or missing kit blocks guidance and verification before any journey can run", (t) => {
  const { app, dir } = install(t);
  const css = join(app, "assets/admin.css");
  const journey = join(dir, "journey.mjs");
  writeFileSync(journey, 'throw new Error("journey started");');
  writeFileSync(css, "body {color:red}");
  for (const missing of [false, true]) {
    if (missing) rmSync(css);
    const render = spawnSync(process.execPath, [join(app, "scripts/verify.mjs"), journey], {
      encoding: "utf8",
    });
    for (const result of [check(app, "index"), render]) {
      assert.equal(result.status, 1);
      assert.match(result.stderr, /Unverified local files: assets\/admin\.css/u);
      assert.doesNotMatch(result.stderr, /journey started/u);
      assert.equal(result.stdout, "");
    }
  }
});

test("an unknown pattern, absent control or ambiguous locator cannot silently pass", async () => {
  await assert.rejects(inspect(null, "toast"), /Unknown pattern/u);
  await Promise.all([0, 2].map((n) => assert.rejects(inspect({ count: () => n }, "row"), /exactly one/u)));
});
