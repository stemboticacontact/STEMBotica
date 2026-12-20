import type { Metadata } from "next";
import Image from "next/image";
import {
  ArrowDown,
  Check,
  ChevronDown,
  CircuitBoard,
  Bot,
  CodeXml,
  BrainCircuit,
  Wifi,
  Box,
  Plane,
  Lightbulb,
} from "lucide-react";
import { siteStyles as ui } from "@/lib/siteStyles";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { DemoLink, Enquiry } from "./Enquiry";
import { Gallery } from "./Gallery";
import { services, steps, questions, classroom, workshop, imagePath, type Photo } from "./content";

export const metadata: Metadata = {
  title: "For Schools | STEM Programmes, Labs & Workshops",
  description:
    "Empower students to explore, experiment and create through practical STEM programmes, robotics, coding and emerging technologies.",
};
const areas = [
  ["Electronics", CircuitBoard],
  ["Robotics", Bot],
  ["Coding & Programming", CodeXml],
  ["Artificial Intelligence", BrainCircuit],
  ["Internet of Things", Wifi],
  ["3D Design & Printing", Box],
  ["Drone Technology", Plane],
  ["Creative STEM Activities", Lightbulb],
] as const;
const section = ui.container + " " + ui.spacing;
function Visual({ photo, hero = false }: { photo: Photo; hero?: boolean }) {
  const { file, alt } = photo;
  return (
    <div className={"relative overflow-hidden rounded-3xl " + (hero ? "aspect-[4/3]" : "aspect-[5/3]")}>
      <Image
        src={imagePath(file)}
        alt={alt}
        fill
        priority={hero}
        sizes="(min-width:1280px) 590px, (min-width: 900px) 46vw, 95vw"
        className="object-cover"
      />
    </div>
  );
}
export default function Schools() {
  return (
    <div className="text-brand-primary">
      <section className={ui.container + " pt-5 pb-10 md:pb-14"}>
        <Breadcrumb items={[{ label: "For Schools" }]} />
        <div className="grid items-center gap-8 md:grid-cols-2 lg:gap-14">
          <div>
            <h1 className="text-[clamp(2rem,4vw,3.5rem)] leading-[1.13] font-bold tracking-tight text-balance">
              Bring Hands-On <span className="text-[#B84B0B]">STEM Learning</span> to Your School
            </h1>
            <p className="my-6 max-w-xl leading-relaxed text-slate-700 lg:text-lg">{metadata.description}</p>
            <div className="flex flex-wrap items-center gap-4">
              <DemoLink />
              <a
                className="inline-flex min-h-12 items-center gap-2 text-sm font-semibold hover:underline"
                href="#programmes"
              >
                Explore Our Programmes <ArrowDown size={16} aria-hidden />
              </a>
            </div>
          </div>
          <Visual photo={classroom} hero />
        </div>
      </section>
      <section id="programmes" className="scroll-mt-24 bg-white">
        <div className={section}>
          <h2 className={ui.heading}>What We Offer</h2>
          <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {services.map(([title, body, Icon]) => (
              <article key={title} className="rounded-2xl border border-brand-primary/10 bg-[#f8faf6] p-5">
                <Icon className="mb-4 size-7 text-brand-green" strokeWidth={1.7} aria-hidden />
                <h3 className="font-semibold">{title}</h3>
                <p className={ui.cardBody}>{body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-brand-primary-light">
        <div className={section + " grid gap-6 lg:grid-cols-[1fr_3fr]"}>
          <h2 className={ui.heading}>Learning Areas</h2>
          <ul className="grid gap-x-6 gap-y-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {areas.map(([label, Icon]) => (
              <li className="flex items-center gap-3 text-sm font-medium" key={label}>
                <Icon size={22} className="shrink-0 text-[#a2410a]" aria-hidden />
                {label}
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className={section}>
        <Gallery />
      </section>
      <section className="bg-brand-primary text-white">
        <div className={section + " grid items-center gap-8 md:grid-cols-2 lg:gap-16"}>
          <Visual photo={workshop} />
          <div>
            <h2 className={ui.heading}>Experience STEMBotica at Your School</h2>
            <ul className="my-6 space-y-3">
              {[
                "Explore a concept through an interactive demonstration.",
                "Build and test a working model in small groups.",
                "Connect the activity to a real-world application.",
                "Invite students to explain what they discovered.",
              ].map((line) => (
                <li key={line} className="flex gap-3 text-sm leading-relaxed">
                  <Check className="size-5 shrink-0 text-orange-300" aria-hidden />
                  {line}
                </li>
              ))}
            </ul>
            <DemoLink />
            <p className="mt-3 text-sm text-brand-secondary-light">
              Availability and arrangements are confirmed individually.
            </p>
          </div>
        </div>
      </section>
      <section className={section}>
        <h2 className={ui.heading}>How We Partner with Schools</h2>
        <ol className="mt-8 grid md:grid-cols-4">
          {steps.map(([title, text], i) => (
            <li key={title} className="relative pb-6 pl-14 last:pb-0 md:pr-6 md:pb-0 md:pl-0">
              {i < 3 && (
                <span
                  aria-hidden
                  className="absolute top-5 left-5 h-full w-px bg-brand-secondary md:h-px md:w-full"
                />
              )}
              <span className="absolute top-0 left-0 grid size-10 place-items-center rounded-full bg-brand-primary font-semibold text-white md:relative md:mb-4">
                {i + 1}
              </span>
              <h3 className={ui.cardHeading}>{title}</h3>
              <p className={ui.cardBody}>{text}</p>
            </li>
          ))}
        </ol>
      </section>
      <section className="bg-white">
        <div className={section + " grid gap-6 lg:grid-cols-[1fr_2fr]"}>
          <h2 className={ui.heading}>Frequently Asked Questions</h2>
          <div className="divide-y divide-slate-200">
            {questions.map(([question, answer]) => (
              <details key={question} className="group">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 font-semibold">
                  {question}
                  <ChevronDown className="size-5 shrink-0 group-open:rotate-180" aria-hidden />
                </summary>
                <p className="pb-5 text-sm leading-relaxed text-slate-700">{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
      <section
        id="school-enquiry"
        tabIndex={-1}
        className={section + " grid scroll-mt-24 items-start gap-7 lg:grid-cols-[1fr_2fr]"}
      >
        <div>
          <h2 className={ui.heading}>Let&apos;s Build Your School&apos;s STEM Programme</h2>
          <p className={ui.cardBody}>
            Select the services you’re interested in. Review your enquiry here, then send it yourself on
            WhatsApp.
          </p>
          <div className="mt-6 border-t border-brand-secondary pt-5 lg:mt-9 lg:pt-7">
            <h3 className={ui.cardHeading}>What Happens Next?</h3>
            <ol className="mt-4 space-y-4">
              {[
                "Our team reviews your requirements.",
                "We connect with you to understand your objectives.",
                "We recommend a suitable programme.",
              ].map((step, index) => (
                <li key={step} className="flex items-start gap-3 text-sm leading-relaxed text-slate-700">
                  <span
                    aria-hidden
                    className="grid size-7 shrink-0 place-items-center rounded-full bg-brand-primary-light text-sm font-semibold text-brand-green"
                  >
                    {index + 1}
                  </span>
                  {step}
                </li>
              ))}
            </ol>
          </div>
        </div>
        <Enquiry />
      </section>
    </div>
  );
}
