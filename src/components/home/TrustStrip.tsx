import Link from "next/link";
import { ArrowRight, Lightbulb, Cpu, Rocket } from "lucide-react";
import { homeSection } from "./sectionStyles";

const pathways = [
  {
    title: "Build a Smart Street Light",
    category: "Arduino",
    desc: "Use a light sensor to make a street light switch on when it gets dark.",
    action: "Explore Arduino courses",
    icon: Lightbulb,
  },
  {
    title: "Build a Robot",
    category: "Robotics",
    desc: "Program a rover to move and respond to obstacles using motors and sensors.",
    action: "Explore robotics courses",
    icon: Cpu,
  },
  {
    title: "Make a Game in Python",
    category: "Coding",
    desc: "Write Python code to build a simple game and see it run.",
    action: "Explore coding courses",
    icon: Rocket,
  },
];

export function TrustStrip() {
  return (
    <section id="learning-pathways" className={`${homeSection.spacing} scroll-mt-24 bg-white`}>
      <div className={homeSection.container}>
        <p className={`${homeSection.eyebrow} text-[#C44D08]`}>Find your starting point</p>
        <h2 className={`mt-1 ${homeSection.heading} text-slate-900`}>A learning path for every young innovator</h2>
        <div className={`${homeSection.grid} gap-y-3 md:grid-cols-3 md:gap-y-5`}>
          {pathways.map(({ title, category, desc, action, icon: Icon }) => (
            <Link
              key={category}
              href={`/courses?category=${category}`}
              className={`${homeSection.card} ${homeSection.cardPadding} flex flex-col transition-colors hover:border-[#A8C6B0]`}
            >
              <div className="flex items-center gap-3">
                <span className="grid size-11 place-items-center rounded-xl bg-[#EAF0E9] text-brand-primary">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <span className="text-xs font-semibold text-[#C44D08]">{category}</span>
              </div>
              <h3 className={`mt-2.5 ${homeSection.cardHeading} text-slate-900`}>{title}</h3>
              <p className={`${homeSection.cardBody} flex-1`}>{desc}</p>
              <span className="mt-3 flex items-center gap-2 text-sm font-semibold text-brand-primary md:mt-4">
                {action} <ArrowRight className="size-4" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
        <Link
          href="/courses"
          className="mt-3 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-brand-primary underline-offset-4 hover:underline"
        >
          Browse all courses <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
