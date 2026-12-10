import { homeSection } from "./sectionStyles";
import { CheckCircle2, Lightbulb } from "lucide-react";
import { Button } from "@/components/ui/Button";

const outcomes = [
  "Turn passive screen time into active engineering, logic, and problem-solving",
  "Understand real science concepts — voltage, light sensors, ultrasonic waves, and algorithms",
  "Debug mistakes patiently instead of memorizing textbook definitions",
  "Build ready-to-demo models for school science fairs and ATL exhibitions",
  "Transition smoothly from block thinking to Arduino C++, Python, and AI literacy",
];

export function ParentOutcomes() {
  return (
    <section className={`${homeSection.spacing} border-y border-slate-200 bg-[#EAF0E9]/60`}>
      <div className={`${homeSection.container} grid items-center gap-7 md:gap-8 lg:grid-cols-12`}>
        <div className="lg:col-span-6">
          <p className={`${homeSection.eyebrow} text-[#183D35]`}>
            For Parents
          </p>
          <h2 className={`mt-1 ${homeSection.heading} text-slate-900`}>
            What Your Child Will Build and Learn
          </h2>
          <p className={`${homeSection.intro} text-slate-600`}>
            We focus on clear, measurable skills — not flashy jargon. Each lesson breaks complex robotics
            and coding ideas into small wins your child can proudly demonstrate at home.
          </p>

          <ul className="mt-6 space-y-3">
            {outcomes.map((point) => (
              <li key={point} className="flex items-start gap-2.5 text-sm text-slate-800 sm:text-base">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#246447]" aria-hidden="true" />
                <span>{point}</span>
              </li>
            ))}
          </ul>

          <div className="mt-7 flex flex-wrap gap-3">
            <Button href="/kits" variant="secondary">
              View Kits &amp; Bundles
            </Button>
            <Button href="/courses" variant="outline">
              Compare Courses
            </Button>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="grid gap-5 sm:grid-cols-2 lg:gap-6">
            <div className={`${homeSection.card} ${homeSection.cardPadding}`}>
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFF1E4] text-[#C44D08]">
                <Lightbulb className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className={`mt-3 ${homeSection.cardHeading} text-slate-900`}>
                Creative Electronics
              </h3>
              <p className={homeSection.cardBody}>
                RGB Mood Lamps, beginner Python games, and safe breadboard colour circuits.
              </p>
            </div>

            <div className={`${homeSection.card} ${homeSection.cardPadding}`}>
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#EAF0E9] text-[#183D35]">
                <Lightbulb className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className={`mt-3 ${homeSection.cardHeading} text-slate-900`}>
                Robotics & Sensors
              </h3>
              <p className={homeSection.cardBody}>
                Arduino Smart Street Lights (LDR), ultrasonic alarms, and 2WD obstacle rovers.
              </p>
            </div>

            <div className={`${homeSection.card} ${homeSection.cardPadding} sm:col-span-2`}>
              <h3 className={`${homeSection.cardHeading} text-slate-900`}>
                Connected Projects & AI
              </h3>
              <p className={homeSection.cardBody}>
                Wi-Fi IoT weather &amp; plant telemetry dashboards, Python problem-solving, and introductory Machine Learning classifiers.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
