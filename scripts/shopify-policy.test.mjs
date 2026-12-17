import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { cpSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { createHash } from "node:crypto";
import { test } from "node:test";
import {
  compareShopifySource,
  createShopifyReviewPlan,
  summarizeShopifyReview,
  validateShopifyPolicy,
} from "./shopify-policy.mjs";

const policy = JSON.parse(readFileSync(new URL("../policy/shopify-requirements.json", import.meta.url), "utf8"));
test("accounts for every numbered requirement in both reviewed source pages", () => {
  assert.equal(validateShopifyPolicy(policy).requirements, 252);
  assert.equal(policy.sources.find((source) => source.id === "app-store").requirementIds.length, 175);
  assert.equal(policy.sources.find((source) => source.id === "bfs").requirementIds.length, 77);
});

for (const [name, mutate] of [
  ["missing disposition", (copy) => copy.requirements.pop()],
  ["duplicate disposition", (copy) => copy.requirements.push(copy.requirements[0])],
  [
    "unknown protocol",
    (copy) => {
      copy.requirements[0].protocol = "not-a-protocol";
    },
  ],
  [
    "unknown tool",
    (copy) => {
      copy.requirements[0].tools = ["missing-rule"];
    },
  ],
  [
    "wrong category",
    (copy) => {
      copy.requirements[0].category = "payment";
    },
  ],
  [
    "unknown source",
    (copy) => {
      copy.requirements[0].source = "unknown";
    },
  ],
  [
    "missing source hash",
    (copy) => {
      copy.sources[0].sha256 = "";
    },
  ],
  [
    "unreviewed source date",
    (copy) => {
      copy.sources[0].reviewedAt = "2026-08-01";
    },
  ],
  [
    "malformed source date",
    (copy) => {
      copy.sources[0].reviewedAt = "2026-9-30";
    },
  ],
  [
    "unofficial source",
    (copy) => {
      copy.sources[0].url = "https://shopify.dev.example.org/docs";
    },
  ],
  ["duplicate source", (copy) => copy.sources.push(copy.sources[0])],
  [
    "duplicate source URL",
    (copy) => {
      copy.sources[3].url = copy.sources[2].url;
    },
  ],
  [
    "empty source inventory",
    (copy) => {
      copy.sources[0].requirementIds = [];
    },
  ],
])
  test(`rejects ${name}`, () => {
    const copy = structuredClone(policy);
    mutate(copy);
    assert.throws(() => validateShopifyPolicy(copy));
  });

test("accepts a source reviewed after the policy review began", () => {
  const copy = structuredClone(policy);
  copy.sources[0].reviewedAt = "2099-01-01";
  assert.doesNotThrow(() => validateShopifyPolicy(copy));
});

test("unknown applicability includes every category and cannot produce a compliance pass", () => {
  const plan = createShopifyReviewPlan(policy, { programs: ["bfs"] });
  assert.equal(plan.requirements.length, 252);
  assert.equal(plan.status, "unreviewed");
  assert.ok(plan.requirements.every((requirement) => requirement.status === "pending"));
  assert.deepEqual(plan.applicability, { bfs: "all-until-triaged", "app-store": "all-until-triaged" });
});

test("BFS adds App Store prerequisites and independently scopes each program", () => {
  const plan = createShopifyReviewPlan(policy, {
    programs: ["bfs"],
    categories: { bfs: ["discount"], "app-store": ["online-store"] },
  });
  assert.ok(plan.requirements.some((requirement) => requirement.id === "bfs/5.5.2"));
  assert.ok(plan.requirements.some((requirement) => requirement.id === "app-store/5.1.1"));
  assert.ok(plan.requirements.some((requirement) => requirement.id === "app-store/1.1.1"));
  assert.ok(!plan.requirements.some((requirement) => requirement.category === "payment"));
  assert.ok(!plan.requirements.some((requirement) => requirement.category === "carrier"));
});

test("explicit no-category profile keeps all general requirements", () => {
  const plan = createShopifyReviewPlan(policy, { programs: ["app-store"], categories: { "app-store": [] } });
  assert.equal(plan.requirements.length, 68);
  assert.ok(plan.requirements.every((requirement) => requirement.category === "general"));
});

for (const profile of [
  { programs: [] },
  { programs: ["typo"] },
  { programs: ["bfs", "bfs"] },
  { programs: ["bfs"], categories: { bfs: ["typo"] } },
  { programs: ["bfs"], categories: { bfs: ["discount", "discount"] } },
  { programs: ["app-store"], categories: { bfs: [] } },
  { programs: ["app-store"], categoriez: {} },
])
  test(`rejects invalid profile ${JSON.stringify(profile)}`, () =>
    assert.throws(() => createShopifyReviewPlan(policy, profile)));

test("source review detects semantic text drift even with unchanged IDs", () => {
  const markdown = "---\n---\n#### 2.1.1 Metric\nA threshold.\n";
  const source = { id: "bfs", sha256: createHash("sha256").update(markdown).digest("hex"), requirementIds: ["2.1.1"] };
  assert.equal(compareShopifySource(source, markdown.replaceAll("\n", "\r\n")).changed, false);
  assert.equal(compareShopifySource({ ...source, requirementIds: ["2.1.2"] }, markdown).changed, true);
  assert.equal(compareShopifySource(source, markdown.replace("threshold", "new threshold")).changed, true);
  assert.deepEqual(compareShopifySource(source, "#### 2.1.2 New metric\n").added, ["2.1.2"]);
  assert.deepEqual(compareShopifySource(source, "#### 2.1.2 New metric\n").removed, ["2.1.1"]);
});

test("rejects newly numbered categories without an explicit applicability mapping", () => {
  const copy = structuredClone(policy);
  copy.sources.find((source) => source.id === "bfs").requirementIds.push("5.15.1");
  copy.requirements.push({ id: "bfs/5.15.1", source: "bfs", protocol: "workflow-behavior", tools: [] });
  assert.throws(() => validateShopifyPolicy(copy), /applicability mapping/u);
});

test("rejects empty or colliding guidance identities", () => {
  for (const id of ["", "app-store/1.1.1"]) {
    const copy = structuredClone(policy);
    copy.guidance[0].id = id;
    assert.throws(() => validateShopifyPolicy(copy), /Guidance IDs|collides/u);
  }
});

test("scopes optional guidance by explicit surface while preserving numbered requirements", () => {
  const profile = { programs: ["bfs"], surfaces: ["server"] };
  const plan = createShopifyReviewPlan(policy, profile);
  assert.equal(plan.requirements.length, 252);
  assert.ok(plan.guidance.some((entry) => entry.id === "iframe-protection"));
  assert.ok(!plan.guidance.some((entry) => entry.id === "component-button"));
  assert.throws(() => createShopifyReviewPlan(policy, { programs: ["bfs"], surfaces: ["typo"] }), /surfaces/u);
  assert.throws(
    () => createShopifyReviewPlan(policy, { programs: ["bfs"], surfaces: ["server", "server"] }),
    /surfaces/u,
  );
});

const review = createShopifyReviewPlan(policy, {
  programs: ["app-store"],
  categories: { "app-store": [] },
  surfaces: ["app-home"],
});
const repair = {
  ids: ["app-store/3.1.2"],
  status: "fixed",
  kind: "runtime",
  before: "Migrated install failed at expiry",
  change: "Renew before calling the API",
  evidence: "First install and migrated install both renewed and completed the next call",
};

test("keeps fixes, outstanding defects, gaps and missing evidence distinct from guidance", () => {
  const { requirements, guidance } = summarizeShopifyReview(review, [
    repair,
    { ids: ["app-store/1.1.1"], status: "failed", kind: "runtime", evidence: "Reinstall loops" },
    { ids: ["app-store/4.5.1"], status: "open", reason: "No Partner Dashboard access" },
    {
      ids: ["component-button"],
      status: "verified",
      kind: "runtime",
      evidence: "Save accessible by keyboard at 200% zoom",
    },
    { ids: ["review-marketing", "review-onboarding"], status: "excluded", reason: "No promotions or onboarding" },
  ]);
  assert.deepEqual(requirements.fixed, ["app-store/3.1.2"]);
  assert.deepEqual(requirements.failed, ["app-store/1.1.1"]);
  assert.deepEqual(requirements.open, ["app-store/4.5.1"]);
  assert.equal(requirements.pending.length, 65);
  assert.deepEqual(guidance.verified, ["component-button"]);
  assert.deepEqual(guidance.excluded, ["review-onboarding", "review-marketing"]);
  assert.ok(guidance.pending.includes("review-app-home-page"));
  assert.deepEqual(summarizeShopifyReview(review, []).requirements.fixed, []);
});

test("rejects missing proof, local substitutes, ambiguous outcomes and scope errors", () => {
  for (const [rows, message] of [
    [[repair, repair], /Duplicate outcome/u],
    [[{ ...repair, ids: ["bfs/1.1.1"] }], /out-of-scope/u],
    [[{ ...repair, ids: ["app-store/4.5.1"] }], /external evidence/u],
    [[{ ...repair, kind: "review" }], /runtime evidence/u],
    [[{ ...repair, evidence: " " }], /observed result/u],
    [[{ ...repair, before: "" }], /original failure/u],
    [[{ ...repair, change: undefined }], /original failure/u],
    [[{ ...repair, status: "approved" }], /Unknown outcome/u],
    [[{ ...repair, ids: [] }], /scoped item/u],
    [[{ ...repair, status: "excluded" }], /exclusion/u],
    [[{ ...repair, status: "open", reason: " " }], /gap/u],
  ])
    assert.throws(() => summarizeShopifyReview(review, rows), message);
});

test("an installed review planner detects even one omission and never turns recorded gaps into passes", (t) => {
  const dir = mkdtempSync(join(tmpdir(), "shopify-review-"));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  const skill = join(dir, "shopify-review");
  for (const file of [
    "policy/shopify-requirements.json",
    "scripts/shopify-plan.mjs",
    "scripts/shopify-policy.mjs",
    "scripts/check-shopify-sources.mjs",
  ])
    cpSync(new URL(`../${file}`, import.meta.url), join(skill, file));
  const run = (...args) =>
    spawnSync(process.execPath, [join(skill, "scripts/shopify-plan.mjs"), "profile.json", ...args], {
      cwd: dir,
      encoding: "utf8",
    });
  writeFileSync(join(dir, "profile.json"), JSON.stringify({ programs: ["bfs"] }));
  const planned = run();
  assert.equal(planned.status, 0, planned.stderr);
  const plan = JSON.parse(planned.stdout);
  assert.equal(plan.status, "unreviewed");
  const ids = [...plan.requirements, ...plan.guidance].map((entry) => entry.id);
  const check = (rows) => {
    writeFileSync(join(dir, "evidence.json"), JSON.stringify(rows));
    return run("evidence.json");
  };
  const gap = { ids, status: "open", reason: "Target installation unavailable" };
  const partial = check([{ ...gap, ids: ids.filter((id) => id !== "app-store/3.1.2") }]);
  assert.equal(partial.status, 1);
  assert.deepEqual(JSON.parse(partial.stdout).requirements.pending, ["app-store/3.1.2"]);
  const full = check([gap]);
  assert.equal(full.status, 2, full.stderr);
  const { requirements } = JSON.parse(full.stdout);
  assert.equal(requirements.open.length, 252);
  assert.deepEqual(requirements.verified, []);
  const verified = plan.requirements.map(({ id, evidence }) => ({
    ids: [id],
    status: "verified",
    kind: evidence.kind,
    evidence: "Test observation",
  }));
  const guidance = { ...gap, ids: plan.guidance.map((entry) => entry.id) };
  assert.equal(check([...verified, guidance]).status, 0);
  assert.equal(check([...verified, { ...guidance, ids: guidance.ids.slice(1) }]).status, 1);
  verified[0].status = "failed";
  assert.equal(check([...verified, guidance]).status, 2);
});
