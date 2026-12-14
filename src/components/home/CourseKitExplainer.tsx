import { homeSection } from "./sectionStyles";
import { ChevronRight, Laptop, Package, Wrench } from "lucide-react";
import styles from "./CourseKitExplainer.module.css";

const steps = [
  {
    step: "Step 1",
    mobileTitle: "Choose your course",
    mobileDescription: "Watch the free introduction, then choose Course Only or Course + Kit.",
    title: "Order Course or Course + Kit",
    description:
      "Choose a project that interests your child and pick 'Course Only' or 'Course + Kit'. Watch the free course introduction before choosing.",
    icon: Laptop,
    color: "bg-[#E7F2EA] text-[#215d49]",
  },
  {
    step: "Step 2",
    mobileTitle: "Get the matching kit",
    mobileDescription: "Course + Kit includes the project parts. Delivery starts when checkout opens.",
    title: "Kit Arrives Safely at Home",
    description:
      "The Course + Kit option includes hardware for the project. Kit delivery opens with live checkout.",
    icon: Package,
    color: "bg-[#FFF1E4] text-[#9A4719]",
  },
  {
    step: "Step 3",
    mobileTitle: "Build and test",
    mobileDescription: "Follow the guided lessons to build your project. Try the quizzes in the course preview.",
    title: "Learn & Build Guided Projects",
    description:
      "Explore the syllabus and try the module checks and final assessment in the course preview.",
    icon: Wrench,
    color: "bg-[#E7F2EA] text-[#215d49]",
  },
];

export function CourseKitExplainer() {
  return (
    <section className={`${homeSection.spacing} border-y border-[#dce8e0] bg-[#f1f7f3]`}>
      <div className={homeSection.container}>
        <div className="mx-auto max-w-5xl text-center">
          <p className={`${homeSection.eyebrow} text-[#215d49]`}>
            How Course + Kit Works
          </p>
          <h2 className={`mt-1 text-balance ${homeSection.heading} text-slate-900`}>
            From Screen to Working Hardware in 3 Steps
          </h2>
          <p className={`${homeSection.intro} text-slate-600`}>
            No hunting for parts in electronics markets or guessing wiring diagrams.
          </p>
        </div>

        <ol className={`${styles.timeline} ${homeSection.grid} md:grid-cols-3`}>
          {steps.map((item, index) => {
            const Icon = item.icon;
            return (
              <li key={item.step} className={`${styles.step} flex min-w-0 flex-col`}>
                <div className={styles.trace} aria-hidden="true" />
                {index < steps.length - 1 && (
                  <span className={styles.arrow} aria-hidden="true">
                    <ChevronRight className="size-3.5" />
                  </span>
                )}
                <span className={`${styles.node} ${item.color} grid size-12 place-items-center rounded-full border-2 md:size-16`} aria-hidden="true">
                  <Icon className="size-6 md:size-8" strokeWidth={1.6} />
                </span>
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
