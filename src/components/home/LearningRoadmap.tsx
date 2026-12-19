"use client";
import { useState } from "react";
import { ChevronDown } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { catalogue } from "@/data/catalogue";
import { measure } from "@/lib/measure";
import { Cog, Lightbulb, Rocket, Search } from "lucide-react";
import { homeSection } from "./sectionStyles";
import styles from "./LearningRoadmap.module.css";

const stages = [
  {
    name: "Foundation",
    skills: "Logical thinking, sequencing, observation and core STEM concepts",
    start: "No experience needed. Start by noticing cause and effect.",
    example: "Trace how closing a switch completes a circuit and lights an LED.",
    icon: Lightbulb,
    focus: "Discover the Fundamentals",
    description: "Learn core STEM concepts and practise breaking problems into steps.",
    compact: "Learn STEM basics with guided practice.",
  },
  {
    name: "Explorer",
    skills: "Experimentation, prediction, pattern recognition and testing",
    start: "You can follow a simple sequence and describe what changed.",
    example: "Vary daylight in the simulator and predict when the lamp will turn on.",
    icon: Search,
    focus: "Experiment & Explore",
    description: "Build on the basics by testing ideas and observing what changes.",
    compact: "Test ideas and see what changes.",
  },
  {
    name: "Creator",
    skills: "Project planning, combining concepts, programming and troubleshooting",
    start: "You can test one change at a time and explain the result.",
    example: "Test a light-control rule virtually, then try it with a sensor and LED if you have the parts.",
    icon: Cog,
    focus: "Design & Build",
    description: "Combine what you have learned to plan, build and improve a project.",
    compact: "Plan, build and improve a project.",
  },
  {
    name: "Innovator",
    skills: "Independent problem-solving, design thinking and optimisation",
    start: "You can build a working project and identify ways to improve it.",
    example:
      "Design a delay so a passing shadow won’t switch on the street light. Test how long the delay should be.",
    icon: Rocket,
    focus: "Innovate & Solve",
    description: "Choose a real problem, then design and test your own solution.",
    compact: "Design your own fix for a real problem.",
  },
];

export function LearningRoadmap() {
  const [index, setIndex] = useState(-1);
  const active = stages[index];
  const courses = active ? catalogue.filter((c) => c.learningStages.includes(active.name)) : [];
  const details = active && (
    <div key={active.name} className={styles.details}>
      <div>
        <h3 className="text-lg font-bold text-brand-primary">
          {active.name} · {active.focus}
        </h3>
        <p>{active.description}</p>
        <p>
          <strong>Skills</strong> · {active.skills}
        </p>
        <p>
          <strong>Starting point</strong> · {active.start}
        </p>
      </div>
      <div>
        <p>
          <strong>Try this</strong> · {active.example}
        </p>
        {courses.map((c) => (
          <Link
            key={c.id}
            className="block font-medium text-brand-green underline"
            href={`/courses/${c.slug}`}
          >
            {c.title} · {c.hardwareRequirement}
          </Link>
        ))}
        {courses.length > 0 && (
          <Button href={`/courses/?stage=${active.name}`} size="sm">
            Explore Relevant Courses
          </Button>
        )}
      </div>
    </div>
  );
  return (
    <section
      id="learning-pathways"
      aria-labelledby="roadmap-title"
      className={`${homeSection.spacing} scroll-mt-24 bg-white`}
    >
      <div className={`${homeSection.container} md:text-center`}>
        <p className={`${homeSection.eyebrow} text-[#C44D08]`}>Your learning roadmap</p>
        <h2 id="roadmap-title" className={`mt-1 ${homeSection.heading} text-balance text-slate-900`}>
          From curious beginner to confident innovator
        </h2>
        <p className={`${homeSection.intro} text-slate-600`}>
          A progressive learning journey that builds curiosity, develops practical skills and empowers
          learners to turn their ideas into real-world solutions.
        </p>
        <ol className="mt-7 grid md:mt-9 md:grid-cols-4">
          {stages.map(({ name, icon: Icon, focus, description, compact }, i) => (
            <li key={name} className={styles.stage}>
              <button
                type="button"
                className={styles.toggle}
                aria-expanded={i === index}
                aria-label={name}
                onClick={() => {
                  if (i !== index) measure("stage_selected", name);
                  setIndex(i === index ? -1 : i);
                }}
              >
                <span className={styles.marker} aria-hidden="true">
                  <Icon size={25} />
                </span>
                <span className="w-full min-w-0">
                  <span className="inline-flex items-center gap-2 text-xl font-bold text-slate-900">
                    {name}
                    <ChevronDown size={16} className={i === index ? "rotate-180" : ""} />
                  </span>
                  <span className="block mt-1 text-sm font-semibold text-brand-primary md:min-h-10 xl:min-h-0">
                    {focus}
                  </span>
                  <span className={`block ${homeSection.cardBody} @container text-balance xl:-mx-2`}>
                    <span className="@[17.875rem]:hidden">{compact}</span>
                    <span className="hidden @[17.875rem]:inline">{description}</span>
                  </span>
                </span>
              </button>
              {i === index && <div className="md:hidden">{details}</div>}
            </li>
          ))}
        </ol>
        <div className="hidden md:block">{details}</div>
      </div>
    </section>
  );
}
