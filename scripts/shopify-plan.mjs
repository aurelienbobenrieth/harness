import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { createShopifyReviewPlan, summarizeShopifyReview } from "./shopify-policy.mjs";

assert.ok([3, 4].includes(process.argv.length), "Usage: node scripts/shopify-plan.mjs <profile.json> [evidence.json]");
const policy = JSON.parse(await readFile(new URL("../policy/shopify-requirements.json", import.meta.url), "utf8"));
const profile = JSON.parse(await readFile(process.argv[2], "utf8"));
const plan = createShopifyReviewPlan(policy, profile);
if (process.argv.length === 3) {
  console.log(JSON.stringify(plan, null, 2));
} else {
  const rows = JSON.parse(await readFile(process.argv[3], "utf8"));
  const summary = summarizeShopifyReview(plan, rows);
  console.log(JSON.stringify(summary, null, 2));
  if (summary.requirements.pending.length || summary.guidance.pending.length) process.exitCode = 1;
  else if (summary.requirements.failed.length || summary.requirements.open.length) process.exitCode = 2;
}
