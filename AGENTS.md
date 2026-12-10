# STEMBotica development rules

## Authority and source of truth

- [stemboticacontact/STEMBotica](https://github.com/stemboticacontact/STEMBotica) is the shared source of truth. `main` is the approved integration and GitHub Pages deployment branch.
- The local Codex chat **Review STEMBotica website** and the Codex Cloud chat **STEMBotica Website Development - Cloud** have equal development authority. Both remain active. Neither chat owns exclusive parts of the site or has permission to bypass review.
- Use **Local Codex** or **Codex Cloud** as the origin in project records. Record project decisions and evidence, with no private chat transcripts, internal share links, credentials, tokens, private learner records, or payment data.

## Before starting a task

1. Run `git status --short --branch` and confirm `git remote -v` points to the canonical repo.
2. Run `git fetch origin --tags`. Fetching refreshes remote refs without changing the working files. Then inspect divergence, relevant remote branches, and open PRs. Read the latest copies of these shared files from `origin/main`, even if the active checkout is older.
3. Read [Project context](PROJECT_CONTEXT.md), [Tasks](TASKS.md), [Development log](DEVELOPMENT_LOG.md), [Changelog](CHANGELOG.md), and [Deployment](DEPLOYMENT.md). Identify the scope and check whether the other chat already has related work in progress.
4. Use a separate task-specific branch based on the latest `origin/main`, such as `docs/shared-codex-workflow` or `feat/short-description`. If the working tree has changes or local commits, preserve them. Use a separate checkout or worktree when switching would interfere with ongoing work. For a continuation of an existing task, use its shared branch and coordinate before either chat edits it.

## Implement, review, and deploy

- Keep the approved STEMBotica brand, content and working features unless the task explicitly changes them. Keep changes scoped and check the exact diff before staging or publishing. Use targeted staging. Never commit `.env` files, `.lms/` data, passwords, keys, or private chat content to this public repository.
- Run the checks in [Deployment](DEPLOYMENT.md) that fit the change. Record results, including checks skipped and why. Push the task branch and open a PR into `main`. Include the task, originating chat, scope, tests, and remaining issues. Avoid direct pushes to `main`.
- Before merging, fetch again, inspect the final PR diff and mergeability, and check for conflicts and overlapping edits. Bring current `origin/main` into the task branch with a normal merge if review requires it. Preserve both sets of approved changes. If there is a product decision in a conflict, flag it for the owner instead of guessing.
- Merge only with the owner's approval and after any conflicts and required checks are resolved. Approval covers the reviewed changes. Material new edits require fresh review. Never discard either chat's work, force-push, reset destructively, clean untracked files, or perform destructive Git operations without explicit approval.
- For each significant change, update [Development log](DEVELOPMENT_LOG.md), [Tasks](TASKS.md), and relevant documentation. A development log entry records date, task, originating chat, change/PR, verification, and unresolved issues. Use [Changelog](CHANGELOG.md) for public-facing changes.
- After an approved merge, check the GitHub Actions run for the merged commit and check the affected hosted pages. Record the run link, result, and live verification. If a correction or rollback is needed, use a revert PR and preserve history.

## Handoff

Keep the task ID, branch or PR link, next action, and blocker in [Tasks](TASKS.md). Push reviewed work to the shared repo before handing off. Leave local-only work explicitly identified in the log and publish an approved task branch when it is ready to share. The receiving chat can continue from those records with no dependency on the other chat's private history.
