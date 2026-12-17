---
name: shopify-review
description: Audit Shopify app readiness or fix review findings and recheck them. Use for App Store submission, Built for Shopify, or a scoped audit of app UX, Polaris, content, accessibility or integrations. For routine merchant UI changes use shopify-ui.
---

# Shopify review

**Audit by default.** Inspect, exercise and report. Leave code, configuration and merchant data untouched. A request for recommendations stays read-only.

**When asked to fix**, establish the baseline first. Correct confirmed defects within the requested scope, then repeat the audit against the final revision. No separate approval for each local fix. Respect project restrictions. Changes to live stores, billing, permissions, deployment or submission need specific authorization.

## Establish scope

Infer distribution, deployment, versions, surfaces and categories from the project. For a narrow question, trace just that path. For a full readiness review, [account for every applicable item](references/coverage.md). Keep uncertain applicability open.

Check the relevant official [App Store](https://shopify.dev/docs/apps/launch/shopify-app-store/app-store-requirements), [Built for Shopify](https://shopify.dev/docs/apps/launch/built-for-shopify/requirements), [App Home](https://shopify.dev/docs/api/app-home/latest/web-components) or [design](https://shopify.dev/docs/apps/design) section. Honor a requested snapshot and label its limits. Separate obligations, recommendations and observed Admin patterns. Resolve conflicts by applicability and version. Keep unresolved conflicts visible.

## Gather evidence

- Use Shopify's `shopify-app-store-review` and Dev MCP when installed, with telemetry off (`DO_NOT_TRACK=1`). Reuse checks matching the target revision. Follow each tool's coverage limits.
- Inspect manifests, extension targets, permissions and built output with conformance checks. Check each extension bundle on its actual build. Scope lint and accessibility rules to the surface.
- For App Home use [shopify-ui](../shopify-ui/SKILL.md) to exercise keyboard, mobile, recovery and navigation. Check the Polaris migration deadline and distinguish simulated from hosted behavior.
- Use agentlint findings as leads. Review rendered labels, consequences, recovery and translations in context using [voice](https://shopify.dev/docs/apps/design/content/voice-and-tone) and [mechanics](https://shopify.dev/docs/apps/design/content/grammar-and-mechanics). Preserve names, user input and consent. Avoid mechanical copy fixes.
- Exercise integrations through app code. Check authentication, tenant isolation, entitlement changes and failure paths. For each webhook handler prove invalid signatures are rejected before processing and valid deliveries succeed using isolated fixtures. Match performance evidence to app, population, statistic and window.

## Resolve and report

For repairs, [reproduce and fix the cause](../build/SKILL.md), protect against regression and check adjacent flows. Keep expectations fixed. Mark fixed only after observing the corrected outcome. Continue independent work around blockers.

Use the requested format. Lead with readiness for the reviewed scope, blockers and impact. Tie findings to a section or ID, location, observed behavior and next action. Show changes with before/after evidence, then remaining uncertainty and the exact missing proof. Keep dashboard, submission and live-store checks open without direct evidence. Never infer Shopify approval.
