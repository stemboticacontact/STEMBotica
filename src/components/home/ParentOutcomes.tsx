import { ArrowRight, Bug, CircuitBoard, CirclePlay, Clock, Lightbulb, Rocket } from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { homeSection } from "./sectionStyles";
import styles from "./ParentOutcomes.module.css";

const approach = [
  [Lightbulb, "Concept-First Learning", "Understand the science and logic behind each project through clear, step-by-step explanations."],
  [CirclePlay, "Watch, Learn & Build", "Follow the instructor step by step, pausing the video to build along."],
  [CircuitBoard, "Hands-On Project Experience", "Create working projects using coding tools, virtual simulations, electronic components and hardware."],
  [Bug, "Experiment, Debug & Improve", "When a rover turns the wrong way, check the wiring, change the code and test again."],
  [Clock, "Learn at Your Own Pace", "Replay a tricky step or revisit a lesson whenever you need to."],
  [Rocket, "Create Beyond the Classroom", "Try a new idea, such as changing how close the rover gets to an obstacle before it turns."],
] as const;

export function ParentOutcomes() {
  return (
    <section aria-labelledby="parent-outcomes-heading" className={`${homeSection.spacing} border-y border-slate-200 bg-[#EAF0E9]/60`}>
      <div className={`${homeSection.container} grid items-start grid-cols-2 gap-3 sm:gap-6 lg:gap-x-12 lg:gap-y-8`}>
        <header className="col-span-2">
          <h2 id="parent-outcomes-heading" className={`${homeSection.heading} text-slate-900 text-balance text-left scroll-mt-24`}>
            How we teach at STEMBotica
          </h2>
          <p className="mt-2 text-lg font-semibold text-[#246447] lg:text-xl">
            Learning by doing, understanding through building.
          </p>
          <p className="mt-2 max-w-4xl text-sm leading-relaxed text-slate-700 lg:text-base">
            At STEMBotica, we bring concepts to life through guided lessons, hands-on projects and real-world experimentation. Learners learn by exploring, building, testing and improving their own creations.
          </p>
        </header>
        <div className="contents sm:grid sm:gap-6">
          <div className={styles.points}>
            <ul className="space-y-3 text-sm text-slate-700 lg:space-y-4 lg:text-base">
              {approach.map(([Icon, title, detail]) => (
                <li key={title}>
                  <details className="sm:hidden">
                    <summary className="cursor-pointer py-1 font-semibold text-[#183D35]">
                      <Icon aria-hidden="true" size={18} className="shrink-0" />
                      <span className="flex-1">{title}</span>
                    </summary>
                    <p className="mt-1">{detail}</p>
                  </details>
                  <div className="hidden gap-3 sm:flex">
                    <Icon aria-hidden="true" size={20} className="mt-0.5 shrink-0 text-[#246447]" />
                    <p>
                      <strong className="block font-semibold text-[#183D35]">{title}</strong>
                      {detail}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="col-span-2 row-start-3 justify-self-center sm:col-auto sm:row-auto sm:justify-self-start">
            <Button href="/courses" variant="secondary">
              Explore Our Courses <ArrowRight aria-hidden="true" size={18} />
            </Button>
          </div>
        </div>
        <Image
          src={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/rover-square.webp`}
          alt="A student wires a two-wheeled rover while following a STEMBotica video lesson, with a robotics kit beside the laptop."
          width={1080}
          height={1080}
          className={`${styles.projectImage} h-auto w-full max-w-[540px] justify-self-center sm:self-center rounded-xl sm:rounded-2xl`}
        />
      </div>
    </section>
  );
}
