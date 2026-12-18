import { catalogue } from "@/data/catalogue";
import { activeNow, type WindowDates } from "@/data/release";
import { homeSection } from "./sectionStyles";
import { StreetLight } from "./challenges/StreetLight";

const registry: (WindowDates & {
  id: string;
  title: string;
  description: string;
  topic: string;
  difficulty: string;
  courseId: string;
  outcomes: string[];
  component: typeof StreetLight;
  published: boolean;
  featured: boolean;
  displayOrder: number;
})[] = [
  {
    id: "street-light",
    title: "Can You Make the Street Light Turn On?",
    description: "Explore a concept, experiment with it and discover how things work.",
    topic: "Electronics",
    difficulty: "Beginner",
    courseId: "course-arduino-ldr",
    outcomes: ["Sensors", "Input and output", "Conditional logic", "Experimentation", "Debugging"],
    component: StreetLight,
    published: true,
    featured: true,
    displayOrder: 1,
  },
];

export function Challenge() {
  const current = registry
    .filter((c) => c.published && c.featured && activeNow(c))
    .sort((a, b) => a.displayOrder - b.displayOrder)[0];
  if (!current) return null;
  const Activity = current.component;
  const course = catalogue.find((c) => c.id === current.courseId);
  return (
    <section id="challenge" className={homeSection.spacing + " bg-white"}>
      <div className={homeSection.container}>
        <p className={homeSection.eyebrow + " text-[#b84b0b]"}>Interactive STEM Challenge</p>
        <h2 className={homeSection.heading + " mt-1 text-slate-900"}>Think you can solve this?</h2>
        <p className={homeSection.intro}>{current.description}</p>
        <div className="mt-7 rounded-2xl border border-brand-secondary bg-white p-4 shadow-sm sm:p-7">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-lg font-bold text-brand-primary sm:text-xl">{current.title}</h3>
            <span className="text-xs font-semibold text-brand-green">
              {current.difficulty} · {current.topic}
            </span>
          </div>
          <Activity related={course && `/courses/${course.slug}`} outcomes={current.outcomes} />
        </div>
      </div>
    </section>
  );
}
