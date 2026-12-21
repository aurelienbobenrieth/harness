# Steering skills

**Skills carry the judgment no check can make; anything deterministic belongs to lint, conformance, or tests.** A skill never restates a rule; it points at it. A SKILL.md body stays under 450 words: detail only some tasks need lives in `references/`, read on demand.

## How a skill gets used at the right moment

```text
session start ─▶ AGENTS.md: communication + economy rules + task → skill map ─▶ agent loads the matching skill before acting
                                                                   └▶ fallback: host matches the skill's description
```

| Layer                                       | What it does                                                                                                                                                                            |
| ------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Bootstrap** (`AGENTS.md`, or `CLAUDE.md`) | carries `communication/core.md` and `economy/core.md` between markers, plus a task → skill map. `install-harness` writes both into consumer repos; `instruction-blocks` fails on drift. |
| **Description**                             | `<what it does>. Use when <triggers>. Not for <neighbor> (see <skill>).` The host auto-selects on it.                                                                                   |
| **Manual**                                  | every skill is also a command: `/git` in Claude Code, `$git` in Codex. No skill is manual-only.                                                                                         |

Discovery never authorizes an action: commits, pushes, and publishing still need the task's authorization.

## The set

| Skill                                                 | Use for                                            |
| ----------------------------------------------------- | -------------------------------------------------- |
| [communication](../skills/communication/SKILL.md)     | README, ADR/PDR, PR text, reference doc            |
| [economy](../skills/economy/SKILL.md)                 | delegation, parallel or long-running work          |
| [align](../skills/align/SKILL.md)                     | open requirements, domain terms, fact ownership    |
| [totb](../skills/totb/SKILL.md) _Experimental_        | original ideas, naming, creative alternatives      |
| [build](../skills/build/SKILL.md)                     | feature, fix, refactor, test design or suite audit |
| [git](../skills/git/SKILL.md)                         | commit, history, push or PR                        |
| [code-review](../skills/code-review/SKILL.md)         | review a change                                    |
| [retrospect](../skills/retrospect/SKILL.md)           | requested retro, recurring rework or T3 triage     |
| [install-harness](../skills/install-harness/SKILL.md) | add Harness to a project                           |
| [shopify-ui](../skills/shopify-ui/SKILL.md)           | merchant workflows or Admin-style internal UI      |
| [shopify-pattern](../skills/shopify-pattern/SKILL.md) | measure, compare or score embedded Shopify UI      |
| [shopify-review](../skills/shopify-review/SKILL.md)   | Shopify readiness, scoped audit or remediation     |

## Shopify Admin UI

Route merchant workflows to [shopify-ui](../skills/shopify-ui/SKILL.md) even when the request only states a business goal. Shopify app prototypes start with [running App Home components](shopify-admin/examples/app-home.html). Reserve the [scoped CSS kit](../skills/shopify-ui/assets/README.md) for standalone tools and isolated gaps. [Verify the running result](../skills/shopify-ui/verification.md) against the reference and the merchant's task.

From the skill folder, run `node scripts/catalogue.mjs` for the whole [intent index](shopify-admin/README.md) or append families such as `index draft`. Every run checks the entire tree. The installed skill reads `references/`. Harness reads `docs/shopify-admin/` directly.

| Result                             | Action                                                                                     |
| ---------------------------------- | ------------------------------------------------------------------------------------------ |
| Exit 0                             | Read only relevant sections. Warnings about age or version still require a targeted check. |
| Exit 1                             | Fix the invocation or restore the reviewed copy before using local evidence.               |
| Exit 2 with `--candidate <folder>` | Keep the current copy. Review the proposed changes or recover missing files.               |

No automatic updater runs. Fingerprints detect changes relative to a trusted revision. They cannot establish accuracy or authenticity. Review observations and runtime versions before updating [the manifest](../skills/shopify-ui/catalogue.json). Use [fingerprint](../skills/shopify-ui/scripts/catalogue.mjs) on the catalogue for `files` and the kit directory for `assets`. Run `pnpm test:skills` and repeat the rendered checks when either changes. The 90-day reminder is a local heuristic.

For exact comparisons of embedded components, [shopify-pattern](../skills/shopify-pattern/SKILL.md) uses measurement sheets less than 30 days old. These sheets describe individual states. Workflow observations guide page composition. Use [shopify-review](shopify.md) for readiness and remediation.

## Retrospectives

Ask for `$retrospect` to review a conversation on demand. A useful answer shows the missed signal, the cost and one change that would have prevented it.

The optional [T3 automation](../skills/retrospect/references/t3.md) checks newly settled conversations for an unresolved decision worth bringing back to the user. Installing the skill alone starts no background work.

## Validation covers files, not behavior

```sh
pnpm skills:check   # frontmatter, body ≤ 450 words, no em dashes, local links, invocation metadata
pnpm quality:check  # AGENTS.md communication and economy blocks match their core.md
pnpm test:skills    # those behaviors on isolated fixtures
```

These checks detect missing routes and broken links. They cannot establish that the agent selects the right skill. Sources behind the skills: [CREDITS](../CREDITS.md).

The always-on communication block carries its policy directly in `AGENTS.md`. It needs no skill load for ordinary replies. The communication skill adds guidance only for long documents. Its word targets apply to explanations, never code, tests, names, validation, or design.
