import Link from "next/link";
import { ArrowRight, Lightbulb, Cpu, Rocket } from "lucide-react";
import { homeSection } from "./sectionStyles";

const pathways = [
  { title: "Electronics & Arduino", category: "Arduino", desc: "Explore circuits, colour, and sensors.", icon: Lightbulb },
  { title: "Build a Robot", category: "Robotics", desc: "Build and program a rover using motors and sensors.", icon: Cpu },
  { title: "Start Coding", category: "Coding", desc: "Use Python to build games, quizzes, and drawings.", icon: Rocket },
];

export function TrustStrip() {
  return (
    <section id="learning-pathways" className={`${homeSection.spacing} scroll-mt-24 bg-white`}>
      <div className={homeSection.container}>
        <p className={`${homeSection.eyebrow} text-[#C44D08]`}>Find your starting point</p>
        <h2 className={`mt-1 ${homeSection.heading} text-slate-900`}>A learning path for every young innovator</h2>
        <div className={`${homeSection.grid} md:grid-cols-3`}>
          {pathways.map(({ title, category, desc, icon: Icon }) => (
            <Link
              key={category}
              href={`/courses?category=${category}`}
              className={`${homeSection.card} ${homeSection.cardPadding} group flex flex-col transition-colors hover:border-[#A8C6B0]`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="grid size-11 place-items-center rounded-xl bg-[#EAF0E9] text-brand-primary">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <span className="text-xs font-semibold text-[#C44D08]">{category}</span>
              </div>
              <h3 className={`mt-3 ${homeSection.cardHeading} text-slate-900`}>{title}</h3>
              <p className={`${homeSection.cardBody} flex-1`}>{desc}</p>
              <span className="mt-4 flex items-center gap-2 text-sm font-semibold text-brand-primary">
                Explore courses <ArrowRight className="size-4" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
