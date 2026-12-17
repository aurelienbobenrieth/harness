---
name: install-harness
description: Install Harness from its GitHub URL or by name in a new or existing project. Use for full adoption, selected packages or skills only. Skip reviews and explanations.
---

# Install Harness

Work in the target project. Use one revision of `github.com/aurelienbobenrieth/harness` as the catalog. Honor a requested ref and any narrower scope. The private monorepo root is never a dependency.

## Decide what fits

Inspect source, direct dependencies, host configs and CI per workspace. Follow the evidence and the user's stated plans. If a new project's target is unclear, ask what they're building first and which technologies they've chosen. Defer undecided tooling.

Select each package only where it fills a real gap. A Shopify theme or storefront alone warrants no Shopify app tooling. A static site can take skills alone without introducing Node.

## Skills

Copy complete directories from `skills/` into the project-local skill folder once. Default to communication, economy, align, build, code-review, git and retrospect. Leave the installer and background automation out unless requested. For a subset, point links to omitted skills at the same GitHub revision.

For Shopify apps or standalone Admin-style tools, [stage and verify Shopify skills](references/shopify.md) before replacing any working copy.

Merge only installed routes from Harness's `AGENTS.md` into the host instructions. Preserve local edits and avoid duplicate routes or blocks. Copy each installed always-on file verbatim between its markers, `communication/core.md` between `<!-- harness:communication:start -->` and `<!-- harness:communication:end -->`, and `economy/core.md` between the equivalent economy markers. With conformance-core, point `instruction-blocks` at each installed file.

## Packages

- Check [official tooling](references/official-tooling.md) for the applicable stack first. Conformance checks need their actual project inputs.
- Check `policy/release.json`, `policy/compatibility.json` and the selected package's README. Pin exact published versions verified in the target registry against Node, host and peer ranges. Skip unavailable or incompatible packages and continue independently. Local tarballs only for requested previews.
- Agentlint plugins require the scoped `@aurelienbbn/agentlint` peer. Keep them out of the engine's own gate.
- Use the project's package manager and documented exports. Merge configs, preserving rules and ignores. Avoid blanket ignores of agent directories. Trial policies on real source before making them blocking.
- Install the core package hooks with `harness-install-hooks` from the consumer prepare script; an existing commit-msg hook must chain `harness-check-commit "$1"` explicitly (Windows supported).
- For core, drizzle and effect, merge exported `advisoryRules` into consumer rules: new triage rules stay `warn`; `effect/prefer-effect-array-helpers` stays `error`; statement padding runs only after oxfmt.

## Verify

Verify skill discovery and links. Run the project's checks. Fix integration failures and report existing findings without suppressing them. Summarize installed skills, pinned versions, meaningful omissions and any unverified behavior.
