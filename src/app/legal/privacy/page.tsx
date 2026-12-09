import type { Metadata } from "next";
import { ShieldAlert } from "lucide-react";
import { Breadcrumb } from "@/components/ui/Breadcrumb";

export const metadata: Metadata = {
  title: "Privacy Policy & Parental Consent",
  description:
    "Template Privacy Policy including Parental Consent guidelines for students on learn.stembotica.co.in.",
};

export default function PrivacyPage() {
  return (
    <article className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumb items={[{ label: "Legal" }, { label: "Privacy Policy" }]} />
      <div className="rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs font-medium text-amber-900">
        TEMPLATE NOTICE: Placeholder privacy &amp; parental consent text — to be reviewed by you
        and legal counsel before collecting real student/parent data.
      </div>
      <h1 className="mt-5 font-heading text-3xl font-bold text-slate-900">
        Privacy Policy
      </h1>
      <p className="mt-2 text-sm text-slate-500">Last updated: [Add Date]</p>

      <div className="mt-6 space-y-6 text-sm leading-relaxed text-slate-700 sm:text-base">
        <section>
          <h2 className="font-heading text-lg font-bold text-slate-900">
            1. Information We Collect
          </h2>
          <p className="mt-2">
            [Add real content here] — When a parent, guardian, or school purchases a course or
            kit, we collect contact details, shipping address, and the student&apos;s name/class for
            course access and certificate generation.
          </p>
        </section>

        {/* Dedicated Parental Consent Section */}
        <section className="rounded-2xl border border-[#A8C6B0] bg-[#EAF0E9] p-6">
          <div className="flex items-start gap-3">
            <ShieldAlert className="mt-0.5 h-6 w-6 shrink-0 text-[#183D35]" aria-hidden="true" />
            <div>
              <h2 className="font-heading text-lg font-bold text-[#183D35]">
                2. Children&apos;s Data &amp; Parental Consent (Placeholder — Review Required)
              </h2>
              <p className="mt-2 text-sm text-slate-700">
                STEMBotica serves school students aged 9–17 (Class 4 to 12). Under applicable Indian
                data protection laws (including the Digital Personal Data Protection Act),
                verifiable parental or guardian consent is required before creating an account or
                processing personal data of minors.
              </p>
              <ul className="mt-3 list-disc list-inside space-y-1.5 text-sm text-slate-700">
                <li>
                  Accounts and purchases for learners under 18 must be initiated or approved by a
                  parent/guardian or authorized school coordinator.
                </li>
                <li>
                  We do not serve behavioral advertising to children&apos;s profiles. [Verify analytics
                  settings before enabling Meta Pixel / GA4.]
                </li>
                <li>
                  Parents can request access, correction, or deletion of their child&apos;s profile
                  at any time by contacting [Add privacy contact email].
                </li>
              </ul>
            </div>
          </div>
        </section>

        <section>
          <h2 className="font-heading text-lg font-bold text-slate-900">
            3. Data Sharing &amp; Storage
          </h2>
          <p className="mt-2">
            [Add real content here] — Shipping details are shared only with courier partners for
            delivering physical STEM kits. Payment details are processed via third-party gateways
            such as Razorpay (not stored on STEMBotica servers).
          </p>
        </section>
      </div>
    </article>
  );
}
