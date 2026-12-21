import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Telescope,
  Target,
  Search,
  Lightbulb,
  BrainCircuit,
  Puzzle,
  Users,
  Mountain,
} from "lucide-react";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/data/site";
import { siteStyles as ui } from "@/lib/siteStyles";
import Journey from "./Journey";
import Parking from "./Parking";

const title = "About STEMBotica | From Roots to Rockets";
const description =
  "At STEMBotica, we bring science, technology, engineering and mathematics to life through hands-on projects, interactive courses and real-world experimentation.";
const url = siteConfig.subdomainUrl + "/about/";
export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: {
    title,
    description,
    url,
    siteName: "STEMBotica Learn",
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: siteConfig.subdomainUrl + "/images/about/circuit-team.webp",
        width: 1200,
        height: 1503,
        alt: "Students working together on an electronics project",
      },
    ],
  },
};
const environments = [
  [
    "At Home",
    "Learn through guided online courses and virtual practicals, with no kit required for supported activities.",
    "Explore Courses",
    "/courses/",
    "virtual",
    "STEMBotica’s Smart Street Light simulation with the lamp on at night",
  ],
  [
    "At School",
    "Structured programmes, workshops and practical sessions.",
    "For Schools",
    "/for-schools/",
    "student-project",
    "Students experimenting with a wired circuit in class",
  ],
  [
    "With STEM Kits",
    "Experiment with physical components and build working projects.",
    "Explore Kits",
    "/kits/",
    "components",
    "A working circuit alongside jumper wires, controllers and breadboards",
  ],
] as const;
const heading = ui.heading + " tracking-tight text-balance";
const block = ui.container + " py-12 lg:py-20";
const base = (process.env.NEXT_PUBLIC_BASE_PATH || "") + "/images/about/";
export default function AboutPage() {
  return (
    <div className="text-brand-primary">
      <section className={ui.container + " pt-5 pb-12 lg:pb-16"}>
        <Breadcrumb items={[{ label: "About" }]} />
        <div className="grid items-center gap-8 md:grid-cols-2 lg:gap-12">
          <div>
            <p className="mb-3 text-xs font-bold tracking-[0.15em] text-[#ac4409]">ABOUT STEMBOTICA</p>
            <h1 className="text-[clamp(2.6rem,5vw,4.45rem)] leading-[1.07] font-bold tracking-[-0.045em]">
              From Roots <br />
              to <span className="text-[#cb510a]">Rockets</span>
            </h1>
            <p className="mt-4 text-lg font-semibold text-balance lg:text-xl">
              Strong foundations. Limitless possibilities.
            </p>
            <div className="mt-4 mb-6 max-w-xl space-y-3 leading-relaxed text-slate-700">
              <p>{description}</p>
              <p>
                From understanding the simplest concepts to creating innovative solutions, we help learners
                grow at every step of their journey.
              </p>
            </div>
            <Button href="/courses/">
              Explore Our Courses <ArrowRight size={18} aria-hidden />
            </Button>
          </div>
          <div className="relative isolate mx-auto mb-2 w-[98%] max-w-[480px]">
            <div
              aria-hidden
              className="absolute inset-0 -z-10 translate-x-2 translate-y-2 rounded-[2rem] rounded-bl-[18%] bg-brand-accent"
            />
            <Image
              className="w-full rounded-[2rem] rounded-bl-[18%]"
              src={base + "circuit-team.webp"}
              width={1200}
              height={1503}
              sizes="(min-width:1280px) 480px, (min-width:768px) 45vw, 94vw"
              alt="Two students wiring a circuit together on a breadboard"
              priority
            />
          </div>
        </div>
      </section>
      <section className="bg-white">
        <div className={block + " grid items-center gap-8 md:grid-cols-2 lg:gap-16"}>
          <div className="md:order-last">
            <h2 className={heading}>Why STEMBotica Exists</h2>
            <p className="my-5 border-l-4 border-brand-accent pl-4 text-lg leading-snug font-semibold text-balance lg:text-xl">
              What if every concept a student learned could become something they could build?
            </p>
            <p className="leading-relaxed text-slate-700">
              A lesson on electricity becomes a working circuit. A few lines of code become an interactive
              game. An understanding of sensors becomes a smart parking system.
            </p>
            <p className="mt-4 leading-relaxed text-slate-700">
              At STEMBotica, we bring these connections to life by giving learners the opportunity to
              experiment, create, make mistakes and discover solutions for themselves.
            </p>
          </div>
          <Image
            src={base + "instruction.webp"}
            width={1152}
            height={785}
            sizes="(min-width:768px) 46vw, 92vw"
            className="w-full rounded-3xl"
            alt="A standing educator leading a workshop as students take notes"
          />
        </div>
      </section>
      <section aria-label="Our mission and vision" className="bg-brand-primary text-white">
        <div
          className={
            ui.container +
            " grid gap-8 divide-brand-secondary/40 py-12 md:grid-cols-2 md:gap-0 md:divide-x lg:py-16"
          }
        >
          {(
            [
              [
                "Our Mission",
                "To make practical STEM education accessible, engaging and meaningful through hands-on experiences, emerging technologies and real-world projects.",
                Target,
              ],
              [
                "Our Vision",
                "To nurture a generation of independent thinkers, creative problem-solvers and confident innovators who can shape the future.",
                Telescope,
              ],
            ] as const
          ).map(([label, body, Icon]) => (
            <div key={label} className="md:first:pr-12 md:last:pl-12 lg:first:pr-20 lg:last:pl-20">
              <h2 className="flex items-center gap-3 text-2xl font-bold">
                <Icon className="size-8 text-brand-accent" aria-hidden />
                {label}
              </h2>
              <p className="mt-3 leading-relaxed">{body}</p>
            </div>
          ))}
        </div>
      </section>
      <section className={block} aria-label="From Roots to Rockets">
        <h2 className={heading + " text-center"}>What We Mean by From Roots to Rockets</h2>
        <p className="mx-auto mt-4 max-w-3xl text-center leading-relaxed text-pretty text-slate-700">
          The roots represent the knowledge, curiosity and skills that form a strong foundation. The rocket
          represents the confidence to explore, innovate and turn ambitious ideas into reality.
        </p>
        <Journey />
      </section>
      <section id="challenge" className="bg-white">
        <div className={block}>
          <h2 className={heading}>Learning Through Experimentation</h2>
          <Parking />
        </div>
      </section>
      <section className="bg-brand-primary-light">
        <div className={ui.container + " py-10 text-center lg:py-12"}>
          <h2 className={heading}>Skills That Go Beyond the Classroom</h2>
          <ul className="mt-7 grid grid-cols-2 gap-x-3 gap-y-6 sm:grid-cols-3 lg:grid-cols-6">
            {(
              [
                ["Curiosity", Search],
                ["Creativity", Lightbulb],
                ["Critical Thinking", BrainCircuit],
                ["Problem Solving", Puzzle],
                ["Collaboration", Users],
                ["Confidence", Mountain],
              ] as const
            ).map(([label, Icon]) => (
              <li key={label} className="flex flex-col items-center gap-3 text-sm font-semibold">
                <Icon size={32} strokeWidth={1.7} className="text-brand-green" aria-hidden />
                {label}
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className={block}>
        <h2 className={heading}>Making Learning Possible Everywhere</h2>
        <div className="mt-7 grid gap-9 md:grid-cols-3 md:gap-6">
          {environments.map(([name, text, cta, href, file, alt]) => (
            <article key={name} className="flex flex-col">
              <div className="relative aspect-[3/2] overflow-hidden rounded-2xl">
                <Image
                  src={base + file + ".webp"}
                  alt={alt}
                  fill
                  sizes="(min-width:768px) 32vw, 94vw"
                  className={file === "student-project" ? "object-cover object-bottom" : "object-cover"}
                />
              </div>
              <h3 className="mt-5 text-xl font-bold">{name}</h3>
              <p className="mt-2 mb-3 flex-1 text-sm leading-relaxed text-slate-700">{text}</p>
              <Link
                className="inline-flex min-h-11 items-center gap-2 self-start font-semibold hover:underline"
                href={href}
              >
                {cta}
                <ArrowRight size={18} aria-hidden />
              </Link>
            </article>
          ))}
        </div>
      </section>
      <section className="bg-brand-primary-light text-center">
        <div className={block}>
          <h2 className={heading}>Let&apos;s Build Something Meaningful Together</h2>
          <p className="mx-auto mt-4 max-w-xl text-balance text-slate-700">
            Have a question, an idea or an opportunity to collaborate?
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Button href="/contact/">Get in Touch</Button>
          </div>
        </div>
      </section>
    </div>
  );
}
