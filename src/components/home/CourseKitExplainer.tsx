import { Button } from "@/components/ui/Button";
import { release } from "@/data/release";
import { homeSection } from "./sectionStyles";
import { ChevronRight } from "lucide-react";
import styles from "./CourseKitExplainer.module.css";

const steps = [
  {
    step: "Step 1",
    artwork: "lesson",
    title: "Choose Your Course",
    description: "Explore the course, watch a free lesson and select Course Only or Course + Kit where available.",
  },
  {
    step: "Step 2",
    artwork: "parts",
    title: release.shipping ? "Receive Your Kit" : "Gather Your Components",
    description: !release.shipping ? "Check the project guide for compatible parts or ask us about standalone kits and bundles." : "Get the matching electronic components and hardware required to complete your projects.",
  },
  {
    step: "Step 3",
    artwork: "rover",
    title: "Build and Experiment",
    description: "Follow the guided lessons, assemble your project, test your creation and explore new possibilities.",
  },
];

export function CourseKitExplainer() {
  return (
    <section id="hardware-steps" className={`${homeSection.spacing} scroll-mt-24 border-y border-[#dce8e0] bg-[#f1f7f3]`}>
      <div className={homeSection.container}>
        <div className="mx-auto max-w-5xl text-center">
          <p className={`${homeSection.eyebrow} text-[#215d49]`}>
            How Course + Kit Works
          </p>
          <h2 className={`mt-1 text-balance ${homeSection.heading} text-slate-900`}>
            From Screen to Working Hardware in 3 Steps
          </h2>
          <p className={`${homeSection.intro} text-slate-600`}>
            See how a robotics lesson turns into a rover that can steer around obstacles.
          </p>
        </div>

        <ol className={`${styles.timeline} ${homeSection.grid} md:grid-cols-3`}>
          {steps.map((item, index) => {
            return (
              <li key={item.step} className={`${styles.step} flex min-w-0 flex-col`}>
                <div
                  aria-hidden="true"
                  className={styles.artwork}
                  style={{ backgroundImage: `url(${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/step-${item.artwork}.webp)` }}
                />
                {index < steps.length - 1 && (
                  <span className={styles.arrow} aria-hidden="true">
                    <ChevronRight className="size-3.5" />
                  </span>
                )}
                <div className={`${styles.content} ${homeSection.card} ${homeSection.cardPadding} card-elevation flex-1 pt-6 md:mt-4 md:pt-5`}>
                  <p className={`text-xs font-bold ${index === 1 ? "text-[#9A4719]" : "text-[#215d49]"}`}>{item.step}</p>
                  <h3 className={`mt-1.5 ${homeSection.cardHeading} text-slate-900`}>
                    {item.title}
                  </h3>
                  <p className={homeSection.cardBody}>
                    {item.description}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
        <div className="mt-6 text-center">
          <p className="mb-4 text-sm leading-relaxed text-slate-700">Already have the components? Choose Course Only and start learning with your existing hardware.<br/>Software-only courses don’t require a physical kit.</p>
          <Button href="/kits" variant="outline">Explore STEM Kits</Button>
        </div>
      </div>
    </section>
  );
}
