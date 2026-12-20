import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Telescope, Target } from "lucide-react";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/data/site";
import { siteStyles as ui } from "@/lib/siteStyles";
import Journey from "./Journey";
import Parking from "./Parking";

const title = "About STEMBotica | From Roots to Rockets";
const description =
  "At STEMBotica, we help learners turn curiosity into creativity, ideas into working projects and knowledge into real-world solutions.";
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
        url: siteConfig.subdomainUrl + "/images/about/build.webp",
        width: 1180,
        height: 1300,
        alt: "Students working together on an electronics project",
      },
    ],
  },
};
const environments = [
  [
    "At Home",
    "Guided online courses and virtual practical activities.",
    "Explore Courses",
    "/courses/",
    "simulation",
    "A virtual Arduino circuit with a push button and buzzer",
  ],
  [
    "At School",
    "Structured programmes, workshops and practical sessions.",
    "For Schools",
    "/for-schools/",
    "session",
    "Students and an educator discussing a STEM activity",
  ],
  [
    "Through STEM Kits",
    "Experiment with physical components and build working projects.",
    "Explore Kits",
    "/kits/",
    "parts",
    "Controllers, breadboards and jumper wires on a workshop table",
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
        <div className="grid items-center gap-9 md:grid-cols-[1.17fr_1fr] lg:gap-20">
          <div>
            <h1 className="text-[clamp(2.6rem,5.45vw,4.9rem)] leading-[1.07] font-bold tracking-[-0.045em]">
              From Roots <br />
              to <span className="text-[#cb510a]">Rockets</span>
            </h1>
            <p className="my-6 max-w-lg leading-relaxed text-slate-700 lg:text-lg">{description}</p>
            <Button href="/courses/">
              Explore Our Courses <ArrowRight size={18} aria-hidden />
            </Button>
          </div>
          <div className="relative isolate mx-auto mb-2 w-[96%] max-w-[500px]">
            <div
              aria-hidden
              className="absolute inset-0 -z-10 translate-x-2 translate-y-2 rounded-[2rem] rounded-bl-[24%] bg-brand-accent"
            />
            <Image
              className="w-full rounded-[2rem] rounded-bl-[24%]"
              src={base + "build.webp"}
              width={1180}
              height={1300}
              sizes="(min-width:1280px) 540px, (min-width:768px) 45vw, 94vw"
              alt="Students connecting a controller and breadboard beside a classroom window"
              priority
            />
          </div>
        </div>
      </section>
      <section className="bg-white">
        <div className={block + " grid items-center gap-8 md:grid-cols-2 lg:gap-16"}>
          <div className="md:order-last">
            <h2 className={heading}>Why STEMBotica Exists</h2>
            <p className="mt-5 text-lg leading-relaxed font-medium">
              Students learn about electricity, sensors, machines and technology through textbooks every day.
              But how often do they get the opportunity to build something using that knowledge?
            </p>
            <p className="mt-4 leading-relaxed text-slate-700">
              STEMBotica exists to make practical learning a natural part of education. Through guided
              projects, experimentation and creative problem-solving, we help learners discover how the
              concepts they study connect with the world around them.
            </p>
          </div>
          <Image
            src={base + "lesson.webp"}
            width={1152}
            height={785}
            sizes="(min-width:768px) 46vw, 92vw"
            className="w-full rounded-3xl"
            alt="A student and educator reviewing the code projected above a laptop"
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
        <h2 className={heading + " text-center"}>Every Innovation Begins with Strong Foundations</h2>
        <Journey />
      </section>
      <section id="challenge" className="bg-white">
        <div className={block}>
          <h2 className={heading}>Learning Through Experimentation</h2>
          <Parking />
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
                  className="object-cover"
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
            Whether you&apos;re a learner, parent, educator or school, there&apos;s a place for you at
            STEMBotica.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Button href="/courses/">Explore Courses</Button>
            <Button variant="outline" href="/contact/">
              Get in Touch
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
