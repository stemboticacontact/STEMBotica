import { EmailLink } from "@/components/contact/EmailLink";
import { siteStyles } from "@/lib/siteStyles";
import type { Metadata } from "next";
import { Breadcrumb } from "@/components/ui/Breadcrumb";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Template Terms and Conditions for STEMBotica Learn (learn.stembotica.co.in).",
};

export default function TermsPage() {
  return (
    <article className={`${siteStyles.spacing} mx-auto max-w-4xl px-4 sm:px-6 lg:px-8`}>
      <Breadcrumb items={[{ label: "Legal" }, { label: "Terms & Conditions" }]} />
      <div className="rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs font-medium text-amber-900">
        TEMPLATE NOTICE: Placeholder legal text — please have these terms reviewed before launch.
      </div>
      <h1 className={`${siteStyles.pageTitle} mt-5 text-slate-900`}>
        Terms &amp; Conditions
      </h1>
      <p className="mt-2 text-sm text-slate-500">Last updated: [Add Date]</p>

      <div className="mt-6 space-y-6 text-sm leading-relaxed text-slate-700 sm:text-base">
        <section>
          <h2 className={`${siteStyles.cardHeading} text-slate-900`}>1. Platform Scope</h2>
          <p className="mt-2">
            These Terms govern your use of <strong>learn.stembotica.co.in</strong>, operated by
            STEMBotica (Muradnagar, Ghaziabad, India). School learners may use courses under parent or school supervision.
          </p>
        </section>

        <section>
          <h2 className={`${siteStyles.cardHeading} text-slate-900`}>
            2. Enrolment &amp; Hardware Kits
          </h2>
          <p className="mt-2">
            [Add real content here] — Enrolments grant access to digital course content for the
            specified validity period. Hardware kits are intended for educational 5V low-voltage
            learning only and must be used with adult guidance for younger students.
          </p>
        </section>

        <section>
          <h2 className={`${siteStyles.cardHeading} text-slate-900`}>
            3. Intellectual Property
          </h2>
          <p className="mt-2">
            [Add real content here] — All lesson videos, PDFs, wiring guides, and code templates
            belong to STEMBotica and are licensed for single-student or approved school-batch use.
          </p>
        </section>
      </div>
      <p className="mt-6 text-sm">Questions about these terms? Email <EmailLink />.</p>
    </article>
  );
}
