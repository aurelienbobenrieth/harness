---
name: git
description: Use for staging, commits, conflict resolution, history, pushes and pull requests. Editing code alone implies no commit.
---

# Git

Handle reversible preparation autonomously. Respect explicit limits. A commit alone stays local. Drafting PR text publishes nothing. Opening a PR never implies merge, release or deployment.

## Protect existing work

- Inspect `git status --short` and both staged and unstaged diffs. Preserve unrelated work, including untracked files. Stage explicit paths or hunks. Check the exact commit diff for scope and secrets.
- `git --literal-pathspecs commit --only -- <files>` excludes other staged files but takes each named working file in full. Isolate overlapping edits.
- Never expand access or bypass protections. Prefer reversible alternatives. Before discarding work, deleting refs or rewriting shared history, require explicit authorization for the exact target and preserve a recovery path.
- Verify remote, base, outgoing commits and destination before publishing. For authorized force pushes use `--force-with-lease=<ref>:<inspected-sha>`. A moved ref stops the push. Never refresh the lease to retry. Keep open PR branch names stable.

## Commits and history

- Commit one coherent change with its tests, docs and required changeset. Use Conventional Commits per repo conventions. Derive `type(scope): outcome` from the final diff. Mark breaking changes with `!`. Add only missing rationale.
- Preserve authorship, signing and hooks. No agent credits in commits or PRs, even automatic ones. After a hook failure, inspect HEAD and status before fixing and retrying. Never amend by assumption.
- When syncing, fetch the requested upstream and preserve published history. Resolve conflicts preserving both intentions. Test affected behavior. Ask only when outcomes conflict.
- Verify writes before reporting or retrying. Return the revision or link. Distinguish local checks from CI.

## Pull requests

Could someone understand the decision months later without opening the diff?

Put the outcome in the title. Keep only the history needed to explain the problem and why this choice matters. Link the original decision when useful. Surface material risks, migrations and anything a human must decide or verify.

Prefer a [visual](../communication/references/visuals.md) that replaces prose. Show behavior changes as a before/after `diff`, conditions as a table or interactions as a sequence. One sentence can suffice.

Honor required template fields. Cut repetition, CI results, routine checklists, code summaries, commit chronology and empty sections. Update against the final diff, preserving human edits. Close issues only when resolved. Pass text as data (`--body-file` with `gh`).

If the repo provides `pr:surface`, include its verified output verbatim in `<details>` after the opening line.
