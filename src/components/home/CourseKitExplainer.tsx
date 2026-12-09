import { Laptop, Package, Wrench } from "lucide-react";

const steps = [
  {
    step: "Step 1",
    title: "Order Course or Course + Kit",
    description:
      "Choose a project that interests your child and pick 'Course Only' or 'Course + Kit'. Watch the free course introduction before choosing.",
    icon: Laptop,
    color: "bg-[#EAF0E9] text-[#183D35]",
  },
  {
    step: "Step 2",
    title: "Kit Arrives Safely at Home",
    description:
      "The Course + Kit option includes hardware for the project. Kit delivery opens with live checkout.",
    icon: Package,
    color: "bg-[#FFF1E4] text-[#C44D08]",
  },
  {
    step: "Step 3",
    title: "Learn & Build Guided Projects",
    description:
      "Explore the syllabus and try the module checks and final assessment in the course preview.",
    icon: Wrench,
    color: "bg-[#EAF3E9] text-[#246447]",
  },
];

export function CourseKitExplainer() {
  return (
    <section className="border-y border-slate-200 bg-slate-50 py-12 md:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-wider text-[#183D35]">
            How Course + Kit Works
          </p>
          <h2 className="mt-1 font-heading text-2xl font-bold text-slate-900 sm:text-3xl">
            From Screen to Working Hardware in 3 Steps
          </h2>
          <p className="mt-2 text-sm text-slate-600 sm:text-base">
            No hunting for parts in electronics markets or guessing wiring diagrams.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {steps.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs"
              >
                <div className="flex items-center justify-between">
                  <span className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl ${item.color}`}>
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-600">
                    {item.step}
                  </span>
                </div>
                <h3 className="mt-5 font-heading text-lg font-bold text-slate-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
