import type { Metadata } from "next";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { siteConfig } from "@/data/site";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { ContactForm } from "@/components/contact/ContactForm";

export const metadata: Metadata = {
  title: "Contact STEMBotica",
  description:
    "Reach STEMBotica in Muradnagar, Ghaziabad for course guidance, kit support, or school batch partnerships.",
};

export default function ContactPage() {
  const whatsappUrl = `https://wa.me/${siteConfig.contact.whatsappNumberPlaceholder}`;

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumb items={[{ label: "Contact" }]} />

      <div className="max-w-2xl">
        <h1 className="font-heading text-3xl font-bold text-slate-900 sm:text-4xl">
          Contact STEMBotica
        </h1>
        <p className="mt-2 text-sm text-slate-600 sm:text-base">
          Talk to our team for course recommendations, kit help, or partner school batches.
          Contact numbers/emails below are clearly marked placeholders until finalized.
        </p>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-5">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-5">
            <div className="flex items-start gap-3">
              <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#08547A]" aria-hidden="true" />
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Phone (Placeholder)
                </p>
                <p className="mt-0.5 text-sm font-semibold text-slate-900">
                  {siteConfig.contact.phonePlaceholder}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#08547A]" aria-hidden="true" />
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Email (Placeholder)
                </p>
                <p className="mt-0.5 text-sm font-semibold text-slate-900">
                  {siteConfig.contact.emailPlaceholder}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#F2541B]" aria-hidden="true" />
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
              <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#167F2E]" aria-hidden="true" />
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

          <div className="rounded-2xl border border-[#BCE3C5] bg-[#EAF7ED] p-6">
            <h2 className="font-heading text-base font-bold text-[#167F2E]">
              Quick WhatsApp Help
            </h2>
            <p className="mt-1 text-sm text-slate-700">
              Prefer chatting on WhatsApp? Message us directly ({siteConfig.contact.whatsappDisplayPlaceholder}).
            </p>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#167F2E] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#126624]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Open WhatsApp Chat
            </a>
          </div>
        </div>

        <div className="lg:col-span-7">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
