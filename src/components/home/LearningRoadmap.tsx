import { Cog, Lightbulb, Rocket, Search } from "lucide-react";
import { homeSection } from "./sectionStyles";
import styles from "./LearningRoadmap.module.css";

const stages = [
  {
    name: "Foundation",
    icon: Lightbulb,
    focus: "Discover the Fundamentals",
    description: "Learn to code and wire a circuit.",
  },
  {
    name: "Explorer",
    icon: Search,
    focus: "Experiment & Explore",
    description: "Test ideas with code and sensors.",
  },
  {
    name: "Creator",
    icon: Cog,
    focus: "Design & Build",
    description: "Build and program a robot.",
  },
  {
    name: "Innovator",
    icon: Rocket,
    focus: "Innovate & Solve",
    description: "Solve a problem you care about.",
  },
];

export function LearningRoadmap() {
  return (
    <section id="learning-pathways" aria-labelledby="roadmap-title"
      className={`${homeSection.spacing} scroll-mt-24 bg-white`}>
      <div className={`${homeSection.container} md:text-center`}>
        <p className={`${homeSection.eyebrow} text-[#C44D08]`}>Your learning roadmap</p>
        <h2 id="roadmap-title" className={`mt-1 ${homeSection.heading} text-balance text-slate-900`}>
          From curious beginner to confident innovator
        </h2>
        <p className={`${homeSection.intro} text-slate-600`}>
          A progressive learning journey that builds curiosity, develops practical skills and empowers young learners to turn their ideas into real-world solutions.
        </p>
        <ol className="mt-7 grid md:mt-9 md:grid-cols-4">
          {stages.map(({ name, icon: Icon, focus, description }) => (
            <li key={name} className={styles.stage}>
              <span className={styles.marker} aria-hidden="true"><Icon size={25} /></span>
              <div>
                <h3 className="font-heading text-xl font-bold text-slate-900">{name}</h3>
                <p className="mt-1 text-sm font-semibold text-brand-primary md:min-h-10 xl:min-h-0">{focus}</p>
                <p className={homeSection.cardBody}>{description}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
