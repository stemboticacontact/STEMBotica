# STEMBotica development rules

## Authority and source of truth

- [stemboticacontact/STEMBotica](https://github.com/stemboticacontact/STEMBotica) is the shared source of truth. `main` is the approved integration and GitHub Pages deployment branch.
- The local Codex chat **Review STEMBotica website** and the Codex Cloud chat **STEMBotica Website Development - Cloud** have equal authority to develop, test, merge, and deploy. Both remain active.
- A website change request authorizes implementation, testing, commit, push, PR creation, merge, and deployment within the requested scope. This covers content, design, features, fixes, structure, performance, responsive layout, and SEO. Proceed automatically after testing without a separate manual review or approval.
- Use **Local Codex** or **Codex Cloud** as the origin in project records. Record project decisions and evidence, with no private chat transcripts, internal share links, credentials, tokens, private learner records, or payment data.

## Before starting a task

1. Run `git status --short --branch` and confirm `git remote -v` points to the canonical repo.
2. Run `git fetch origin --tags`. Fetching refreshes remote refs without changing the working files. Inspect status again, compare divergence, and check active branches and open PRs for work from either chat. Read the latest copies of these shared files from `origin/main`, even if the active checkout is older.
3. Read [Project context](PROJECT_CONTEXT.md), [Tasks](TASKS.md), [Development log](DEVELOPMENT_LOG.md), [Changelog](CHANGELOG.md), and [Deployment](DEPLOYMENT.md). Identify the scope and check whether the other chat already has related work in progress.
4. Use a separate task-specific branch based on the latest `origin/main`, such as `docs/shared-codex-workflow` or `feat/short-description`. If the working tree has changes or local commits, preserve them. Use a separate checkout or worktree when switching would interfere with ongoing work. For a continuation of an existing task, use its shared branch and coordinate before either chat edits it.

## Implement, verify, merge, and deploy

- Keep the approved STEMBotica brand, content and working features unless the task explicitly changes them. Keep changes scoped and check the exact diff before staging or publishing. Use targeted staging. Never commit `.env` files, `.lms/` data, passwords, keys, or private chat content to this public repository.
- Run the checks in [Deployment](DEPLOYMENT.md) that fit the change, including applicable functional, responsive, visual, and regression tests. Diagnose and fix ordinary failures, then rerun relevant checks. Never merge a change that fails essential testing.
- For significant changes, update [Development log](DEVELOPMENT_LOG.md), [Tasks](TASKS.md), and relevant documentation. Record the task, originating chat, commits or PR, tests, deployment status, and remaining issues. Use [Changelog](CHANGELOG.md) for public-facing changes.
- Commit and push the task branch, then open a PR into `main`. Include the scope, originating chat, verification results, and unresolved issues. Use the PR for reviewable history.
- Before merging, fetch again and compare the final PR diff, head commit, required checks, and mergeability. Bring current `origin/main` into the task branch with a normal merge when needed. Resolve ordinary conflicts while preserving both sets of changes and rerun affected checks. Recheck any changed head before merging.
- Merge automatically through GitHub once essential tests and required platform checks pass. Use a merge commit to preserve history and specify the tested PR head when the tool supports it. Use available GitHub credentials and respect repository protections.
- Verify the GitHub Pages run for the merged commit and confirm the requested behavior on the live site. Record the run and live checks in the development log or PR. A website task is complete after both checks pass. Diagnose deployment failures and use a targeted revert PR when needed.
- Fetch the merged result so both chats have a common starting point. Clean up temporary branches after confirming they are merged, contain no unique work, and are not in use by either chat. Leave a shared branch in place if another task needs it. Report the changes, tests, merge commit, and live URL.

## Exceptions

Ask the owner only for missing access or authentication, mandatory platform security requirements, conflicts that need a product decision, destructive actions outside the request, or failures that cannot be resolved. New recurring costs, hosting account creation, and unrelated permission changes require their own authorization. Never discard either chat's work, force-push, reset destructively, or clean untracked files outside the authorized scope.

## Handoff

Keep the task ID, branch or PR link, next action, and blocker in [Tasks](TASKS.md). Push in-scope work to its task branch before handing off. Leave local-only work explicitly identified in the log. The receiving chat continues from the shared repository with no dependency on the other chat's private history.
