import Link from "next/link";
import { ArrowDown, ChevronDown, Clock, Mail, MapPin, MessageCircle } from "lucide-react";
import { EmailLink } from "@/components/contact/EmailLink";
import { SocialLinks } from "@/components/layout/SocialLinks";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/data/site";
import { catalogue, guides } from "@/data/catalogue";
import { siteStyles as ui } from "@/lib/siteStyles";
import Enquiry from "./Enquiry";

import {schoolLink} from "@/lib/support";
import {CopyContact} from "@/components/contact/CopyContact";
const description = "Have a question about our courses, STEM kits or school programmes? We're here to help.";
export const metadata = {
  title: "Contact and Support | STEMBotica",
  description,
  alternates: { canonical: siteConfig.subdomainUrl + "/contact/" },
};
const questions = [
  [
    "Which course should I choose?",
    "Compare projects, difficulty and hardware requirements. For personal guidance, tell us your interests and experience.",
    "Browse courses",
    "/courses/",
  ],
  [
    "Why can’t I access my course?",
    "Check that you’re signed in with the account used to enrol. If the course is still missing, choose Student Support and include the course name.",
    "Open My Workspace",
    "/dashboard/",
  ],
  [
    "My payment succeeded. Why isn’t my course available?",
    "Check your account and payment status before paying again. Choose Orders & Payments and include your order ID if available.",
    "Send an enquiry",
    "#enquiry",
  ],
  [
    "Can I get help with a practical activity?",
    "Choose Student Support and mention the lesson, what you tried and what happened. Tell us whether you used a simulator or physical components.",
    "Ask for help",
    "#enquiry",
  ],
  [
    "What if a kit component is missing or damaged?",
    "Check the included parts list, then choose STEM Kits and describe the missing or damaged part. Avoid using damaged components.",
    "Explore kits",
    "/kits/",
  ],
  [
    "How do I ask about cancellations or refunds?",
    "Choose Orders & Payments and include your order ID and what you’d like to cancel or return.",
    "Refund and kit return policy",
    "/legal/refund/",
  ],
  [
    "How can our school partner with STEMBotica?",
    "Tell us about your school, the services you’re interested in and any workshop requirements.",
    "School enquiry",
    schoolLink,
  ],
];
export default function ContactPage() {
  const { whatsappUrl, whatsappDisplayNumber, supportHours } = siteConfig.contact;
  return (
    <div className={ui.container + " pt-5 pb-14 text-brand-primary"}>
      <Breadcrumb items={[{ label: "Contact" }]} />
      <section className="flex flex-col justify-between gap-5 rounded-3xl bg-brand-primary px-5 py-7 text-white sm:p-8 lg:flex-row lg:items-center">
        <div className="max-w-xl">
          <h1 className={ui.pageTitle}>How Can We Help You?</h1>
          <p className={ui.intro + " text-brand-secondary-light"}>{description}</p>
        </div>
        <div className="flex shrink-0 flex-wrap gap-3">
          <Button external href={whatsappUrl} className="w-full sm:w-auto">
            <MessageCircle aria-hidden size={18} />
            Chat on WhatsApp
          </Button>
          <a
            href="#enquiry"
            className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-white px-5 py-2 text-sm font-semibold text-brand-primary sm:w-auto sm:text-base"
          >
            Send an Enquiry
            <ArrowDown aria-hidden size={18} />
          </a>
        </div>
      </section>
      <Enquiry
        schoolLink={schoolLink}
        courses={catalogue.map((c) => c.title)}
        kits={guides.map((k) => k.name)}
      >
        <aside className="rounded-2xl bg-brand-primary-light p-5 sm:p-7">
          <h2 className="text-xl font-bold">Contact directly</h2>
          <ul className="mt-5 space-y-5 text-sm leading-relaxed">
            {(
              [
                [Mail, "Email", <EmailLink key="email" />],
                [
                  MessageCircle,
                  "WhatsApp",
                  <a key="wa" href={whatsappUrl} className="underline underline-offset-4">
                    {whatsappDisplayNumber}
                  </a>,
                ],
                [Clock, "Support hours", supportHours],
                [MapPin, "Location", siteConfig.location.addressPlaceholder],
              ] as const
            ).map(([Icon, label, value]) => (
              <li key={label} className="relative flex items-start gap-2">
                <Icon size={20} className="shrink-0" aria-hidden />
                <div className="min-w-0 flex-1">
                  <strong className="block">{label}</strong>
                  {value}
                </div>
                {(label==="Email"||label==="WhatsApp") && <CopyContact label={label} value={label==="Email"?siteConfig.contact.email:whatsappDisplayNumber}/>}
              </li>
            ))}
          </ul>
          <SocialLinks label="Contact social profiles" className="mt-6 border-t border-brand-primary/20 pt-5" />
        </aside>
      </Enquiry>
      <section className="mx-auto mt-12 max-w-4xl">
        <h2 className={ui.heading + " mb-4"}>Support FAQs</h2>
        {questions.map(([q, a, label, href]) => (
          <details key={q} className="group border-b border-brand-primary/15">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 font-semibold">
              {q}
              <ChevronDown size={18} aria-hidden className="shrink-0 group-open:rotate-180" />
            </summary>
            <p className="pb-5 text-sm leading-relaxed text-slate-700">
              {a}{" "}
              <Link className="font-semibold text-brand-primary underline" href={href}>
                {label}
              </Link>
            </p>
          </details>
        ))}
      </section>
    </div>
  );
}
