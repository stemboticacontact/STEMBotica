import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { homeSection } from "./sectionStyles";
import styles from "./ParentOutcomes.module.css";

const approach = [
  ["Start with a project", "Choose a challenge, like building a rover that avoids obstacles or coding a Python game."],
  ["Build at your pace", "Pause the video to try each step. For hardware projects, use your own parts or a matching kit."],
  ["Link code to action", "See how a distance reading tells the rover when to turn."],
  ["Test your ideas", "Move an obstacle, change the code and watch what happens on the next run."],
  ["Show your work", "Give your family a demo and explain what you changed and why it worked."],
];

export function ParentOutcomes() {
  return (
    <section aria-labelledby="parent-outcomes-heading" className={`${homeSection.spacing} border-y border-slate-200 bg-[#EAF0E9]/60`}>
      <div className={`${homeSection.container} grid items-center grid-cols-2 gap-x-3 gap-y-3 sm:gap-6 lg:gap-x-12 lg:gap-y-8`}>
        <h2 id="parent-outcomes-heading" className={`${homeSection.heading} text-slate-900 text-balance col-span-2 scroll-mt-24`}>
          What Your Child Will Build and Learn
        </h2>
        <div className={`${styles.points} contents sm:block sm:self-end sm:space-y-5`}>
          <h3 className="col-span-2 font-heading text-base font-bold text-[#183D35] sm:text-xl lg:text-2xl">
            How we teach at STEMBotica
          </h3>
          <ul className="space-y-2 sm:list-disc sm:pl-4 text-sm text-slate-700 marker:text-[#246447] lg:space-y-3 lg:text-base">
            {approach.map(([title, detail]) => (
              <li key={title}>
                <details className="sm:hidden">
                  <summary className="cursor-pointer py-1 font-semibold text-[#183D35]">{title}</summary>
                  <p className="mt-1">{detail}</p>
                </details>
                <strong className="hidden font-semibold text-[#183D35] sm:inline">{title}</strong>
                <span className="hidden sm:inline">. {detail}</span>
              </li>
            ))}
          </ul>
        </div>
        <Image
          src={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/rover-square.webp`}
          alt="A student wires a two-wheeled rover while following a STEMBotica video lesson, with a robotics kit beside the laptop."
          width={1080}
          height={1080}
          className={`${styles.projectImage} h-auto w-full max-w-[540px] justify-self-center rounded-xl sm:row-span-2 sm:rounded-2xl`}
        />
        <div className="col-span-2 justify-self-center sm:col-span-1 sm:justify-self-start sm:self-start">
          <Button href="/courses/intro-to-robotics" variant="secondary">Explore Intro to Robotics</Button>
        </div>
      </div>
    </section>
  );
}
