# Full Shopify reviews

Use the installed skill directory or the Harness repository root. Keep the working files outside the app. A user-supplied checklist defines its own scope and IDs. For that case, account for each supplied item directly.

## Plan

Use a JSON profile. For example, an embedded app with a server and unknown categories might start with

```json
{ "programs": ["bfs"], "surfaces": ["app-home", "server"] }
```

- Choose `app-store` for submission. `bfs` includes App Store prerequisites. For a private app, establish which standards the user wants assessed as benchmarks.
- Omit `surfaces` until known. The list narrows supporting guidance only. Include every shipped surface, including listing when applicable.
- Omit `categories` until triaged. Select per program, for example `{"app-store":["online-store"],"bfs":["discount"]}`. An empty list keeps only general requirements for that program. Record the basis for narrowing scope.

```sh
node scripts/check-shopify-sources.mjs
node scripts/shopify-plan.mjs profile.json
```

The first command compares public Markdown with reviewed hashes. Inspect affected sections when a source changes, including added or removed IDs. Account for new items separately until the reviewed policy catches up. Keep inaccessible sources and their affected items open. Never refresh hashes to clear drift. If tooling is missing, work directly from the official sections and disclose coverage limits.

The second command gives the inventory and the kind of evidence each item needs. Read relevant sections for the actual criteria. Group work by protocol and merchant journey. Keep revision, environment and evidence references together. Redact secrets and personal data.

## Reconcile

Record one final outcome per scoped ID in a JSON array. Share a record only where the observation supports every ID. For example, a partial review might include

```json
[
  {
    "ids": ["app-store/3.1.2"],
    "status": "fixed",
    "kind": "runtime",
    "before": "Existing installations lost access after expiry.",
    "change": "Renew offline access before the next request.",
    "evidence": "Integration run 42 renewed access on both new and migrated installations."
  },
  { "ids": ["app-store/4.5.3"], "status": "open", "reason": "Submitted demo video unavailable." }
]
```

`verified`, `failed` and `fixed` require the planned `kind` and observed `evidence`. Only `fixed` also requires `before` and `change`. Use `open` with a reason for missing proof, including unverified fixes. Reserve `excluded` for demonstrated inapplicability and state why.

```sh
node scripts/shopify-plan.mjs profile.json evidence.json
```

| Exit | Meaning                                                                                        |
| ---- | ---------------------------------------------------------------------------------------------- |
| 1    | Invalid input or pending IDs. Resolve omissions before calling the review complete.            |
| 2    | Every ID accounted for, with failed or open numbered requirements.                             |
| 0    | All numbered requirements recorded as verified, fixed or excluded. Review guidance separately. |

This checks record structure and coverage. Evaluate proof quality, exclusions and source drift independently. Provide the full record on request and use the user's preferred report format.

## UI extension bundles

Run `checkout-bundle-size` on each Shopify CLI build. Compare the compressed artifact with the [applicable Shopify limit](https://shopify.dev/docs/apps/build/app-extensions/optimize-bundle-size). Distinguish full-page customer account extensions from other targets. Source length and raw output size cannot establish a pass.

For repairs keep the extension entry point in plain TypeScript with Shopify's runtime. Use named, tree-shakeable imports from side-effect-free modules. Keep Effect and analytics SDKs out of the bundle. Use a small fetch for authorized telemetry. Rebuild and remeasure.
