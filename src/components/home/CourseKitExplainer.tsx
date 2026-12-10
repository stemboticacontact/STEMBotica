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
    <section className="border-y border-[#dce8e0] bg-[#f1f7f3] py-12 lg:pb-[4.25rem]">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12 xl:px-16">
        <div className="mx-auto max-w-5xl text-center">
          <p className="text-sm font-bold uppercase tracking-wider text-[#215d49] lg:text-base">
            How Course + Kit Works
          </p>
          <h2 className="mt-4 text-balance font-heading text-2xl font-bold text-slate-900 sm:text-3xl lg:text-[clamp(2rem,3.1vw,2.75rem)] lg:leading-tight">
            From Screen to Working Hardware in 3 Steps
          </h2>
          <p className="mt-3 text-base text-slate-600 lg:text-xl">
            No hunting for parts in electronics markets or guessing wiring diagrams.
          </p>
        </div>

        <ol className={`${styles.timeline} mt-8 grid gap-5 md:grid-cols-3 lg:mt-12 lg:gap-8`}>
          {steps.map((item, index) => {
            const Icon = item.icon;
            return (
              <li key={item.step} className={`${styles.step} flex min-w-0 flex-col`}>
                <div className={styles.trace} aria-hidden="true" />
                {index < steps.length - 1 && (
                  <span className={styles.arrow} aria-hidden="true">
                    <ChevronRight className="size-4" />
                  </span>
                )}
                <span className={`${styles.node} ${item.color} grid size-14 place-items-center rounded-full border-2 md:size-20 lg:size-[5.75rem]`} aria-hidden="true">
                  <Icon className="size-7 md:size-9 lg:size-11" strokeWidth={1.6} />
                </span>
                <div className="flex-1 rounded-[1.25rem] border border-[#d2e0d7] bg-white p-5 md:mt-5 lg:p-7">
                  <p className={`text-sm font-bold lg:text-base ${index === 1 ? "text-[#9A4719]" : "text-[#215d49]"}`}>{item.step}</p>
                  <h3 className="mt-1.5 font-heading text-lg font-bold leading-snug text-slate-900 lg:text-[1.375rem]">{item.title}</h3>
                  <p className="mt-3 text-base leading-relaxed text-slate-600 lg:mt-4 lg:text-lg">{item.description}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
