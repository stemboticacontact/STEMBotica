import type { Metadata } from "next";
import { MapPin, Clock, MessageCircle } from "lucide-react";
import { siteConfig } from "@/data/site";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { TeachingEnquiry } from "@/components/contact/TeachingEnquiry";
import { ContactForm } from "@/components/contact/ContactForm";

export const metadata: Metadata = {
  title: "Contact STEMBotica",
  description:
    "Reach STEMBotica in Muradnagar, Ghaziabad for course guidance, kit support, or school batch partnerships.",
};

export default function ContactPage() {

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumb items={[{ label: "Contact" }]} />

      <div className="max-w-2xl">
        <h1 className="font-heading text-3xl font-bold text-slate-900 sm:text-4xl">
          Contact STEMBotica
        </h1>
        <p className="mt-2 text-sm text-slate-600 sm:text-base">
          Talk to our team for course recommendations, kit help, or partner school batches.
          Send your enquiry on WhatsApp. The online form is available as a preview.
        </p>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-5">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-5">
            <div className="flex items-start gap-3">
              <MessageCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#246447]" aria-hidden="true" />
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  WhatsApp enquiries
                </p>
                <a
                  href={siteConfig.contact.whatsappUrl}
                  className="mt-0.5 inline-block text-sm font-semibold text-[#183D35] underline"
                >
                  {siteConfig.contact.whatsappDisplayNumber}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#C44D08]" aria-hidden="true" />
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Address
                </p>
                <p className="mt-0.5 text-sm leading-relaxed text-slate-700">
                  {siteConfig.location.addressPlaceholder}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#246447]" aria-hidden="true" />
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Support Hours
                </p>
                <p className="mt-0.5 text-sm text-slate-700">
                  {siteConfig.contact.supportHours}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <TeachingEnquiry />
          <nav aria-label="Social profiles" className="mt-4 flex flex-wrap gap-3 text-sm">{siteConfig.socialLinks.map(profile => <a key={profile.label} href={profile.href} className="underline">{profile.label}</a>)}</nav>
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
