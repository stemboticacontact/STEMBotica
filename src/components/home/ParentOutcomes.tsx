import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { homeSection } from "./sectionStyles";

export function ParentOutcomes() {
  return (
    <section aria-labelledby="parent-outcomes-heading" className={`${homeSection.spacing} border-y border-slate-200 bg-[#EAF0E9]/60`}>
      <div className={`${homeSection.container} grid items-center gap-6 lg:grid-cols-2 lg:gap-x-12 lg:gap-y-8`}>
        <h2 id="parent-outcomes-heading" className={`${homeSection.heading} text-slate-900 text-balance lg:col-span-2 scroll-mt-24`}>
          What Your Child Will Build and Learn
        </h2>
        <div className="space-y-4 text-sm leading-relaxed text-slate-700 sm:text-base">
          <h3 className="font-heading text-xl font-bold text-[#183D35] sm:text-2xl">Build a rover that senses obstacles</h3>
          <p>
            Following the video lesson, your child fits the wheels, connects the motors and wires a distance sensor to the controller. Then they write code that tells the rover when to turn.
          </p>
          <p>
            What happens when they place a book in its path? If the rover turns too late, they can adjust the distance in their code and try again. Each test shows how the sensor and code work together.
          </p>
          <Button href="/courses/intro-to-robotics" variant="secondary">Explore Intro to Robotics</Button>
        </div>
        <Image
          src={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/student-building-rover.webp`}
          alt="A student wires a two-wheeled rover while following a STEMBotica video lesson, with a robotics kit beside the laptop."
          width={1536}
          height={1024}
          className="h-auto w-full rounded-2xl"
        />
      </div>
    </section>
  );
}
