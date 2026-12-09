# STEMBotica Learn (`learn.stembotica.co.in`)

Frontend-only Next.js (App Router + TypeScript + Tailwind CSS) web application for **STEMBotica** — online, project-based courses in Robotics, IoT, Arduino, Python Coding, and AI for Class 4–12 students, with optional physical hardware kits delivered home.

> **Important:** This is a **frontend UI prototype only**. All prices, ratings, student counts, testimonials, school names, and contact numbers are clearly marked **PLACEHOLDER DATA**. No real authentication, payments, or backend database logic is included.

---

## 1. Quick Start

```bash
# Install dependencies
npm install

# Run development server (http://localhost:3000)
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run ESLint
npm run lint
```

---

## 2. Editing Content Without Touching Components

All content lives in `src/data/`:

- **`src/data/courses.ts`**: Edit the 6 sample courses, syllabus modules/lessons, kit contents, project lists, trainer info, and placeholder prices/ratings.
- **`src/data/kits.ts`**: Edit standalone kits and Course + Kit bundles.
- **`src/data/faqs.ts`**: Edit Home page FAQ accordion questions & answers.
- **`src/data/testimonials.ts`**: Replace placeholder parent/student/teacher quotes.
- **`src/data/schools.ts`**: Replace partner school placeholders and sample batch codes (`SCHOOL20`, `STEM10`).
- **`src/data/site.ts`**: Update contact phone, email, Muradnagar/Ghaziabad address, social URLs, and `[WhatsApp number]`.
- **`src/data/locales/en.ts` & `src/data/locales/hi.ts`**: Expand English and Hindi (Devanagari) UI strings.

### Replacing the Logo
- Update **`src/components/layout/BrandLogo.tsx`** and/or replace `public/images/stembotica-logo.png`.

---

## 3. TODO Integration Points

Search for `TODO:` across `src/` to wire live services later:

1. **Razorpay Checkout**: `src/components/commerce/CheckoutClient.tsx` (`// TODO: integrate Razorpay payment here`)
2. **Authentication & Course LMS Platform**: `src/components/commerce/AuthClient.tsx` and `src/components/commerce/DashboardClient.tsx` (`// TODO: connect to the course platform / auth later`)
3. **Coupon / Batch Code Validation**: `src/context/AppContext.tsx` (`MOCK_COUPONS`)
4. **School Batch & Contact Forms**: `src/components/schools/SchoolBatchForm.tsx` and `src/components/contact/ContactForm.tsx`
5. **Google Analytics (GA4) & Meta Pixel**: `src/components/analytics/AnalyticsPlaceholders.tsx`
6. **WhatsApp Number**: `src/data/site.ts` (`whatsappNumberPlaceholder`)

---

## 4. Deploying to `learn.stembotica.co.in` (Vercel or Netlify)

This project is isolated from the main company website (`https://stembotica.co.in`) and links back to it from the header utility bar and footer.

- **Vercel**: Connect this repository, keep framework preset as **Next.js**, then add `learn.stembotica.co.in` under *Project Settings → Domains* and point a `CNAME` record (`learn` → `cname.vercel-dns.com`).
- **Netlify**: Connect this repository with Next.js runtime enabled (`npm run build`), then add `learn.stembotica.co.in` under *Domain Management* and point the `learn` `CNAME` record.

## Version 0.2.0 — UI/UX refresh
- Forest green, warm ivory and orange visual identity, with the original logo preserved.
- AI-generated hero and project concept imagery (not actual student photography), compressed as WebP.
- Class-based learning pathways, illustrated course cards and project gallery; sample social proof removed.
- All previous institutional name references removed from current source and public UI; original versions remain in Git history.
- Static export: `NEXT_PUBLIC_BASE_PATH=/STEMBotica npm run build`. GitHub Pages deploys the export on main.
- The platform remains a preview: prices, learning content, login, payments and enquiry submission are not production services.
- Visual smoke test: install Python Playwright and Chromium, serve the export at /STEMBotica/ and run `python scripts/smoke.py`.
