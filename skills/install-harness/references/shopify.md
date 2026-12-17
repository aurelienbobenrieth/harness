# Stage Shopify skills

Select by surface. Stage each complete skill in the target skills directory under a temporary name. Take every file from the same Harness revision. Verify before swapping directories. On failure retain the previous working copy. Leave project facts intact.

## Shopify apps

Include `shopify-review`. Copy `policy/shopify-requirements.json` and `scripts/{shopify-plan,shopify-policy,check-shopify-sources}.mjs` into the skill, preserving paths. In that directory run `node scripts/shopify-plan.mjs <profile>` with the absolute path to Harness's `examples/shopify/review-profile.json`.

## Embedded Admin and standalone Admin-style tools

Include `shopify-ui` with its scripts and assets. Copy `docs/shopify-admin/` into the skill's `references/`. Run `node scripts/catalogue.mjs` inside the staged skill. Route merchant workflows here even when the request only states a business goal. Reuse the project's browser tests for rendered checks.

## Embedded apps with merchant-facing UI

Also copy `shopify-pattern` unchanged into `.agents/skills/shopify-pattern` or the host's skills folder for measured comparisons. Keep app facts separate in `.agents/shopify-pattern/`. Once `components.md` exists, configure conformance-shopify-app's `shopifyPattern` with the project and custom components folders. Set `skill` when installed elsewhere.
