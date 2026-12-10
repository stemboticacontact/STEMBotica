# Deployment and verification

## GitHub Pages storefront

- Canonical repository is [stemboticacontact/STEMBotica](https://github.com/stemboticacontact/STEMBotica). The storefront is live at [STEMBotica Learn](https://stemboticacontact.github.io/STEMBotica/).
- The [Pages workflow](.github/workflows/pages.yml) builds on pushes to `main` and can also run manually. It uses Node 22, installs from the lockfile using `npm ci`, then runs `npm run build` with `NEXT_PUBLIC_BASE_PATH=/STEMBotica`. It publishes the `out/` directory. Current deploys use tracked files. The old v0.2.0 archive and tag are historical references.
- Pages is a static host. Real LMS account data, payments, and orders require server-side services. Changes to approved design and content should go through the shared PR workflow in [AGENTS.md](AGENTS.md).

## Checks before review

Use Node 22 for parity with Pages, or the newer Node version specified by the relevant service configuration. From a clean task branch, install locked dependencies with `npm ci`.

| Change | Checks |
|---|---|
| Documentation | Validate relative links and references, run `git diff --check`, and confirm scope contains no unrelated implementation or secrets. |
| Frontend or data | Run `npm run lint` and a Pages-mode build. Verify the relevant routes and interactions from the export. For layout changes check mobile and desktop widths, including a narrow mobile view. For copy-preserving work compare visible text, links and assets before and after. |
| Learning backend | Test sign-in, enrollment, progress after restart and fresh sign-in, access from both roles, and an unauthorized access case with disposable test data. Test hosted health and HTTPS when an endpoint exists. |

Set `NEXT_PUBLIC_BASE_PATH=/STEMBotica` for the Pages-mode build. In PowerShell use `$env:NEXT_PUBLIC_BASE_PATH='/STEMBotica'`; in Bash use `NEXT_PUBLIC_BASE_PATH=/STEMBotica npm run build`. Use `npm run dev` for quick UI iteration. See [the smoke script](scripts/smoke.py) for existing checks against a served export at the Pages base path.

## Verify after approval and merge

1. Verify that the merged commit is on `origin/main` and wait for its [Pages Actions run](https://github.com/stemboticacontact/STEMBotica/actions/workflows/pages.yml) to finish.
2. Check the live homepage plus affected routes, assets and interactions. Match the deployed version to the merge SHA in Actions. Confirm mobile and desktop rendering for visual changes.
3. Record the run and live checks in the development log. If deployment fails, inspect logs before retrying. If a rollback is needed, submit a targeted revert PR against the last approved change, review the diff, and verify the replacement deployment. Preserve the tag and history.

## Intro to Robotics hosted pilot

The separate [`lms-pilot-hosting` branch](https://github.com/stemboticacontact/STEMBotica/tree/lms-pilot-hosting) has its own Node server, SQLite storage, [setup instructions](https://github.com/stemboticacontact/STEMBotica/tree/lms-pilot-hosting#intro-to-robotics-lms-pilot), and a validated [Render Blueprint](https://github.com/stemboticacontact/STEMBotica/blob/lms-pilot-hosting/render.yaml). The owner must approve the hosting account and cost before the persistent deployment.

Keep deployment credentials and generated pilot passwords in the hosting environment. Do not put them in GitHub or public docs. Do not use the temporary preview address for the main-site link. Once a stable HTTPS LMS URL is verified, review the public sign-in integration in its own PR. The prepared configuration expects the GitHub Actions repository variable `NEXT_PUBLIC_LMS_URL` to be the full HTTPS pilot sign-in URL. Verify both accounts on the permanent host before enabling the public link.
