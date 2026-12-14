import { homeSection } from "./sectionStyles";
import { ChevronRight } from "lucide-react";
import styles from "./CourseKitExplainer.module.css";

const steps = [
  {
    step: "Step 1",
    mobileTitle: "Choose your course",
    mobileDescription: "Watch the free introduction, then choose Course Only or Course + Kit.",
    artwork: "lesson",
    title: "Choose a project",
    description: "Watch the free introduction. Pick Course Only if you have the parts, or choose Course + Kit.",
  },
  {
    step: "Step 2",
    mobileTitle: "Get the matching kit",
    mobileDescription: "Course + Kit includes the project parts. Delivery starts when checkout opens.",
    artwork: "parts",
    title: "Unpack the kit",
    description: "The rover kit includes motors, wheels and a distance sensor. Delivery starts when checkout opens.",
  },
  {
    step: "Step 3",
    mobileTitle: "Build and test",
    mobileDescription: "Follow the guided lessons to build your project. Try the quizzes in the course preview.",
    artwork: "rover",
    title: "Build and test",
    description: "Follow the lesson to wire your rover. Put a book in its path and test whether it turns in time.",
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
            <span className="md:hidden">No hunting for parts in electronics markets or guessing wiring diagrams.</span>
            <span className="hidden md:inline">See how a robotics lesson turns into a rover that can steer around obstacles.</span>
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
                    <span className="md:hidden">{item.mobileTitle}</span>
                    <span className="hidden md:inline">{item.title}</span>
                  </h3>
                  <p className={homeSection.cardBody}>
                    <span className="md:hidden">{item.mobileDescription}</span>
                    <span className="hidden md:inline">{item.description}</span>
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
