import { Cog, Lightbulb, Rocket, Search } from "lucide-react";
import { homeSection } from "./sectionStyles";
import styles from "./LearningRoadmap.module.css";

const stages = [
  {
    name: "Foundation",
    icon: Lightbulb,
    focus: "Discover the Fundamentals",
    description: "Develop a strong understanding of core STEM concepts and logical thinking.",
    compact: "Learn STEM basics and logical thinking.",
  },
  {
    name: "Explorer",
    icon: Search,
    focus: "Experiment & Explore",
    description: "Explore new technologies through hands-on learning and experimentation.",
    compact: "Explore new tools by testing ideas.",
  },
  {
    name: "Creator",
    icon: Cog,
    focus: "Design & Build",
    description: "Apply knowledge and creativity to design and build working solutions.",
    compact: "Use your skills to bring ideas to life.",
  },
  {
    name: "Innovator",
    icon: Rocket,
    focus: "Innovate & Solve",
    description: "Develop original ideas and solve real-world challenges independently.",
    compact: "Solve real problems in your own way.",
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
          {stages.map(({ name, icon: Icon, focus, description, compact }) => (
            <li key={name} className={styles.stage}>
              <span className={styles.marker} aria-hidden="true"><Icon size={25} /></span>
              <div className="w-full min-w-0">
                <h3 className="font-heading text-xl font-bold text-slate-900">{name}</h3>
                <p className="mt-1 text-sm font-semibold text-brand-primary md:min-h-10 xl:min-h-0">{focus}</p>
                <p className={`${homeSection.cardBody} @container text-balance xl:-mx-2`}>
                  <span className="@[17.875rem]:hidden">{compact}</span>
                  <span className="hidden @[17.875rem]:inline">{description}</span>
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
