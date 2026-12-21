import Link from "next/link";
import {refundLink} from "@/lib/support";
import { EmailLink } from "@/components/contact/EmailLink";
import { siteStyles } from "@/lib/siteStyles";
import type { Metadata } from "next";
import { Breadcrumb } from "@/components/ui/Breadcrumb";

export const metadata: Metadata = {
  title: "Refund & Kit Return Policy",
  description: "Template Refund and Hardware Kit Return Policy for STEMBotica Learn.",
};

export default function RefundPage() {
  return (
    <article className={`${siteStyles.spacing} mx-auto max-w-4xl px-4 sm:px-6 lg:px-8`}>
      <Breadcrumb items={[{ label: "Legal" }, { label: "Refund Policy" }]} />
      <div className="rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs font-medium text-amber-900">
        TEMPLATE NOTICE: Placeholder refund policy — replace durations and conditions with your
        final policy.
      </div>
      <h1 className={`${siteStyles.pageTitle} mt-5 text-slate-900`}>
        Refund &amp; Kit Return Policy
      </h1>
      <p className="mt-2 text-sm text-slate-500">Last updated: [Add Date]</p>

      <div className="mt-6 space-y-6 text-sm leading-relaxed text-slate-700 sm:text-base">
        <section>
          <h2 className={`${siteStyles.cardHeading} text-slate-900`}>
            1. Online Course-Only Purchases
          </h2>
          <p className="mt-2">
            [Add real content here] — Outline your digital course refund window (e.g., within 7
            days if less than X% of lessons have been accessed).
          </p>
        </section>

        <section>
          <h2 className={`${siteStyles.cardHeading} text-slate-900`}>
            2. Course + Hardware Kit Bundles
          </h2>
          <p className="mt-2">
            [Add real content here] — If a physical component arrives damaged or non-functional,
            STEMBotica will replace the affected component at no extra charge when reported within
            [Add days, e.g. 7 days] of delivery with an unboxing photo/video.
          </p>
        </section>

        <section>
          <h2 className={`${siteStyles.cardHeading} text-slate-900`}>
            3. School Batch Orders
          </h2>
          <p className="mt-2">
            [Add real content here] — Bulk institutional orders follow the terms stated in the
            school purchase agreement or proforma invoice.
          </p>
        </section>
      </div>
      <p className="mt-6 text-sm">Questions about refunds or kit returns? <Link className="underline" href={refundLink}>Ask about a refund</Link> or email <EmailLink />.</p>
    </article>
  );
}
