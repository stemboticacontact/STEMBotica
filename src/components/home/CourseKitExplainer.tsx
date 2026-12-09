import { Laptop, Package, Wrench } from "lucide-react";

const steps = [
  {
    step: "Step 1",
    title: "Order Course or Course + Kit",
    description:
      "Choose your child's class level and pick 'Course Only' or 'Course + Kit'. Start Module 1 on Tinkercad simulations right away.",
    icon: Laptop,
    color: "bg-[#EAF0E9] text-[#183D35]",
  },
  {
    step: "Step 2",
    title: "Kit Arrives Safely at Home",
    description:
      "Our team packs pre-tested, solderless 5V components with printed pinout cards and delivers them to your doorstep.",
    icon: Package,
    color: "bg-[#FFF1E4] text-[#C44D08]",
  },
  {
    step: "Step 3",
    title: "Learn & Build Guided Projects",
    description:
      "Follow bilingual (English/Hindi) video lessons step-by-step, test your working gadget or robot, and earn a completion certificate.",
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
