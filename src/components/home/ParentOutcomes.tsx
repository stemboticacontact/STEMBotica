import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { homeSection } from "./sectionStyles";

export function ParentOutcomes() {
  return (
    <section aria-labelledby="parent-outcomes-heading" className={`${homeSection.spacing} border-y border-slate-200 bg-[#EAF0E9]/60`}>
      <div className={`${homeSection.container} grid items-center grid-cols-2 gap-x-3 gap-y-5 sm:gap-6 lg:gap-x-12 lg:gap-y-8`}>
        <h2 id="parent-outcomes-heading" className={`${homeSection.heading} text-slate-900 text-balance col-span-2 scroll-mt-24`}>
          What Your Child Will Build and Learn
        </h2>
        <div className="space-y-3 sm:self-end sm:space-y-5">
          <h3 className="font-heading text-base font-bold text-[#183D35] sm:text-xl lg:text-2xl">
            Build a smart rover
          </h3>
          <ul className="list-disc space-y-2 pl-4 text-sm text-slate-700 marker:text-[#246447] sm:space-y-3 lg:text-base">
            <li>Fit the wheels<span className="hidden sm:inline"> and connect the motors</span>.</li>
            <li>Wire the sensor<span className="hidden sm:inline"> to measure distance</span>.</li>
            <li>Code the rover to turn<span className="hidden sm:inline"> when it detects an obstacle</span>.</li>
            <li>Test and adjust<span className="hidden sm:inline"> how close it gets before turning</span>.</li>
          </ul>
        </div>
        <Image
          src={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/student-building-rover.webp`}
          alt="A student wires a two-wheeled rover while following a STEMBotica video lesson, with a robotics kit beside the laptop."
          width={1536}
          height={1024}
          className="h-auto w-full rounded-xl sm:rounded-2xl sm:row-span-2"
        />
        <div className="col-span-2 sm:col-span-1 sm:self-start">
          <Button href="/courses/intro-to-robotics" variant="secondary">Explore Intro to Robotics</Button>
        </div>
      </div>
    </section>
  );
}
