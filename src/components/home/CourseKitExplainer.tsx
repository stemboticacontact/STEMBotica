import { ChevronRight, Laptop, Package, Wrench } from "lucide-react";
import styles from "./CourseKitExplainer.module.css";

const steps = [
  {
    step: "Step 1",
    title: "Order Course or Course + Kit",
    description:
      "Choose a project that interests your child and pick 'Course Only' or 'Course + Kit'. Watch the free course introduction before choosing.",
    icon: Laptop,
    color: "bg-[#E7F2EA] text-[#215d49]",
  },
  {
    step: "Step 2",
    title: "Kit Arrives Safely at Home",
    description:
      "The Course + Kit option includes hardware for the project. Kit delivery opens with live checkout.",
    icon: Package,
    color: "bg-[#FFF1E4] text-[#9A4719]",
  },
  {
    step: "Step 3",
    title: "Learn & Build Guided Projects",
    description:
      "Explore the syllabus and try the module checks and final assessment in the course preview.",
    icon: Wrench,
    color: "bg-[#E7F2EA] text-[#215d49]",
  },
];

export function CourseKitExplainer() {
  return (
    <section className="border-y border-[#dce8e0] bg-[#f1f7f3] py-10 md:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl text-center">
          <p className="text-xs font-bold uppercase tracking-wider text-[#215d49]">
            How Course + Kit Works
          </p>
          <h2 className="mt-1 text-balance font-heading text-2xl font-bold text-slate-900 sm:text-3xl">
            From Screen to Working Hardware in 3 Steps
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
            No hunting for parts in electronics markets or guessing wiring diagrams.
          </p>
        </div>

        <ol className={`${styles.timeline} mt-7 grid gap-5 md:mt-8 md:grid-cols-3 lg:gap-6`}>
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
                <div className="flex-1 rounded-2xl border border-[#d2e0d7] bg-white p-5 pt-6 shadow-xs md:mt-4 md:pt-5">
                  <p className={`text-xs font-bold ${index === 1 ? "text-[#9A4719]" : "text-[#215d49]"}`}>{item.step}</p>
                  <h3 className="mt-1.5 font-heading text-base font-bold leading-snug text-slate-900 lg:text-lg">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.description}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
