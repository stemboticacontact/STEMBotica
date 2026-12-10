import type { Metadata } from "next";
import { ArrowUpRight, BookOpen, Clock, MapPin, MessageCircle, Package, School } from "lucide-react";
import { TeachingEnquiry } from "@/components/contact/TeachingEnquiry";
import { SocialLinks } from "@/components/layout/SocialLinks";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { siteConfig } from "@/data/site";
import { siteStyles } from "@/lib/siteStyles";

export const metadata: Metadata = {
  title: "Contact STEMBotica",
  description:
    "Reach STEMBotica in Muradnagar, Ghaziabad for course guidance, kit support, or school batch partnerships.",
};

const enquiryTopics = [
  {
    title: "Courses",
    description: "Get help choosing a course based on your interests and experience.",
    message: "Hello STEMBotica, I’d like help choosing a course.",
    icon: BookOpen,
  },
  {
    title: "Hardware kits",
    description: "Ask what’s included, which kit you need, or how to get started.",
    message: "Hello STEMBotica, I have a question about a hardware kit.",
    icon: Package,
  },
  {
    title: "Schools & labs",
    description: "Talk to us about school batches, workshops, or setting up a lab.",
    message: "Hello STEMBotica, I’m interested in STEM programmes for my school or lab.",
    icon: School,
  },
];

export default function ContactPage() {
  const { whatsappUrl, whatsappDisplayNumber, supportHours } = siteConfig.contact;

  return (
    <div className={`${siteStyles.spacing} ${siteStyles.container}`}>
      <Breadcrumb items={[{ label: "Contact" }]} />

      <section aria-labelledby="contact-title" className="rounded-3xl bg-brand-primary px-5 py-7 text-white sm:px-8 sm:py-9 lg:flex lg:items-center lg:justify-between lg:gap-8">
        <div className="max-w-xl">
          <h1 id="contact-title" className={siteStyles.pageTitle}>Contact STEMBotica</h1>
          <p className={`${siteStyles.intro} text-brand-secondary-light`}>
            Need help choosing a course, getting started with a kit, or planning a programme for your school? Send us a message and tell us what you’re looking for.
          </p>
        </div>
        <div className="mt-5 lg:mt-0 lg:shrink-0">
          <a
            href={whatsappUrl}
            className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-white px-4 py-2 text-sm font-semibold text-brand-primary transition-colors hover:bg-brand-secondary-light focus-visible:outline-white"
          >
            <MessageCircle aria-hidden="true" className="size-5" />
            Chat on WhatsApp
          </a>
          <p className="mt-2 text-sm text-brand-secondary-light">{whatsappDisplayNumber}</p>
        </div>
      </section>

      <section aria-labelledby="enquiry-topics" className="mt-8">
        <h2 id="enquiry-topics" className={`${siteStyles.heading} text-brand-primary`}>What can we help with?</h2>
        <ul className="mt-4 grid gap-3 md:grid-cols-3">
          {enquiryTopics.map(({ title, description, message, icon: Icon }) => (
            <li key={title}>
              <a
                href={`${whatsappUrl}?text=${encodeURIComponent(message)}`}
                className={`${siteStyles.card} flex h-full items-start gap-3 p-4 transition-colors hover:border-brand-green hover:bg-brand-secondary-light`}
              >
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-brand-secondary-light text-brand-primary">
                  <Icon aria-hidden="true" className="size-5" />
                </span>
                <span className="flex-1">
                  <span className={`${siteStyles.cardHeading} block text-brand-primary`}>{title}</span>
                  <span className="mt-1 block text-sm leading-relaxed text-slate-600">{description}</span>
                  <span className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-brand-green">
                    Ask on WhatsApp <ArrowUpRight aria-hidden="true" className="size-3.5" />
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <div className="mt-8 grid items-start gap-5 lg:grid-cols-[3fr_2fr]">
        <TeachingEnquiry />

        <aside aria-labelledby="contact-details" className={`${siteStyles.card} ${siteStyles.cardPadding}`}>
          <h2 id="contact-details" className={`${siteStyles.cardHeading} text-brand-primary`}>Contact details</h2>
          <dl className="mt-4 space-y-4 text-sm">
            <div className="flex gap-3">
              <Clock className="mt-0.5 size-5 shrink-0 text-brand-green" aria-hidden="true" />
              <div>
                <dt className="font-semibold text-brand-primary">Support hours</dt>
                <dd className="mt-1 text-slate-600">{supportHours}</dd>
              </div>
            </div>
            <div className="flex gap-3">
              <MapPin className="mt-0.5 size-5 shrink-0 text-brand-accent-dark" aria-hidden="true" />
              <div>
                <dt className="font-semibold text-brand-primary">Location</dt>
                <dd className="mt-1 text-slate-600">{siteConfig.location.addressPlaceholder}</dd>
              </div>
            </div>
          </dl>

          <div className="mt-5 border-t border-slate-200 pt-4">
            <h3 className="text-sm font-semibold text-brand-primary">Follow STEMBotica</h3>
            <SocialLinks className="mt-3 text-brand-primary" />
          </div>
        </aside>
      </div>
    </div>
  );
}
