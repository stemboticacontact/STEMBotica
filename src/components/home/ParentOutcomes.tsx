import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { homeSection } from "./sectionStyles";

export function ParentOutcomes() {
  return (
    <section aria-labelledby="parent-outcomes-heading" className={`${homeSection.spacing} border-y border-slate-200 bg-[#EAF0E9]/60`}>
      <div className={`${homeSection.container} grid items-center gap-6 lg:grid-cols-2 lg:gap-10`}>
        <h2 id="parent-outcomes-heading" className={`${homeSection.heading} text-slate-900 lg:col-start-2 lg:row-start-1 lg:self-end`}>
          What Your Child Will Build and Learn
        </h2>
        <Image
          src={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/student-building-rover.webp`}
          alt="A student wires a two-wheeled rover while following a STEMBotica video lesson, with a robotics kit beside the laptop."
          width={1536}
          height={1024}
          className="h-auto w-full rounded-2xl lg:col-start-1 lg:row-span-2 lg:row-start-1"
        />
        <div className="space-y-4 lg:col-start-2 lg:row-start-2 lg:self-start">
          <h3 className={homeSection.cardHeading}>Build a rover that senses obstacles</h3>
          <p className={homeSection.cardBody}>
            Your child can pause the video lesson at each step as they fit the wheels, connect the motors and wire the distance sensor to the controller.
          </p>
          <p className={homeSection.cardBody}>
            Then they can put a book in the rover’s path and test their code. By changing the distance at which it turns, they see how a sensor reading becomes a decision the robot can act on.
          </p>
          <Button href="/courses/intro-to-robotics" variant="secondary">Explore Intro to Robotics</Button>
        </div>
      </div>
    </section>
  );
}
