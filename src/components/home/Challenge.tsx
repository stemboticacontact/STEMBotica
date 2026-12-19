import { catalogue } from "@/data/catalogue";
import { homeSection } from "./sectionStyles";
import { StreetLight } from "./challenges/StreetLight";

export function Challenge() {
  const related = catalogue.find((course) => course.id === "course-arduino-ldr");

  return (
    <section
      id="challenge"
      aria-labelledby="activity-heading"
      className="scroll-mt-20 bg-white py-8 md:py-10"
    >
      <div className={homeSection.container}>
        <header className="text-center">
          <h2 id="activity-heading" className={homeSection.heading + " text-slate-900"}>
            Experience STEM in Action
          </h2>
          <p className={homeSection.intro + " text-pretty text-slate-600"}>
            Try a virtual experiment and discover how technology works.
          </p>
        </header>
        <StreetLight relatedHref={related && "/courses/" + related.slug} />
      </div>
    </section>
  );
}
