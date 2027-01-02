# Deployment and verification

## GitHub Pages storefront

- Canonical repository is [stemboticacontact/STEMBotica](https://github.com/stemboticacontact/STEMBotica). The storefront is live at [STEMBotica Learn](https://stemboticacontact.github.io/STEMBotica/).
- The [Pages workflow](.github/workflows/pages.yml) lints and builds pull requests targeting `main`. It builds and deploys automatically when a PR merge updates `main`. It also supports manual dispatch for recovery. Builds use Node 22, `npm ci`, and `npm run build` with `NEXT_PUBLIC_BASE_PATH=/STEMBotica`. Only production runs publish `out/`. The old v0.2.0 archive and tag are historical references.
- Pages is a static host. Real LMS account data, payments, and orders require server-side services. Changes to approved design and content should go through the shared PR workflow in [AGENTS.md](AGENTS.md).

### Part 8.9A checks

Use `CHROMIUM_PATH=/usr/bin/chromium python3 scripts/check_ui_refinement.py` against `npm run preview:student`. It covers keyboard focus, catalogue filters, mobile curriculum, checkout review and report tables at 320, 390, 768, 1024 and 1440 px. Run the existing browser suites and compare the production export before merging. See [frontend audit](UI_AUDIT.md) for the reviewed routes and the pull request for the live gate checks.

### Student preview

Run `npm ci` and `npm run preview:student` from the repository, then open [Personal](http://127.0.0.1:3055/dashboard/student/?preview=personal) or [School](http://127.0.0.1:3055/dashboard/student/?preview=school) on that computer. The Preview menu also covers single-course, ready-to-start, empty, expiring-soon, expired, renewed and completion examples with and without certificate eligibility. Only the dedicated loopback development command opens the preview directly. Use fictional data only. Stop it before building in the same directory.

Run `CHROMIUM_PATH=/usr/bin/chromium python3 scripts/check_student.py` during preview. Optional `AXE_PATH` points to axe.min.js and `STUDENT_CAPTURES` to an existing screenshot folder outside the repository. Verify the default Pages export contains no StudentPreview module or school fixtures. Run `CHROMIUM_PATH=/usr/bin/chromium python3 scripts/check_student_gate.py http://127.0.0.1:8765/STEMBotica/` against the served Pages export and the published site. Both preview query values must redirect to sign-in, even with stale browser role data.

### Lesson player preview

From the local student preview, open **Resume Learning** on the personal dashboard for the robotics video example. The curriculum includes a practical with equivalent methods, a project with a module assessment, a knowledge check and a final assessment. Use **Ready to start** for a required knowledge check and digital practical. Use **Renewed** for the hardware-only example. The player uses existing public overview clips and fictional lessons and downloads. The current browser session stores playback positions, last lesson, checklist and assessment results per scenario and course.

Run `CHROMIUM_PATH=/usr/bin/chromium python3 scripts/check_lesson.py` and `CHROMIUM_PATH=/usr/bin/chromium python3 scripts/check_assessments.py`. Set `ASSESSMENT_CAPTURES` to an existing directory outside the repo to capture desktop and mobile screenshots. Default builds must redirect direct lesson query URLs to sign-in. Before enabling real courses, validate enrolment and prerequisites on the backend, serve entitled resources and persist verified results. Certificate generation and downloads are pending Part 8.5C and backend integration.


### Student services preview

Use **My Certificates** and **Account Settings** from the student sidebar or the mobile **More** menu. Preview scenarios include **Certificate eligible**, **Certificate pending**, **Archived certificate** and **New personal**. Sample PDFs and QR codes come from the replaceable template in `src/components/student/certificate-template.ts`. The public `/verify-certificate/?id=…` route accepts QR and manual ID entry and exposes no learner details. Real verification requires an authoritative status service.

Run `CHROMIUM_PATH=/usr/bin/chromium python3 scripts/check_student_services.py`. Set `SERVICES_CAPTURES` to an existing screenshot directory outside the repository. Verify that personal and school settings and certificates redirect on the public export, and that the public verification route labels sample IDs. Account changes, verification, certificate issuance and paid renewals require backend services. The renewal quote in the preview adds 12 calendar months to the current expiry when active, or to the renewal date when expired.

### School administrator preview

Run `npm run preview:student` and open [School Dashboard](http://127.0.0.1:3055/dashboard/school-admin/) on that machine. The loopback-only **Preview account** selector switches between two fictional schools with enrolments and an empty school. The open account determines school scope. Record and course URL parameters are checked against that roster.

Run `CHROMIUM_PATH=/usr/bin/chromium python3 scripts/check_school_admin.py`. Set `SCHOOL_ADMIN_CAPTURES` to an existing directory outside the repository for screenshots. The default Pages export redirects all administrator URLs to sign-in and excludes the roster fixture bundle. Production access requires a backend that derives school scope from the authenticated administrator, limits it to one account per school and authorizes every read.

Part 8.6B adds Reports, Certificates, Access & Renewals, Help & Support and Account Settings to this preview. Reports download the currently filtered data as Excel-compatible CSV. Student onboarding downloads an Excel workbook for the school coordinator to complete. Certificate downloads contain watermarked samples. Renewal, profile and reset actions prepare editable drafts. The same-tab handoff to Contact uses a one-time session draft and a fixed URL without learner details. Preview with fictional data and stop before sending a message.

Run `CHROMIUM_PATH=/usr/bin/chromium python3 scripts/check_school_services.py`. Set `SCHOOL_SERVICES_CAPTURES` to an existing directory outside the repository for desktop and mobile screenshots. Keep reporting, certificate files, roster exports and all account mutations gated until the backend verifies role and school on each request.

### Platform administration preview

Run `npm ci` and `npm run preview:student`, then open [Super Admin](http://127.0.0.1:3055/dashboard/super-admin/) or [Platform Admin](http://127.0.0.1:3055/dashboard/platform-admin/) on that computer. **Empty workspace** opens the blank fixture. The preview keeps changes in memory. Use fictional data and never upload a real student workbook.

Both roles can review records, correct profiles, prepare reset requests, suspend or reactivate operational accounts, onboard school students, assign courses and preview renewals. School creation, school administrator access and student archival are reserved for Super Admin. Bulk onboarding uses the existing school registration workbook. Enter semicolon-separated course titles or IDs and review all rows before confirmation. The sample initial distribution CSV shows fictional usernames and setup placeholders without passwords.

Run `CHROMIUM_PATH=/usr/bin/chromium python3 scripts/check_platform_admin.py` with the preview running. Set `PLATFORM_ADMIN_CAPTURES` to an existing screenshot directory outside the repository. Run `CHROMIUM_PATH=/usr/bin/chromium python3 scripts/check_platform_admin_gate.py http://127.0.0.1:8765/STEMBotica/` against a served Pages build and the live base URL. Public builds must exclude fixture modules and route both roles to sign-in. Before release, enforce role and school permissions, duplicate detection, idempotent import and renewal transactions, and audited credential issuance on the backend.

### Course and certificate administration preview

Run `npm run preview:student`. Open [Super Admin course management](http://127.0.0.1:3055/dashboard/super-admin/?view=courses) or [Platform Admin course management](http://127.0.0.1:3055/dashboard/platform-admin/?view=courses) on the computer running the command. Use **Certificates** in the same workspace. All actions use fictional data and reset when the development workspace reloads. Samples use existing public videos, generated text resources and watermarked PDFs. The simulated upload control does not select or send files.

Platform Admin can edit drafts, submit them for review and correct names on issued samples. Super Admin also approves, publishes, archives, restores drafts, issues, reissues and revokes. Each published snapshot retains its lesson IDs. Preview progress is keyed by course and version. Reordering and drafting a revision preserve lesson IDs. Duplicating a course gives it independent identifiers and remaps prerequisites. Certificate administration uses the assignment's existing completion and eligibility record. Editing a draft never changes learner assignments or certificates.

Run `CHROMIUM_PATH=/usr/bin/chromium python3 scripts/check_course_administration.py` against the development preview. Set `COURSE_ADMIN_CAPTURES` to an existing directory outside the repository for screenshots. Run `scripts/check_platform_admin_gate.py` against the Pages export and live base URL to verify course and certificate views remain gated. Backend implementation must verify version ownership, persisted progress, assessment scoring, certificate eligibility, issued identity and publication permissions. Protect real content storage and never bundle private lessons, answer keys, resources or certificate records in static Pages.

### Commerce and platform operations preview

Run `npm run preview:student`. Open [Super Admin inventory](http://127.0.0.1:3055/dashboard/super-admin/?view=inventory) or [Platform Admin inventory](http://127.0.0.1:3055/dashboard/platform-admin/?view=inventory) on the computer running the command. The sidebar includes Orders, Payments, Reports and Support. Super Admin also manages permissions, pricing and platform settings. Open **Staff and Permissions**, then switch roles in the same tab to verify assigned controls. The empty workspace has a vacant Platform Admin slot for sample staff onboarding.

Operations and audit entries use fictional data and reset on reload. Only the preview role's status and permission flags transfer in browser session storage. Digital access and kit tracking remain independent. Refunds reserve a sample balance and do not change payment state, orders or entitlements. Sales and pricing configuration never change public prices or release controls. Course access remains 12 months. Keep order references and private data out of Contact URLs. The existing Contact form accepts a one-time same-tab sample draft.

Run `CHROMIUM_PATH=/usr/bin/chromium python3 scripts/check_platform_operations.py` against the preview. Set `OPERATIONS_CAPTURES` to an existing directory outside the repository. Run `scripts/check_platform_admin_gate.py` against the Pages export and live base URL, and confirm no operations fixtures appear in the public JavaScript bundle. Before real use, implement server-side permissions and staff verification, payment and shipment reconciliation, protected institutional rates, audit persistence and privacy controls.

### Course, kit and checkout preview

Run `npm ci` and `npm run preview:student`, then open [the cart](http://127.0.0.1:3055/cart/) on that computer. Add any published course from its overview, choose a compatible kit if wanted, or add a standalone kit from its guide. Use the cart's **Preview scenario** selector for existing access, expiry, stock and price changes. The checkout sign-in and registration screens provide a fictional personal account for review. Cart selections and coupon survive this handoff. Payer and recipient details stay in checkout memory.

Try `STEM10` for an approved sample percentage, `KIT100` for a fixed kit discount, and `PENDING10` or `EXPIRED10` for inactive cases. The sample Arduino pairing has a bundle discount. Taxes and delivery rates are fictional. PIN `999999` is the unserviceable sample. Review payment handoff validates the form and keeps the cart. The development-only result selector continues to the Part 8.8B workflow below.

Run `CHROMIUM_PATH=/usr/bin/chromium python3 scripts/check_checkout_preview.py`. Set `CHECKOUT_CAPTURES` to an existing directory outside the repository. Run `scripts/check_checkout_gate.py` against the Pages export and live base URL. Keep public commerce and authentication flags disabled until approved services are available. The future hosted gateway must accept a protected request with product IDs and validated billing/delivery details, calculate stock, offers, taxes and amounts server-side, and create the session for the authenticated personal account. The browser's sample totals and state are never authoritative.

### Payment results, My Orders and renewal preview

Run `npm run preview:student` and open [the cart](http://127.0.0.1:3055/cart/) or [personal My Orders](http://127.0.0.1:3055/dashboard/student/?preview=personal&section=My%20orders) on that computer. After reviewing the checkout, select a fictional payment outcome. Successful samples appear in My Orders. Pending, failed and cancelled attempts retain the cart. My Orders includes fictional shipment stages, downloadable watermarked sample receipts and email assistance. School learners continue to use school-managed renewals and do not have My Orders.

In **My Courses**, select **Renew Access → Review renewal checkout**. The confirmed sample adds 12 months from the later of the current expiry or renewal date. Current lesson progress, assessment results and certificates remain attached to the enrolment. The preview only stores order references, amounts, items and sample states in tab session storage. It does not store payer or address data.

Run `CHROMIUM_PATH=/usr/bin/chromium python3 scripts/check_post_purchase.py`. Set `ORDER_CAPTURES` to an existing screenshot directory outside the repository. Run `scripts/check_post_purchase_gate.py` against the Pages export and the live base URL. Real implementation must verify server-side payment callbacks against the authenticated account and quote, persist idempotent order and renewal records, grant course access independently of shipping, and serve authorised invoices and tracking records from the backend.

### Account screens

Run `CHROMIUM_PATH=/usr/bin/chromium python3 scripts/check_accounts.py http://127.0.0.1:8765/STEMBotica/` against a served Pages export and repeat on the live base URL. Verify disabled account actions, keyboard tabs, validation, course retention and no public sample credentials. Use fictional inputs only.

For local interface testing only, build separately with `NEXT_PUBLIC_RELEASE_MODE=testing NEXT_PUBLIC_BASE_PATH=/STEMBotica npm run build`, serve on loopback and append `--testing` to the check. Never publish the testing export. Internal states expose sample workspaces, loading and session messages. Registration and recovery exercise the six-digit input, change email, resend and confirmation designs without sending or validating real codes. These screens provide no authorisation. Confirm the provisional 12-character minimum and 30-second resend interval with the future backend. Require server-verified roles and session outcomes before enabling account actions. Account links carry only safe catalogue paths and the exact checkout path.

### Public interface

Use `CHROMIUM_PATH=/usr/bin/chromium python3 scripts/check_public.py http://127.0.0.1:8765/STEMBotica/` against the export and repeat with the public base URL. Verify search, school routing, support presets, clipboard, filter reset, browser Back and breadcrumb returns. Test the sandbox cart separately in a local session only.

### Contact and Support

Run `CHROMIUM_PATH=/usr/bin/chromium python3 scripts/check_contact.py http://127.0.0.1:8765/STEMBotica/` on the served export and repeat with the published base URL. Check category fields, validation, school routing, FAQs, the clipboard fallback and policy links. Inspect decoded draft URLs only. Never send a test message.

### About page

Use `CHROMIUM_PATH=/usr/bin/chromium python3 scripts/check_about.py http://127.0.0.1:8765/STEMBotica/` with Playwright and the served export. Adjust the browser path and base URL for local and published checks. Verify the responsive journey, image loading, page links, keyboard controls, skills layout, skipped steps, Next Step navigation, Start Again defaults, warning threshold and frequency readout.

### School page

After building, serve the export under the Pages base path. Run `CHROMIUM_PATH=/usr/bin/chromium python3 scripts/check_schools.py http://127.0.0.1:8765/STEMBotica/` with Playwright installed, adjusting the browser path and server port as needed. Repeat against the published base URL. The test decodes gallery images, checks keyboard controls, validates the form and inspects the draft link without contacting WhatsApp.

### Kit ordering and guides

- Keep pricing, shipping and kit ordering disabled on static Pages. Configure approved price, availability and purchase permissions per product. Bundles additionally require authentication and paid enrolment. Configure only approved pair discounts in `offers` in `src/lib/preview-cart.ts`. Never use sandbox prices for sales.
- Integrate same-origin `GET /api/delivery/{kitId}?pin=…` returning `{serviceable: boolean}` and review pages at `/cart/kit/{kitId}` and `/checkout/kit/{kitId}` (quantity and optional gift), plus `/cart/bundle/{courseId}/{kitId}`. GET must never mutate orders. Require explicit confirmation and protected POST requests. Validate quantity, options, compatibility, price, discount, stock and delivery on the server. Grant access only for a verified paid course line, independently of shipping.
- Check search, filters, breadcrumb restoration, gallery and course links at 320, 390, 768 and 1440 px. Decode each QR and verify the public guide loads without authentication or protected resources.

### Course access and service contract

- GitHub Pages currently serves public metadata and overview videos only. In the Pages export, check the challenge link, each overview, catalogue return filters, curriculum expansion, hardware-specific sections and enquiry controls. Check that `?practice=1` and browser demo roles cannot expose learning material. Confirm exported HTML and scripts contain no assessment answers or paid resources.
- For commercial launch, provision same-origin protected services before enabling release switches. `GET /api/enrolments/{courseId}` must use an authenticated session and a private, uncached response. Supply `courseId`, `status` (enrolled), numeric `progress` from 0 to 100 and ISO `expiresAt`. A guest or missing enrolment returns 401 or 404. UI validation only determines which controls to show.
- Implement `/learn/{courseId}/` with the same public overview as the introduction. Recheck identity, ownership and expiry on every lesson, practical, download, assessment and media request. Keep storage private. Never depend on a client flag, demo session or kit purchase. Verify expired and cross-account access is denied.
- `/checkout/course/{id}`, `/cart/course/{id}` and `/cart/kit/{id}` are separate service destinations. GET must be safe. Confirm cart mutations with a protected POST. Authoritative pricing, availability and payment confirmation belong on the server. Never add a kit implicitly. Verify each service with test accounts before activation.

The default build is `prelaunch`. Use `NEXT_PUBLIC_RELEASE_MODE=testing` only for local sandbox testing. Production needs separate approval and working services for each capability in `src/data/release.ts`. A mode change alone cannot enable payments or issue a valid certificate. Rebuild for changes to published lessons, challenge schedules and metadata. For homepage changes run `node --experimental-strip-types --test tests/*.mjs` on Node 22.6+ alongside the checks below.

## Checks before automatic merge

Use Node 22 for parity with Pages, or the newer Node version specified by the relevant service configuration. From a clean task branch, install locked dependencies with `npm ci`.

| Change | Checks |
|---|---|
| Documentation | Validate relative links and references, run `git diff --check`, and confirm scope contains no unrelated implementation or secrets. |
| Frontend or data | Run `npm run lint` and a Pages-mode build. Verify the relevant routes and interactions from the export. For layout changes check mobile and desktop widths, including a narrow mobile view. For copy-preserving work compare visible text, links and assets before and after. |
| Learning backend | Test sign-in, enrollment, progress after restart and fresh sign-in, access from both roles, and an unauthorized access case with disposable test data. Test hosted health and HTTPS when an endpoint exists. |

Set `NEXT_PUBLIC_BASE_PATH=/STEMBotica` for the Pages-mode build. In PowerShell use `$env:NEXT_PUBLIC_BASE_PATH='/STEMBotica'`; in Bash use `NEXT_PUBLIC_BASE_PATH=/STEMBotica npm run build`. Use `npm run dev` for quick UI iteration. See [the smoke script](scripts/smoke.py) for existing checks against a served export at the Pages base path.

## Merge and verify automatically

1. Confirm essential tests, the PR checks, and mergeability. Merge the tested PR through GitHub once the checks pass. GitHub's optional **Allow auto-merge** setting is separate from a Codex chat calling the supported PR merge operation after checks pass.
2. Verify that the merge commit is on `origin/main` and wait for its [Pages Actions run](https://github.com/stemboticacontact/STEMBotica/actions/workflows/pages.yml) to finish.
3. Check the live homepage plus affected routes, assets and interactions. Match the deployed version to the merge SHA in Actions. Confirm mobile and desktop rendering for visual changes.
4. Record the run and live checks in the development log or linked PR. If deployment fails, inspect logs before retrying. If a rollback is needed, use a targeted revert PR, test it, and verify the replacement deployment. Preserve the tag and history.

## Local and Cloud access

Both chats use the same GitHub repository and PR process. Each environment needs a GitHub connection that can push branches, create and merge PRs, and read Actions status. The cloud environment should be attached to `stemboticacontact/STEMBotica` and start tasks from the current `main`. If it receives a permission error, reconnect or authorize that repository in Codex Cloud and use a GitHub identity with write access. Do not share personal tokens in chat or change unrelated repository protections.

## Intro to Robotics hosted pilot

The separate [`lms-pilot-hosting` branch](https://github.com/stemboticacontact/STEMBotica/tree/lms-pilot-hosting) has its own Node server, SQLite storage, [setup instructions](https://github.com/stemboticacontact/STEMBotica/tree/lms-pilot-hosting#intro-to-robotics-lms-pilot), and a validated [Render Blueprint](https://github.com/stemboticacontact/STEMBotica/blob/lms-pilot-hosting/render.yaml). The owner must approve the hosting account and cost before the persistent deployment.

Keep deployment credentials and generated pilot passwords in the hosting environment. Do not put them in GitHub or public docs. Do not use the temporary preview address for the main-site link. Once a stable HTTPS LMS URL is verified, review the public sign-in integration in its own PR. The prepared configuration expects the GitHub Actions repository variable `NEXT_PUBLIC_LMS_URL` to be the full HTTPS pilot sign-in URL. Verify both accounts on the permanent host before enabling the public link.
