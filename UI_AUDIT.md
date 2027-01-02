# Part 8.9A frontend audit

Baseline `f88f125`. Scope includes the public export and the existing development-only purchase, student and administrator previews. Commercial and authentication checks use fictional records. This checklist records design and usability decisions. The pull request records browser, release and access-gate results.

| Area | Reviewed | Decision |
| --- | --- | --- |
| Homepage | Header, navigation, featured courses, roadmap, teaching sections, interactive street light and FAQ | Keep the published sections and challenge. Use a consistent dialog header, clearer focus and slightly lighter FAQ rows. |
| Course catalogue | Search, categories, selected state, filters, results and empty state | Visually group filter fields. Give Courses and Kits matching controls and clearer field boundaries. |
| Course detail | Overview video, approved metadata, curriculum, hardware options and related links | Give practical course facts a visual boundary and preserve the overview and approved contents. |
| Kit catalogue | Kit search, filters, availability and listing navigation | Use the same filter treatment as Courses. Keep applicable filters and ordering restrictions. |
| Kit detail and guide | Product imagery, included components, compatibility, kit guide, QR code and support | Improve the reading measure and guide-link hierarchy. Keep existing assembly and procurement information. |
| For Schools | Programmes, gallery, demo selection, form and draft review | Align enquiry controls with Contact. Keep the approved photographs, programmes and preferred workshop fields. |
| About | Story, illustrations, parking experiment and learning environments | The signature illustrations and interactive walkthrough already establish a clear hierarchy. Keep them. |
| Contact and support | Topic switching, email and WhatsApp, copy controls, validation and draft review | Align enquiry fields with Schools and account forms. Keep contextual fields and draft delivery. |
| FAQs and policies | Keyboard access, expanded states, supporting links and draft notices | Give shared accordions a stronger keyboard outline and tighter mobile gutters. Keep answers and policy notices. |
| Sign-in, registration and recovery | Account choices, password controls, verification and release gates | Share the field style and improve password visibility affordance. Keep the approved form structure and states. |
| Cart and checkout | Cart lines, totals, validation, shipping, coupons and checkout review | Put the result controls immediately after their trigger. Focus the new heading and distinguish the selected shipping option. |
| Confirmation and order details | Payment states, next actions, shipment and receipt | Keep the order summary and independent delivery flow. Apply shared actions and payment indicators. |
| Student dashboard and My Courses | Resume, tabs, course progress, expired access and support | Use the shared purchase action color. Keep the learning-first dashboard and personal/school distinctions. |
| Lesson player | Video, overview, curriculum, next action, mobile focus and resources | Put mobile curriculum above the lesson and close it on navigation. Keep desktop curriculum in reach as the lesson scrolls. Treat playback buffering separately from a paused video. |
| Assessments and progress | Question navigation, answer selection, feedback, submission and completion | Strengthen the selected answer and keyboard focus. Announce question position and use the common dialog. Keep scoring and eligibility rules. |
| Certificates | Eligible, pending, issued and empty states | Distinguish issuance states using shared status badges. Keep the existing sample certificate artwork. |
| My Orders and renewal | Order list, expiry comparison, receipt, trial payment and access restrictions | Reduce vertical stacking on phones. Give amounts and payment state clearer positions and keep the 12-month calculation. |
| School workspace | Dashboard, directory, reports, enrolments, certificates and bulk actions | Align field, action and status styling. Give bulk actions a clear boundary below filters and keep all school-scoped workflows. |
| Platform administration | Account management, onboarding, enrolments and permissions | Use one dialog shell with native keyboard handling and focus return. Keep preview scope and permissions. |
| Course management | Listing, curriculum ordering, assessment work and publication | Reuse the administrative field and dialog treatment. Keep module and lesson ordering and role checks. |
| Platform operations | Inventory, order and payment states, exports, staff and audit | Use shared payment badges. Stripe report rows and retain the first column while scrolling across wide data. |
| Access, empty and error states | Public gates, dashboard fallback, cart and order states, validation and retries | Keep the existing empty and recovery actions. Standardize visible field invalid states and dialog focus. |

Fictional previews exercise UI decisions and independent state transitions. Verification of identity, settlements, official invoices, fulfilment, real entitlements and certificate issuance remains backend work. Curriculum-dependent publication and final certificate artwork remain separate approvals.
