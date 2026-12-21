# STEMBotica project context

## Confirmed direction

- GitHub is the shared source of truth for both Codex chats. The production site deploys from `main`. A requested website change can proceed automatically through test, PR, merge, and deployment under [AGENTS.md](AGENTS.md).
- **STEMBotica Learn** is the course storefront and learning portal. It complements the [STEMBotica company site](https://www.stembotica.co.in/). The current course portal is published at [GitHub Pages](https://stemboticacontact.github.io/STEMBotica/). See [Deployment](DEPLOYMENT.md) for hosting and branch responsibilities.
- The official tagline is **From Roots to Rockets**. Preserve the existing mascot and wordmark, forest green, warm ivory, and orange palette, and established Poppins typography.
- Featured Courses and the course directory share CatalogueCard. Preserve the homepage grid and mobile visibility rules. Change display titles in `courseIdentity.ts` without changing IDs or slugs. Retain previous titles and technology terms in catalogue.ts for both search interfaces.
- The course directory uses published introductions and their primary and additional categories. Set listedOn to the first public listing date (YYYY-MM-DD). Show Newest only for distinct listing dates and break ties by title. Group Arduino under Electronics while preserving Arduino search and legacy links. Carry the catalogue query through course links and back via the Courses breadcrumb. Supply approved full-course duration, project totals and certificate eligibility separately in fullCourse. Never reuse introductory lesson metadata for these fields. Keep prices and certificates behind the release controls and show optional kit pricing only on individual course pages when comparing courses. Course cards show only approved course prices.
- The homepage uses the existing workshop image as the background of its opening section only. Home and the logo lead to the same homepage. Preserve the rest of the approved imagery and copy in visual-only tasks. Visible “AI-generated” image tags and the “From ideas to inventions” caption were removed. Keep meaningful image alt text and avoid presenting concept images as actual learner work.
- The Flexible Learning section (“One Course. Two Ways to Build.”) uses a compact, circuit-connected three-step layout on desktop and stacked cards on mobile. The homepage and interior pages share heading scales, card styling, and responsive spacing.
- The footer and Contact page use icon-only Instagram, YouTube, LinkedIn, and X links with accessible names. Use the official URLs in `src/data/site.ts`. The floating WhatsApp logo opens the business enquiry number **+91 95205 59669**. Course, teaching-format, and school enquiries use WhatsApp.
- Learning materials are independent of school grade and age range. Recommend by topic, experience or prerequisites, difficulty, and kit availability. Classify projects by equipment requirements. The homepage badge says “Hands-on STEM Learning”.
- One sign-in experience should route people to the dashboard associated with their account. Student, Parent, Trainer, School Admin, Platform Admin, and Super Admin previews are currently available through public demo credentials and sample data. Actual access decisions for real accounts must be enforced by the backend.
- The intended product supports individual online course purchases, standalone kits, course-and-kit bundles, and school packages with learner seats, with payments on the website. Schools should be able to allocate seats and track their own learners. Learners should be able to enquire about live classes, workshops, and other teaching formats.
- The public course route has one overview video for visitors and enrolled students. The hero links to the Smart Street Light challenge. Cards link to `#overview`. Do not publish quizzes, practical tutorials, assessment keys or learning materials through Pages. Enrolment includes both teaching methods wherever available. Default access is 12 months from enrolment.

- Present STEMBotica Learn as a complete STEM learning platform with a polished public pre-launch homepage. Keep the detailed four-column footer, existing workshop and rover photographs, project cards, teaching points and circuit illustrations. The interface and written material are English only. Initial video teaching is in Hinglish, mentioned on the homepage only in the language FAQ.
- The four-stage roadmap connects Foundation, Explorer, Creator and Innovator to appropriate published material. Featured cards adapt to the number of public introductions. Place “Experience STEM in Action” between “One Course. Two Ways to Build.” and “How we teach at STEMBotica”. Feature Smart Street Light as the sole homepage experiment. Keep the Robot and AI implementations and their saved progress for future use. The street-light slider state is saved locally and grants no course credit. The certificate section demonstrates eligibility and shows a watermarked illustration only.
- Commercial launch requires platform readiness and approved course data. Public pages currently list the modules and selected lessons from six published videos. Full curricula, lesson times, course totals, eligibility, prices, inventory and fulfilment require approval. Show an enquiry link while orders are closed.

## Course access and practicals

- Maintain one course per educational offering. Enrolment includes all available lessons, virtual practicals, hardware tutorials, project resources and assessments. Buying equipment never unlocks a lesson. Offer a virtual practical wherever it can demonstrate the outcome. Always permit existing compatible parts. Do not collect a component ownership checklist.
- Distinguish digital learning (**No Hardware Needed**), equivalent routes (**Hardware Optional**) and compulsory physical work (**Hardware Required**). Explain the equipment and reason before enrolment. A physical outcome requires equipment, never a purchase from STEMBotica. The light and rover rules can be tested virtually. Lamp assembly and live IoT measurements need physical equipment. These labels describe introductory projects pending full curriculum review.
- A kit can be ordered separately, including after enrolment, once commerce is enabled. Standalone hardware and STEM activities may have zero courses. Multiple courses can share a kit and courses can support several kits. Preview orders separate enrolment, payment simulation and physical fulfilment. One kit is enough for multiple matching courses unless the user increases quantity. No active bundle discounts.
- Count each required outcome once. Equivalent practical routes carry equal credit. Require compulsory physical outcomes, all module checks and at least 25/35 on the final. Optional demonstrations and purchases do not affect eligibility. Demo self-reports and browser scores cannot issue credentials.

## Updating the static catalogue

1. Maintain IDs, titles and slugs in `src/data/courseIdentity.ts` and listings in `src/data/catalogue.ts`. Configure `accessMonths`, `fullCourse` and `publishedPrice` only with approved values. Maintain public projects, outcomes, related IDs in progression order, FAQs and module headers in `src/data/courseOutlines.ts`. Each module supports multiple lesson headers with a title, type and optional approved duration. Keep the video and poster filenames aligned with the slug.
2. Add physical products in `src/data/kits.ts` with a unique ID and slug, type, category, project image, contents, additional equipment and availability. Independent products need no course link. Configure base equipment explicitly. Sample prices are separate from approved public prices. Never infer a kit price from a bundle.
3. Map kit IDs once in the course's `compatibleKitIds`, use a subset for `recommendedKitIds` and separate `expansionKitIds`. Repeat a kit ID on other compatible courses. Reverse links are derived. Validation runs at build. Published guides and sample prices do not authorise sales.
4. Keep private assets and tutorials on an authenticated learning service. Prototype materials in courses.ts, assessments.ts and practicals.ts are public repository examples only. Do not add real restricted content to the public repository or import those examples at runtime in the storefront.
5. Activity components live in `src/components/home/challenges/`. `Challenge.tsx` renders the homepage experiment. Preserve the versioned progress records when changing which activities appear.

### About STEMBotica

Keep the story, mission and learning environments in `src/app/about/page.tsx`. Use approved workshop photos. Never reuse the retired `practical.webp` hero or its source photo, including in social previews. Keep contact details in the footer and Contact page. `Journey.tsx` draws the five-stage Roots to Rockets sequence as inline SVG with a vertical mobile layout. `Parking.tsx` illustrates Smart Parking Alert using a signal-flow diagram. It models a visual buzzer warning at or below the selected distance. The sliders illustrate distance and frequency without emitting sound or needing a kit.

The About experiment allows direct step selection and sequential navigation. Only steps previously opened count as visited. Start Again clears history and resets obstacle distance to 85 cm, warning distance to 45 cm and pitch to 1000 Hz. The skills list follows the experiment. The At Home panel uses a screenshot of the site's own Smart Street Light simulation. The hero shows two students wiring a circuit. Use distinct photos for the school panel, story and kit close-up.

### School programmes

Maintain school services, FAQs, timeline and photo selections in `src/app/for-schools/content.ts`. Services also populate the enquiry form. Use only publication-approved WebP photos in `public/images/schools`. Check the entire published file for personal records, sensitive screen details and metadata before commit, including areas outside thumbnail crops. Keep private originals off GitHub.

Use distinct photographs for the hero, workshop invitation and gallery. Sequence gallery photos from hands-on activity through instruction, experimentation, a powered project, participation and group work. Across the site, leave school logos and names naturally visible in approved photographs without adding blur. Select photos of students or standing trainers. Exclude seated trainers.

Both workshop links preselect Demo Workshop at `#school-enquiry`. Only include the optional topic and preferred date in the draft when Demo Workshop is selected. Accept today or later using the visitor’s local calendar. A date preference does not reserve a workshop. Show the draft before handing off to the official WhatsApp contact. Never claim submission or send automatically. Confirm workshop arrangements and pricing individually. Keep school accounts, seat allocation and institutional checkout outside this public page.

### Kit publishing

Use `additionalCategories`, `technologies`, `gallery`, `giftOptions`, `delivery`, `returns` and `faq` on kit records as applicable. Key `quantities` by exact component name and omit unconfirmed counts. Components & Accessories remain inactive. Keep project illustrations labelled until product photos are approved. Filters derive from public records.

Add public orientation text by kit ID to `src/data/kitGuides.ts`. Check safety and board variants before publishing. Keep private tutorials out of these files. Downloadable QR codes use `siteConfig.subdomainUrl` and the permanent kit slug. Scan them against the deployed site before printing. Preserve these destinations after discontinuation.

## Current system and boundaries

- `main` is the Next.js 15 App Router / TypeScript / Tailwind CSS static export. Course, kit, contact, and English interface content live under `src/data/`. Shared card and type sizes live in `src/lib/siteStyles.ts`.
- Checkout and school seats are browser-local simulations. Demo accounts, sample orders and component purchases never establish enrolment. Keep demo prices separate from the public catalogue and keep protected material off Pages.
- The separate [`lms-pilot-hosting` branch](https://github.com/stemboticacontact/STEMBotica/tree/lms-pilot-hosting) contains a Node/SQLite **Intro to Robotics** pilot. It has learner and trainer accounts, one interactive rover lesson, a server-graded five-question quiz, persistent progress, and an assigned-learner roster. Its manually provisioned pilot accounts and progress are separate from the browser demos. This branch has not been merged into `main`.
- The prior temporary HTTPS test verified both roles. Treat its address as ephemeral. Permanent hosting and a production sign-in link remain pending.
- Approved public behavior and deployment history are recorded in [Changelog](CHANGELOG.md) and [Development log](DEVELOPMENT_LOG.md).

- Edit public lesson status, search, equipment, stage mappings and featured order in `src/data/catalogue.ts`. The underlying sample records stay in `courses.ts` and `kits.ts`. Configure release gates and announcements in `src/data/release.ts`, hero and sample content in `src/data/home.ts`, and activities in `src/components/home/Challenge.tsx`. Changing public content requires a reviewed deployment. Measurement hooks have no active provider.
- The existing demo session exposes the sample course, assessment and cart tools separately. Never use browser flags as authorisation or proof of course completion.

## Proposed or unresolved

- Render with a persistent SQLite disk is a prepared deployment option, pending hosting account and recurring-cost approval. The public sign-in page should link to a verified, stable HTTPS LMS address after deployment. A custom learning subdomain is a separate DNS decision.
- Razorpay is the proposed gateway. Merchant activation, final retail and school prices, shipping and refunds, and paid enrollment rules are unresolved. Existing displayed prices and sample school rates are not approval to take payment.
- Production school invitations and cross-device seat management, guardian-linked access, broader role permissions, verifiable certificates, and course content review remain work items. See [Tasks](TASKS.md) for status and dependencies.
