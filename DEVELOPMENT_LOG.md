# Development log

This is the technical handoff record. See [Changelog](CHANGELOG.md) for changes visible to visitors and [Tasks](TASKS.md) for remaining work.

## 2027-01-02 · UI-REFINEMENT · Codex Cloud

- Part 8.9A from `f88f125`. [The frontend audit](UI_AUDIT.md) covers the public site, purchasing, student learning and administration. The refinement aligns form controls, calls to action, badges and dialog behavior. It also improves catalogue filters, checkout review focus, mobile curriculum, order history and report tables.
- The task branch is `ui/part-8-9a`. The pull request records browser regression results, Pages deployment and live verification. Existing release rules, approved pricing, teaching content and certificate artwork retain their established review process.

## 2027-01-02 · POST-PURCHASE · Codex Cloud

- Part 8.8B from `5ac8b19`. Added four fictional payment outcomes and contextual confirmation, personal My Orders, shipment milestones, sample PDF receipts, support links and manual 12-month renewal. Progress and earned certificates are retained. The public payment result and student workspaces remain gated.
- [PR #66](https://github.com/stemboticacontact/STEMBotica/pull/66) records tests and deployment. Real payment verification, order ownership, shipment, tax invoices and enrolment updates remain backend work.

## 2027-01-01 · PURCHASE-CHECKOUT · Codex Cloud

- Part 8.8A from `5c950fc`. Added the gated course and kit purchase controls, persistent cart, explicit sample personal account, and single-page checkout. The quote separates items, approved sample discounts, taxes and shipping. Checkout handles duplicates, stock, price changes and renewal guidance without placing an order.
- [PR #65](https://github.com/stemboticacontact/STEMBotica/pull/65) records testing and deployment. The public pricing and order controls remain gated. Production payment and authenticated order services require backend integration.

## 2027-01-01 · PLATFORM-OPERATIONS · Codex Cloud

- Part 8.7C from `9246bff`. Added fictional kit inventory, order and payment review, pricing and dated offers, filtered CSV reports, Contact drafts, staff permissions, activity and platform settings. Payment, fulfilment and enrolment state stay independent. Activities log record references and reasons where relevant.
- [PR #64](https://github.com/stemboticacontact/STEMBotica/pull/64) records browser tests, production deployment and live gate verification. Real account verification, payments, stock, shipments, pricing changes and audit persistence await backend integration.

## 2027-01-01 · COURSE-ADMIN · Codex Cloud

- Part 8.7B from `88140ae`. Added the course directory, versioned curriculum editor, public and enrolled previews, lesson-specific practicals and assessments, and certificate administration. Preview publication and certificate operations remain isolated. The existing certificate template renders watermarked individual and bulk sample PDFs.
- [PR #63](https://github.com/stemboticacontact/STEMBotica/pull/63) records tests and deployment evidence. Real media storage, publication, student results, certificate issuance and final certificate artwork are pending.

## 2027-01-01 · PLATFORM-ADMIN · Codex Cloud

- Part 8.7A from `7cd28ab`. Added the shared Super Admin and Platform Admin development workspace, student and school records, operational request previews, Excel onboarding, multiple course assignments and 12-month renewals. Renewing preserves course history. Role-specific controls reserve school administrator access and archival for Super Admin.
- [PR #62](https://github.com/stemboticacontact/STEMBotica/pull/62) records testing, deployment and live verification. Production remains gated. Real account operations, data persistence and credential issuance require a backend.

## 2027-01-01 · SCHOOL-SERVICES · Codex Cloud

- Part 8.6B from `909d0f7`. Added scoped academic reports and CSV exports, shared completion and eligibility, individual and bulk sample PDF downloads, renewal date previews, an Excel onboarding template, school settings and editable Contact drafts. The Contact URL carries no private record data.
- Browser tests cover reports, downloads, scope, requests and responsive widths from 320 to 1440 px. [PR #61](https://github.com/stemboticacontact/STEMBotica/pull/61) records production checks, deployment and live verification. Authoritative school data, password changes, enrolment changes, certificate issuance and payments remain backend work.

## 2027-01-01 · SCHOOL-ADMIN · Codex Cloud

- Part 8.6A from `ae264e4`. Replaced the legacy school administrator preview with a school-scoped dashboard, sortable student directory, per-course filters and individual records with independent enrolment dates. Profile and reset actions show the centrally managed request path. Other destinations identify the Part 8.6B scope.
- [PR #60](https://github.com/stemboticacontact/STEMBotica/pull/60) records tests and deployment. Real school authorisation, managed accounts and requests require a backend.

## 2026-12-30 · STUDENT-SERVICES · Codex Cloud

- Part 8.5C from `834d704`. Added certificate states, preview name correction before issuance, watermarked PDF samples, a public ID and QR page, personal and school settings, contextual support and calendar-month renewal previews. Preview profile prompts and renewal calculators do not change real accounts or entitlements.
- [PR #59](https://github.com/stemboticacontact/STEMBotica/pull/59) records tests and deployment. The final certificate artwork and authoritative issuance, account, renewal and verification services remain pending.

## 2026-12-30 · ASSESSMENTS-UI · Codex Cloud

- Part 8.5B.2 from `5f4060d`. Added isolated assessment fixtures, immediate knowledge feedback, confirmed submissions, retakes that preserve best scores, practical self-checks, course completion and enrolled overview. Video retry preserves the saved position. The preview supplies course-specific marks and never publishes assessment fixtures in the default static export.
- [PR #58](https://github.com/stemboticacontact/STEMBotica/pull/58) records test and deployment evidence. Server-verified scoring, course access, progress and certification remain pending.

## 2026-12-29 · LESSON-PLAYER · Codex Cloud

- Part 8.5B.1 from `3775f87`. Added course actions, a responsive player, module navigation, one-outcome practical switching, sample resources and session-local playback restoration. Native controls provide seeking, volume, fullscreen and captions. Quality selection appears when multiple sources are supplied. Student preview uses a single public overview clip per course.
- [PR #57](https://github.com/stemboticacontact/STEMBotica/pull/57) records tests, deployment and live access verification. Real protected content, assessment scoring and backend storage remain pending.

## 2026-12-29 · STUDENT-HUB refinements · Codex Cloud

- Part 8.5A follow-up from `5c3593d`. The dashboard features one course and keeps it in My Courses. Added a first-lesson state, proportionate expiry reminders, completion feedback and an eligible certificate preview action. School expiry still routes to coordinator guidance.
- Verification and deployment evidence are recorded in [PR #56](https://github.com/stemboticacontact/STEMBotica/pull/56). Certificate viewing still requires a connected service.

## 2026-12-22 · STUDENT-HUB · Codex Cloud

- Part 8.5A on `feat/student-hub` from `eb200ac`, implementation `33ec761`. Student dashboard, course statuses, expiry reminders and school-specific actions use isolated fixtures. [Preview instructions](DEPLOYMENT.md#student-preview). No backend, payment or lesson access changes.
- Lint, 20 tests, TypeScript, Pages build, static link scan and Chromium at 320, 390, 768, 1024 and 1440 px. Checked navigation, personal and school scenarios, empty, completed and renewed states, keyboard controls and mobile/desktop axe scans.
- See [PR #55](https://github.com/stemboticacontact/STEMBotica/pull/55) for deployment and [live gate checks](https://github.com/stemboticacontact/STEMBotica/actions/runs/50967057420). Public student routes must continue to redirect to login.

## 2026-12-21 · ACCOUNT-UI · Codex Cloud

- Part 8.4 on `feat/account-ui` from `f28b46b`, implementation `dc0891d`. Added personal and school tabs, registration, recovery, verification and session UI. Removed public sample access, limited return paths to public courses and kits, and retained course selection across Contact topics.
- Verified lint, 18 automated tests, Pages export, type checking, link scan, smoke checks and Chromium account checks at 320, 390, 768, 1024 and 1440 px. Separate local testing export covered OTP, resend, password reset, session and sample role states. No account service, payment or dashboard changes.
- See [PR #54](https://github.com/stemboticacontact/STEMBotica/pull/54) for merge, Pages and [live checks](https://github.com/stemboticacontact/STEMBotica/actions/runs/50892049363). Authentication and recovery remain gated pending backend integration.

## 2026-12-21 · PUBLIC-UI · Codex Cloud

- `ui/public-polish` from `eab4405`, implementation `6172a8e`. Grouped catalogue search, gated cart visibility, linked contextual enquiries, added clipboard fallback, restored catalogue position, and refined policies, focus states, contrast and recovery UI. No changes to service release approvals, authorisation, payment or dashboard logic.
- Passed lint, unit tests, initial Pages build and link scan. Verified keyboard search, contextual enquiries, copy fallback, Back and breadcrumb returns, broken product image fallback and sandbox cart visibility locally. Corrected heading and landmark issues after accessibility scans.
- [PR #53](https://github.com/stemboticacontact/STEMBotica/pull/53) records final regression results, deployment and [live browser checks](https://github.com/stemboticacontact/STEMBotica/actions/runs/50838040282).

## 2026-12-21 · CONTACT-SUPPORT · Codex Cloud

- `feat/contact-support` from `0cc8bb9`, implementation `596c86c`. Centralised the official email in site configuration and linked it from the footer, policies and Contact. Combined five enquiry types, direct school routing, preview, draft links, copy fallback and seven FAQs. No messages are submitted by the website.
- Passed lint, TypeScript, 18 unit tests, production export, 35-page link scan and 13-route smoke checks. Only the official support email appeared in exported HTML. Chromium verified all six categories, field visibility, validation, decoded drafts, editing, clipboard fallback, policies and school routing at 320/390/768/1024/1440. Axe found no violations in the main content and preview at 320/768/1024/1440. No test messages were sent.
- [PR #52](https://github.com/stemboticacontact/STEMBotica/pull/52) records deployment and [public Chrome checks](https://github.com/stemboticacontact/STEMBotica/actions/runs/50769574158).

## 2026-12-21 · WORKSHOP-PHOTOS · Codex Cloud

- `refine/workshop-photos` from `4e7f1ab`, implementation `5748ff7`. Replaced the About hero and social preview with a student circuit activity and the seated educator with a standing instructor. Restored the About school panel and For Schools hero from approved originals without added blur. Removed obsolete photo assets and updated site-wide selection guidance.
- Lint, 18 unit tests, production build, desktop and mobile visual review and retired file/reference scan passed. [PR #51](https://github.com/stemboticacontact/STEMBotica/pull/51) tracks responsive browser results, deployment and [verification of the live pages and image files](https://github.com/stemboticacontact/STEMBotica/actions/runs/50766878600).

## 2026-12-21 · ABOUT-REFINEMENTS · Codex Cloud

- `refine/about-experiment` from `05bcdf1`, implementation `315bc39`. Revised About copy, approved workshop photography and simulation screenshot. Added a six-skill row, guided parking controls and reset. Preserved the mission, vision, SVG illustrations, shared header and footer.
- Local checks passed for lint, 18 unit tests, TypeScript, Pages export, 35-page link scan and 13-route smoke coverage. Chromium covered all five stages, skipped steps, keyboard controls, threshold equality, reset values, responsive layout and links at 320/390/768/1024/1440. Axe checked the main content in Observe and Improve at 320/768/1440.
- [PR #50](https://github.com/stemboticacontact/STEMBotica/pull/50) tracks Pages deployment and [live browser checks](https://github.com/stemboticacontact/STEMBotica/actions/runs/50763590483).

## 2026-12-20 · ABOUT-ROOTS · Codex Cloud

- `feat/about-roots` from `3c4bef1`, implementation `ab28710`. Rebuilt the About route with five approved photos, original SVG illustrations, a five-step visual parking experiment and links to courses, school programmes, kits and Contact. Removed regional and delivery claims and the address block. Shared navigation, footer and other pages are unchanged.
- Passed lint, TypeScript, Pages build, 18 unit tests, 35-page link scan and 13-route smoke tests. Chromium checks at 320/390/768/1024/1440 covered images, stage layout, all five buttons, slider keyboard controls, threshold equality and frequency changes. Axe checks on main content passed in Observe and Improve at 320/768/1440.
- [PR #49](https://github.com/stemboticacontact/STEMBotica/pull/49) records deployment and [public browser verification](https://github.com/stemboticacontact/STEMBotica/actions/runs/50663458708).

## 2026-12-20 · SCHOOL-PHOTOS · Codex Cloud

- `ui/school-photos` from `156f737`, implementation `bc7c98e`. Replaced the For Schools hero and first two gallery entries with approved WebP workshop images, removed identifying details and updated alt text. Kept the remaining gallery order, demo photograph and interface unchanged.
- Passed lint, type check, Pages build, 18 unit tests, 35-page link scan, 13-route smoke checks, school interactions at 320/390/768/1024/1440 px and accessibility checks at 320 and 1440. Verified the new hero source and full gallery sequence.
- [PR #48](https://github.com/stemboticacontact/STEMBotica/pull/48) records the release and [live verification](https://github.com/stemboticacontact/STEMBotica/actions/runs/50661355073).

## 2026-12-20 · SCHOOL-WORKSHOPS · Codex Cloud

- `refine/school-workshops` from `da8b51c`, implementation `0b88833`. Added a hands-on hero and six distinct gallery photos from the approved collection with identifying details obscured. Updated ERP and LMS copy, enquiry next steps and optional workshop preferences.
- Passed lint, TypeScript, Pages build, 18 unit tests, 35-page link scan, 13-route regression checks and Chromium at 320/390/768/1024/1440 px. Verified gallery sequence, both demo links, blank and deselected preferences, rejection of past dates, current and future dates in the WhatsApp draft and local dates in two time zones. Axe checks passed on the page, expanded form and gallery at 320 and 1440. No message sent.
- [PR #47](https://github.com/stemboticacontact/STEMBotica/pull/47) tracks merge, Pages release and [live browser checks](https://github.com/stemboticacontact/STEMBotica/actions/runs/50659600856).

## 2026-12-20 · SCHOOL-PROGRAMMES · Codex Cloud

- `feat/school-programmes` from `e1d8fcb`, implementation `dd7f12b`. Replaced the public school page with programme information, six publication-approved workshop photos cropped to exclude identifying school details, a keyboard-accessible gallery, demo links and an editable WhatsApp enquiry draft. No backend submissions or account changes.
- Passed lint, TypeScript, Pages build, 18 tests, link scan of 35 exported pages and smoke checks across 13 routes. Verified gallery, form validation, multi-selection and draft destination without sending at 320, 390, 768, 1024 and 1440 px. Axe checks on main content and open gallery at 320 and 1440 reported no violations.
- [PR #46](https://github.com/stemboticacontact/STEMBotica/pull/46) tracks merge and Pages deployment with [live browser verification](https://github.com/stemboticacontact/STEMBotica/actions/runs/50607780681).

## 2026-12-20 · KITS-BUNDLES · Codex Cloud

- `feat/stem-kits` from `e243808`, implementation `deabf8d`. Four existing kits, responsive catalogue, product details, reciprocal course links, explicit optional bundles and public QR guides. No new products or price claims. Ordering and delivery remain gated pending verified data and services.
- Passed lint, type check, Pages build, 18 tests including eligibility and discounts, 35 exported pages with 81 internal destinations, browser regressions and catalogue interactions at 320/390/768/1440 px. Decoded all four QR targets and checked guide boundaries.
- [PR #45](https://github.com/stemboticacontact/STEMBotica/pull/45) tracks merge and Pages outcome with [live verification](https://github.com/stemboticacontact/STEMBotica/actions/runs/50605024474).

## 2026-12-20 · COURSE-OVERVIEW · Codex Cloud

- Commit 073fdae on feat/course-overviews from b1a05c0 updated the six title slides, public overview pages, challenge and course links, FAQ, search and metadata. Separated public identities from draft curricula and removed public assessment and practical entry points. No changes to slugs or IDs.
- Passed lint, TypeScript, 15 logic tests, Pages export and a 31-page link scan. Local Chromium covered 320–1440 px, video playback, kit visibility, challenge, FAQ, search, breadcrumb filters and demo isolation. Isolated fixtures checked closed, purchasable, active, returning and expired states. Actual LMS, payments and certificate issuance remain unavailable.
- [PR #44](https://github.com/stemboticacontact/STEMBotica/pull/44) tracks Pages deployment and [public Chrome checks](https://github.com/stemboticacontact/STEMBotica/actions/runs/50602530016). The temporary verifier is excluded from the final diff.

## 2026-12-20 · COURSE-TITLES · Codex Cloud

- Based ui/course-titles on 5ce39d5. Commit 395b438 updates six display titles and supporting references, retains search aliases and reuses the catalogue card within the existing featured grid. Course IDs and routes are unchanged.
- Passed lint, TypeScript, 13 logic tests, Pages export and internal link checks. Chromium verified all former titles in both searches, technology queries, six course pages, card parity and responsive behaviour at 320, 390, 768 and 1440 px. Search checks ran at desktop width.
- [PR #43](https://github.com/stemboticacontact/STEMBotica/pull/43) tracks deployment and [live browser checks](https://github.com/stemboticacontact/STEMBotica/actions/runs/50585980486). No permanent workflow changes.

## 2026-12-20 · COURSE-POLISH · Codex Cloud

- Based ui/catalogue-polish on e3c9bac. Commit b154623 updates topics, icons, card-only course pricing, sort visibility, desktop navigation and breadcrumb query handling. The published introductions share one date and have no approved prices.
- Passed lint, TypeScript, 13 logic tests, Pages build, internal link scan, smoke tests and browser checks from 320 to 1440 px. Verified both return paths, legacy Arduino links and button fit. Isolated fixtures covered different dates, price sorting and hidden kit costs.
- [PR #42](https://github.com/stemboticacontact/STEMBotica/pull/42) tracks deployment and [public browser checks](https://github.com/stemboticacontact/STEMBotica/actions/runs/50584994520). No permanent workflow changes.

## 2026-12-20 · COURSE-DIRECTORY · Codex Cloud

- Based ui/course-directory on 00b2dfa. Commit 4719bc8 adds dedicated responsive catalogue cards, published categories, URL-backed filters and sorting. All six introductions were published together in 19891a8. No full-course totals, prices or certificates were approved.
- Passed lint, TypeScript, 13 logic tests, Pages build, internal link scan and browser checks from 320 to 1440 px including search, category intersections, sorting, reload, Back, free lessons and course navigation. Axe flagged the existing orange header wordmark contrast. Branding remains unchanged.
- [PR #41](https://github.com/stemboticacontact/STEMBotica/pull/41) tracks deployment and [live checks](https://github.com/stemboticacontact/STEMBotica/actions/runs/50583867196). The temporary verifier is excluded from the final diff.

## 2026-12-19 · HOME-LIGHT · Codex Cloud

- Based ui/homepage-street-light on 6fbb0f5. Commit 8a14b9f presents only Smart Street Light, preserves the hidden activity code and progress, and removes the FAQ eyebrow.
- Passed lint, TypeScript, 13 logic tests, the Pages export and Chromium checks at 320, 390, 768 and 1440 px. Verified slider persistence and preservation of existing Robot and AI records.
- [PR #40](https://github.com/stemboticacontact/STEMBotica/pull/40) tracks deployment and the [public browser verification run](https://github.com/stemboticacontact/STEMBotica/actions/runs/50481010449).

## 2026-12-19 · HOME-ACTION · Codex Cloud

- Based ui/stem-in-action on 0306543. Implementation 363ed0b places the demonstrations after Flexible Learning, updates the heading and introduction, reduces tab and panel spacing and removes collective completion and reset. Simulation engines and saved progress keys are unchanged.
- Passed locked install, TypeScript, lint, 13 Node tests, Pages export, internal reference scan and smoke tests. Checked all activities at eight viewport widths from 320 to 1440 px, including independent retry and restoration at 390, 768 and 1440 px.
- Direct Pages access returned HTTP 403 in the cloud. The temporary [public Chrome run](https://github.com/stemboticacontact/STEMBotica/actions/runs/50470817274) checks the deployed homepage. See [PR #39](https://github.com/stemboticacontact/STEMBotica/pull/39) for merge and deployment evidence. The production workflow is unchanged.

## 2026-12-19 · LEARN-KITS · Codex Cloud

- Started `feat/challenges-and-kit-guides` from `e921535`. Implementation `e4e852a` adds a tabbed activity registry, local robot interpreter and nearest-neighbour simulation. Retained the original lamp rule and isolated the three activities from course scores.
- Added four guide routes and reviewed six introductions. Use separate course and kit lines with an unchecked add-on. Compatible equipment is allowed. Both practical routes stay available without a kit order. Equivalent outcomes count once. Physical outcomes and final assessment thresholds remain mandatory.
- Checked locked install, lint, TypeScript, 13 Node tests, static Pages build and 1,435 local references across 31 HTML documents. Ran Chromium at 13 widths from 320 to 1920 px, smoke and role regressions, filters, local orders, school seats, practical credit, keyboard/touch, legacy storage, disabled storage and screenshots. Axe flagged the existing orange wordmark on white. Kept brand artwork unchanged and improved breadcrumb contrast.
- Direct public access from the cloud returned HTTP 403. The temporary [read-only verification job](https://github.com/stemboticacontact/STEMBotica/actions/runs/50455984718) runs Chrome on the public release. The release branch contains the job only in an intermediate commit. No production workflow changes. See [PR #38](https://github.com/stemboticacontact/STEMBotica/pull/38) for final build, merge, deployment and live status.
- No production account, payment, delivery, verified assessment or certificate service was enabled. Full curricula, project equivalence, external simulations, product contents and commercial information still require review. See TASKS.md.

## 2026-12-18 · HOME-LEARN · Codex Cloud

- Based `feat/homepage-learning-experience` on `a678e4f`. Implementation `19891a8` updates the Next.js routes and metadata, home and layout components, public lesson and kit views, demo-session links, release data, challenge logic and tests. Removed the language switch, Hindi UI dictionary and unused font dependency.
- Kept existing introductions separate from commercial curriculum and test data. Added active-stage recommendations, search aliases, local challenge progress, sample-only certification, accessible dialogs and disabled measurement hooks. No backend, merchant or company-site changes.
- Ran locked install, lint, type checks, four Node tests, Pages static build, internal export scan (27 HTML files), 320–1920 px Chromium checks at 13 widths, featured layout fixtures from zero through eight, mobile touch, keyboard, disabled storage, six demo roles, sample cart, FAQ and lesson checks. Captured desktop and phone comparisons. Fixed modal focus return, favicon, static kit anchors and label contrast. Automated contrast checks flag the preserved orange brand wordmark, which is logo text.
- The cloud network blocked direct Pages access. A temporary read-only Actions job checks the public build and interactions using Chrome. No change to the permanent Pages workflow. Track merge, deployment and live verification in [PR #37](https://github.com/stemboticacontact/STEMBotica/pull/37). Full course approval, commerce, persistent accounts and verified certificates remain separate.

## 2026-12-16 · Roadmap progression · Codex Cloud

- Clarified what learners do at each stage, from guided fundamentals to designing and testing their own solution. See content/roadmap-learning-progression for checks and rollout.

## 2026-12-16 · Roadmap introduction · Codex Cloud

- Removed “young” from the introduction. The label already read “Your learning roadmap”. See content/age-neutral-roadmap for checks and deployment.

## 2026-12-16 · Roadmap learning outcomes · Codex Cloud

- Replaced project examples with general learning outcomes for both wide and narrow columns. See content/roadmap-learning-outcomes for checks and deployment.

## 2026-12-16 · Roadmap examples · Codex Cloud

- Added examples that adapt to the width of each stage. See content/roadmap-detail for line counts and rollout.

## 2026-12-15 · Short roadmap descriptions · Codex Cloud

- Kept stage names, subheadings and icons. See content/short-roadmap for line counts and deployment.

## 2026-12-15 · Learning roadmap · Codex Cloud

- Replaced subject-specific examples with skill progression and matching icons. See content/roadmap-skills for checks and deployment.

## 2026-12-15 · Roadmap button · Codex Cloud

- Removed only the roadmap catalogue link and its spacing. See remove/roadmap-button for checks and deployment.

## 2026-12-15 · Teaching methods · Codex Cloud

- Added a teaching introduction and six illustrated points, with expandable phone descriptions. See content/teaching-methods for checks and deployment.

## 2026-12-15 · Rover placement · Codex Cloud

- Restored the pre-PR #27 image placement while keeping the points top-aligned. See fix/teaching-photo for verification and deployment.

## 2026-12-15 · Teaching layout · Codex Cloud

- Grouped the points with their course link and top-aligned the square photo. See the ui/teaching-spacing PR for checks and rollout.

## 2026-12-15 · Teaching heading alignment · Codex Cloud

- Left-aligned the heading at every breakpoint. See the ui/left-teaching-heading PR for verification and deployment.

## 2026-12-15 · Teaching heading · Codex Cloud

- Consolidated the section headings and preserved the existing anchor. See the ui/teaching-heading PR for checks and rollout.

## 2026-12-14 · Homepage invitation · Codex Cloud

- Placed FinalCtaSection before HomeFaqSection. See the ui/cta-before-faq PR for verification and rollout.

## 2026-12-14 · Hardware visibility · Codex Cloud

- Added #hardware-steps and exposed the project illustrations on phones. See the fix/mobile-hardware PR for verification and rollout.

## 2026-12-14 · Project gallery removal · Codex Cloud

- Removed ProjectGallery and its homepage reference. See the remove/project-gallery PR for checks and deployment.

## 2026-12-14 · Desktop hardware steps · Codex Cloud

- Added three illustrative WebP assets and a connected desktop sequence. See the ui/desktop-steps PR for checks and deployment.

## 2026-12-14 · Mobile course steps · Codex Cloud

- Combined the three steps into one timeline below 768px. See the ui/mobile-steps PR for comparisons and deployment.

## 2026-12-14 · Mobile learning points · Codex Cloud

- Added an image overlay below 640px. See the ui/mobile-overlay PR for comparisons and rollout.

## 2026-12-14 · Square rover image · Codex Cloud

- Added a 1080px square WebP recreated from the supplied reference. See the ui/square-rover PR for layout checks and rollout.

## 2026-12-14 · Learning outcomes order · Codex Cloud

- Moved ParentOutcomes before FeaturedCourses. See the ui/outcomes-after-steps PR for checks and deployment.

## 2026-12-14 · Homepage order · Codex Cloud

- Moved CourseKitExplainer above FeaturedCourses. See the ui/steps-after-roadmap PR for verification and deployment.

## 2026-12-14 · Learning roadmap · Codex Cloud

- Replaced TrustStrip with LearningRoadmap, preserving the hero anchor. The four stages suggest a route through the catalogue. See the feat/learning-roadmap PR for tests and deployment.

## 2026-12-14 · Course approach · Codex Cloud

- Added five learning points and a scroll reveal with reduced-motion support. See the ui/course-approach PR for verification and rollout.

## 2026-12-14 · Rover columns · Codex Cloud

- Replaced paragraphs with four build steps and kept equal columns across screen sizes. See the ui/rover-columns PR for checks and deployment.

## 2026-12-14 · Rover layout · Codex Cloud

- Aligned the lesson text left and the full image right beneath one heading. Lint, Pages export and five Chromium viewport checks passed. See the ui/rover-alignment PR for deployment.

## 2026-12-14 · HOME-ROVER · Codex Cloud

- Added a generated rover lesson illustration and project copy. Lint, Pages export, image loading and course navigation passed at 320, 390 and 1440 px. See the feat/parent-rover-project PR for rollout.

## 2026-12-14 · Homepage hero learning points · Local Codex

- Replaced the four checklist items in the hero. See the homepage hero PR for build checks and deployment verification.

## 2026-12-14 · Homepage section removal · Codex Cloud

- Removed the learning-benefits section and its component. See the PR for checks and rollout.

## 2026-12-13 · Learning pathway cards · Codex Cloud

- Clarified the projects and linked catalogue categories, tightened mobile spacing, and added a link to the complete catalogue. See the PR for tests and rollout.

## 2026-12-13 · Teaching enquiry UI (SB-013) · Codex Cloud

- Used visible format choices, a details counter, and a clearer WhatsApp handoff in the Contact page enquiry section. See the PR for checks and rollout status.

## 2026-12-11 · Preserve card hover and improve catalogue filters (SB-012) · Codex Cloud

- Restored original course and learning-benefit hover effects with reduced-motion support. Kept the new elevation on the previously static Course + Kit steps. Made active advanced filters visible on mobile and added result announcements and clearer keyboard focus. See the preservation PR for checks and rollout status.

## 2026-12-11 · Featured Courses hover restoration (SB-011) · Codex Cloud

- Restored the earlier Featured Courses hover treatment while retaining reduced-motion support. See the restoration PR for checks and rollout status.

## 2026-12-11 · Card hover refinement (SB-010) · Codex Cloud

- Shared the 4 px lift and 275 ms ease-out transition across course, learning-benefit, and Course + Kit step cards. Touch keeps the resting treatment. Reduced motion uses border emphasis alone. See the card hover PR for checks and rollout status.

## 2026-12-11 · Contact page usability (SB-009) · Codex Cloud

- Made the main WhatsApp action easier to find, added topic-specific message drafts, and clarified the teaching enquiry form and contact details. See the Contact page PR for checks and rollout status.

## 2026-12-11 · Compact shared footer (SB-008) · Codex Cloud

- Reduced the footer padding and gaps between rows and sections. Retained the footer text, links, and social button sizes.
- See the compact footer PR for verification and deployment results.

## 2026-12-11 · Shared workflow setup (SB-001) · Local Codex

- **Scope:** Created the common project rules and handoff documents in [PR #1](https://github.com/stemboticacontact/STEMBotica/pull/1). Updated them to authorize each chat to automatically test, merge, and deploy in-scope website requests. Added PR build and lint verification to the Pages workflow. Existing public README guidance was consolidated. Local LMS databases and test credential files are ignored on the public branch too.
- **Repository inspection:** Published `main` was `9c9311b`, with a [successful Pages run](https://github.com/stemboticacontact/STEMBotica/actions/runs/48573972181). The local `main` was `16d6474`, eight commits ahead of published `main`, with a clean working tree. Its tip matched remote `lms-pilot-hosting`, preserving the pilot and local integration history. `v0.2.0` remains available as a rollback reference.
- **Verification:** Checked documentation links, repository and branch settings, branch scope, and merge compatibility with published `main`. The PR and its checks are the implementation record. Verify the Pages run for the merge SHA and the live storefront after merge.
- **Cloud readiness:** The saved STEMBotica Cloud environment is runnable and configured for this repository on `main`. Its first task should verify write access with its own credential. The separate LMS hosting approval and stable endpoint remain tracked in SB-002.

## 2026-12-10 · Homepage and interior consistency · Local Codex

- **Changes:** Circuit timeline for Course + Kit (`726f664`), tightened sizing (`64319f1`), aligned the eight homepage sections (`79e60ce`), and standardized interior pages (`9c9311b`).
- **Verification:** Compared exported wording, links, and media. Browser-checked 19 routes at five widths, and demo role sign-in and checkout on phone and desktop. Pages deployment and hosted interior routes were verified. The opening image and approved content were preserved.
- **Remaining:** No open implementation issue for this styling change.

## 2026-12-09 to 2026-12-10 · Robotics LMS pilot and hosting preparation · Local Codex

- **Changes:** Created the persistent learner/trainer pilot (`7b12b74`). Verified it over a temporary HTTPS preview with isolated sample accounts. Prepared a Render Blueprint, health endpoint, generated test accounts, and opt-in main sign-in link (`16d6474` on `lms-pilot-hosting`).
- **Verification:** Tested real role authentication, enrollment, a server-scored quiz, persistence across restart and fresh sign-in, restricted trainer access, hosting configuration, and credential rotation. No production learner information or credentials were published.
- **Remaining:** Permanent hosting approval and endpoint verification, then a separate PR for the public sign-in link. See SB-002 and SB-003.

## 2026-12-09 · Storefront and brand updates · Local Codex

- **Changes:** Moved GitHub Pages to tracked source (`87e14bd`), wired the enquiry number, added the six demo workspaces, course and kit previews, school packages, free introductions, assessments and certificates (`524f62a`, `6f76671`, `5052fd0`). Implemented a common demo sign-in and WhatsApp enquiry routing (`671dbf6`).
- **Changes:** Set the official tagline, made social links and the floating WhatsApp button icon-only, removed visible image tags, kept the photo on the opening section after reverting the fixed full-page background, removed grade/age navigation, and simplified the hero kit wording (`950276b`, `60a6aba`, `a2b4a59`, `f6f0535`, `2b3441b`, `f77a7a7`, `e6b7e7c`).
- **Verification:** Tested the six sample roles and representative commerce flows, school seat assignment, quiz retries, and hosted pages. The 35-question assessment rejected 24 correct and granted a preview certificate at 25 correct.
- **Remaining:** Production checkout, school seat entitlements, and real accounts are separate from the released previews.

## Entry format

Add newest entries first. Include **date and task ID**, **origin** (Local Codex or Codex Cloud), **commit/PR and changes**, **checks and results**, **deployment status**, and **remaining issues or next action**. Record which live behavior was verified and link to the deployment run. If status is recorded in the PR after merge, link to that PR.
