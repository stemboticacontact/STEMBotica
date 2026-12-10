# STEMBotica project context

## Confirmed direction

- GitHub is the shared source of truth for both Codex chats. The production site deploys from `main`. A requested website change can proceed automatically through test, PR, merge, and deployment under [AGENTS.md](AGENTS.md).
- **STEMBotica Learn** is the course storefront and learning portal. It complements the [STEMBotica company site](https://www.stembotica.co.in/). The current course portal is published at [GitHub Pages](https://stemboticacontact.github.io/STEMBotica/). See [Deployment](DEPLOYMENT.md) for hosting and branch responsibilities.
- The official tagline is **From Roots to Rockets**. Preserve the existing mascot and wordmark, forest green, warm ivory, and orange palette, and established Poppins typography with Devanagari support.
- The homepage uses the existing workshop image as the background of its opening section only. Home and the logo lead to the same homepage. Preserve the rest of the approved imagery and copy in visual-only tasks. Visible “AI-generated” image tags and the “From ideas to inventions” caption were removed. Keep meaningful image alt text and avoid presenting concept images as actual learner work.
- The Course + Kit section uses a compact, circuit-connected three-step layout on desktop and stacked cards on mobile. The homepage and interior pages share heading scales, card styling, and responsive spacing.
- The footer and Contact page use icon-only Instagram, YouTube, LinkedIn, and X links with accessible names. Use the official URLs in `src/data/site.ts`. The floating WhatsApp logo opens the business enquiry number **+91 95205 59669**. Course, teaching-format, and school enquiries use WhatsApp.
- Learning materials are independent of school grade and age range. Recommend by topic, experience or prerequisites, difficulty, and kit availability. Keep the distinction between **Course Only**, **Course + Kit**, and standalone kits where applicable. The homepage badge says “Hands-on kits”.
- One sign-in experience should route people to the dashboard associated with their account. Student, Parent, Trainer, School Admin, Platform Admin, and Super Admin previews are currently available through public demo credentials and sample data. Actual access decisions for real accounts must be enforced by the backend.
- The intended product supports individual online course purchases, standalone kits, course-and-kit bundles, and school packages with learner seats, with payments on the website. Schools should be able to allocate seats and track their own learners. Learners should be able to enquire about live classes, workshops, and other teaching formats.
- Courses should offer a free public introduction. Each module has five MCQs. The final has about 35 questions, requires at least 70% for a certificate, and allows multiple attempts. Shared course previews currently use 35 questions and require at least 25 correct answers after completing the module checks.

## Current system and boundaries

- `main` is the Next.js 15 App Router / TypeScript / Tailwind CSS static export. Course, kit, contact, and localized content live under `src/data/`. Shared card and type sizes live in `src/lib/siteStyles.ts`.
- Checkout, school seat assignments, assessments, and certificates on the public site are previews. Orders, seats, and assessment progress are browser-local. Public prices are indicative. No real payment, shipment, or entitlement occurs through the preview flow.
- The separate [`lms-pilot-hosting` branch](https://github.com/stemboticacontact/STEMBotica/tree/lms-pilot-hosting) contains a Node/SQLite **Intro to Robotics** pilot. It has learner and trainer accounts, one interactive rover lesson, a server-graded five-question quiz, persistent progress, and an assigned-learner roster. Its manually provisioned pilot accounts and progress are separate from the browser demos. This branch has not been merged into `main`.
- The prior temporary HTTPS test verified both roles. Treat its address as ephemeral. Permanent hosting and a production sign-in link remain pending.
- Approved public behavior and deployment history are recorded in [Changelog](CHANGELOG.md) and [Development log](DEVELOPMENT_LOG.md).

## Proposed or unresolved

- Render with a persistent SQLite disk is a prepared deployment option, pending hosting account and recurring-cost approval. The public sign-in page should link to a verified, stable HTTPS LMS address after deployment. A custom learning subdomain is a separate DNS decision.
- Razorpay is the proposed gateway. Merchant activation, final retail and school prices, shipping and refunds, and paid enrollment rules are unresolved. Existing displayed prices and sample school rates are not approval to take payment.
- Production school invitations and cross-device seat management, guardian-linked access, broader role permissions, verifiable certificates, and course content review remain work items. See [Tasks](TASKS.md) for status and dependencies.
