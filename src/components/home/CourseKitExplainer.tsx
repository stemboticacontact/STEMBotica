import { Button } from "@/components/ui/Button";
import { homeSection } from "./sectionStyles";
import { ChevronRight } from "lucide-react";
import styles from "./CourseKitExplainer.module.css";

const steps = [
  {
    step: "Step 1",
    artwork: "lesson",
    title: "Understand the Concept",
    description:
      "Discover the science and logic behind each project through guided lessons and practical demonstrations.",
  },
  {
    step: "Step 2",
    artwork: "simulation",
    title: "Build Virtually",
    description:
      "Create, test and improve your projects using interactive simulations and online learning tools.",
  },
  {
    step: "Step 3",
    artwork: "rover",
    title: "Build Physically",
    description:
      "Use components you already own or choose a compatible STEMBotica kit to create a working physical project.",
  },
];

export function CourseKitExplainer() {
  return (
    <section
      id="hardware-steps"
      className={`${homeSection.spacing} scroll-mt-24 border-y border-[#dce8e0] bg-[#f1f7f3]`}
    >
      <div className={homeSection.container}>
        <div className="mx-auto max-w-5xl text-center">
          <p className={`${homeSection.eyebrow} text-[#215d49]`}>Flexible Learning</p>
          <h2 className={`mt-1 text-balance ${homeSection.heading} text-slate-900`}>
            One Course. Two Ways to Build.
          </h2>
          <p className={`${homeSection.intro} text-slate-600`}>
            Explore concepts through virtual simulations and bring your projects to life with physical
            components whenever you&apos;re ready.
          </p>
        </div>

        <ol className={`${styles.timeline} ${homeSection.grid} md:grid-cols-3`}>
          {steps.map((item, index) => {
            return (
              <li key={item.step} className={`${styles.step} flex min-w-0 flex-col`}>
                <div
                  aria-hidden="true"
                  className={styles.artwork}
                  style={{
                    backgroundImage: `url(${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/step-${item.artwork}.${item.artwork === "simulation" ? "svg" : "webp"})`,
                  }}
                />
                {index < steps.length - 1 && (
                  <span className={styles.arrow} aria-hidden="true">
                    <ChevronRight className="size-3.5" />
                  </span>
                )}
                <div
                  className={`${styles.content} ${homeSection.card} ${homeSection.cardPadding} card-elevation flex-1 pt-6 md:mt-4 md:pt-5`}
                >
                  <p className={`text-xs font-bold ${index === 1 ? "text-[#9A4719]" : "text-[#215d49]"}`}>
                    {item.step}
                  </p>
                  <h3 className={`mt-1.5 ${homeSection.cardHeading} text-slate-900`}>{item.title}</h3>
                  <p className={homeSection.cardBody}>{item.description}</p>
                </div>
              </li>
            );
          })}
        </ol>
        <div className="mt-6 text-center">
          <p className="mb-4 text-sm leading-relaxed text-slate-700">
            Your course includes both learning methods wherever applicable.
            <br />
            Hardware kits are optional unless specifically required.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Button href="/courses">Explore Courses</Button>
            <Button href="/kits" variant="outline">
              Explore STEM Kits
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
