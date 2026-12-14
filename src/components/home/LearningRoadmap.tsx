import { ArrowRight, Bot, CodeXml, Cpu, Rocket } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { homeSection } from "./sectionStyles";
import styles from "./LearningRoadmap.module.css";

const stages = [
  {
    name: "Foundation",
    icon: CodeXml,
    focus: "Coding basics",
    example: "Build a Python quiz that checks answers and keeps score.",
  },
  {
    name: "Explorer",
    icon: Cpu,
    focus: "Arduino & sensors",
    example: "Use a light sensor to switch on a model street light at dusk.",
  },
  {
    name: "Creator",
    icon: Bot,
    focus: "Robotics & automation",
    example: "Combine sensors, motors and code to steer a rover around obstacles.",
  },
  {
    name: "Innovator",
    icon: Rocket,
    focus: "IoT & AI",
    example: "Send room temperature readings to a dashboard or train an AI model to sort images.",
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
          Follow the four stages at your own pace or start with a project that interests you.
        </p>
        <ol className="my-7 grid md:my-9 md:grid-cols-4">
          {stages.map(({ name, icon: Icon, focus, example }) => (
            <li key={name} className={styles.stage}>
              <span className={styles.marker} aria-hidden="true"><Icon size={25} /></span>
              <div>
                <h3 className="font-heading text-xl font-bold text-slate-900">{name}</h3>
                <p className="mt-1 text-sm font-semibold text-brand-primary">{focus}</p>
                <p className={homeSection.cardBody}>{example}</p>
              </div>
            </li>
          ))}
        </ol>
        <Button href="/courses" variant="secondary">
          Explore all courses <ArrowRight size={17} aria-hidden="true" />
        </Button>
      </div>
    </section>
  );
}
