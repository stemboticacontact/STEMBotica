# STEMBotica Learn

STEMBotica's course storefront for Robotics, IoT, Arduino, Python Coding, and AI, with hardware kits, course bundles, and school package previews. The public site is a static Next.js App Router application built with TypeScript and Tailwind CSS. [Open STEMBotica Learn](https://stemboticacontact.github.io/STEMBotica/)

## Quick start

```sh
npm ci
npm run dev
npm run lint
```

Open the local address printed by the development server. See [Deployment](DEPLOYMENT.md) for the Pages-mode build and export checks.

## Where to make changes

- Courses, kits, and FAQs: `src/data/courses.ts`, `src/data/kits.ts`, and `src/data/faqs.ts`.
- Brand, enquiries, and social profiles: `src/data/site.ts` and `src/components/layout/BrandLogo.tsx`.
- English and Hindi interface strings: `src/data/locales/`.
- Shared typography and card sizing: `src/lib/siteStyles.ts`.

## Shared project documentation

Start with the [development rules](AGENTS.md). [Project context](PROJECT_CONTEXT.md) records approved branding, requirements, and preview limitations. [Tasks](TASKS.md) and the [development log](DEVELOPMENT_LOG.md) coordinate work between chats. The [changelog](CHANGELOG.md) records visitor-facing releases. [Deployment](DEPLOYMENT.md) covers public hosting and the separate LMS pilot.
