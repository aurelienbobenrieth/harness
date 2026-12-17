---
name: shopify-ui
description: Build merchant workflows from business intent in embedded Shopify Admin apps or standalone Admin-style tools. Use by default for screens, navigation, lists, forms, pickers, settings, dashboards and design changes in any framework, even without a visual brief. Excludes storefronts and app submission audits.
---

# Shopify UI

Infer the merchant's task, scope and consequence. When a missing rule changes what someone sees, saves or sends, use align to ask about one concrete case. Reuse settled answers. Own the visual decisions.

## Choose the surface first

**A Shopify app means embedded App Home by default, including prototypes.** Start with `examples/app-home.html` in the catalogue. Use the target Polaris runtime and public `s-*` components in any framework. Leave navigation and save bars to App Bridge. Without a host, simulate service calls and verify the actual components. Without the runtime, retain that implementation and report rendering unverified.

For an explicitly standalone tool outside Admin, pass `--surface standalone` to both commands. Own navigation and use the [scoped kit](assets/README.md).

## Choose a sibling

For a local edit, reuse the working peer and verify the affected state. For a new composition, run `node scripts/catalogue.mjs index draft settings` in this skill directory with the relevant families. Omit families for the intent index. Pass the target via `--polaris` and incoming references via `--candidate <folder>`.

Compare the nearest Admin peers at matching content width. A collection can own the page, sit inside a record or explain a metric. At phone width Analytics stacked its metrics and Products kept a scrolling strip. Preserve the relevant comparison. Use the offline replicas for hierarchy, density and behavior only.

Compose public components first. For charts check Analytics UI and data access. If an interaction is still missing, isolate the smallest replaceable fragment with `data-admin-gap`. Keep domain state outside it. Avoid private markup.

## Build and close the loop

When porting, keep the data, labels and components. Replay the same interactions in both renderers and compare full viewports. Investigate text segmentation, focus and layout before adding framework-specific CSS.

Before delivery, [verify the running workflow](verification.md). Declare `coverage` by state, including the first useful row, editor and affected controls. Check scope and focus through filtering and re-entry. For writes, try leaving after the first edit, discard, force failure, retry and confirm the saved value after a fresh read. Verify App Bridge separately in the host when available.

Compare custom embedded fragments against current shopify-pattern sheets when installed. Inspect desktop, narrow app frame and phone screenshots against the peer. Compare typography, glyphs, spacing, hover, keyboard focus and motion. Fix discrepancies and rerun. Report gaps and unverified host, font or browser behavior.

Reject incomplete or changed updates. Keep the verified copy. On stale, conflicting or missing evidence, recheck just that decision against current official docs or an authorized read-only peer. If unavailable, keep supported behavior and mark uncertainty. Never promote preview features or rewrite fingerprints to silence errors. If local verification fails, recover a reviewed revision or use public evidence.
