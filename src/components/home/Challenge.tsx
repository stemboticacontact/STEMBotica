"use client";
import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { Bot, BrainCircuit, Lightbulb, CheckCircle2 } from "lucide-react";
import { catalogue } from "@/data/catalogue";
import { homeSection } from "./sectionStyles";
import { StreetLight } from "./challenges/StreetLight";
import type { Activity, Attempt, Props } from "./challenges/Activity";
import { storageKey, restore } from "@/lib/streetLight";
import { legacySolved, validLabels, validProgram } from "@/lib/challenges";
import { measure } from "@/lib/measure";

const registry: Activity[] = [
  {
    id: "light",
    version: 1,
    shortTitle: "Smart Street Light",
    category: "Electronics",
    icon: Lightbulb,
    title: "How does a street light sense darkness?",
    instructions: "Move the daylight slider below 40% to switch on the lamp.",
    outcomes: ["Light sensors", "Input and output", "Automation", "Conditional logic"],
    component: StreetLight,
    relatedCourseIds: ["course-arduino-ldr"],
    active: true,
    published: true,
    difficulty: "Beginner",
    displayOrder: 1,
  },
  {
    id: "robot",
    version: 1,
    shortTitle: "Guide the Robot",
    category: "Coding & Robotics",
    icon: Bot,
    title: "Program a route to the charger",
    instructions: "Use moves and turns to reach the charger without hitting an obstacle.",
    outcomes: [
      "Algorithms",
      "Sequencing",
      "Direction and orientation",
      "Repetition",
      "Debugging",
      "Problem-solving",
    ],
    component: dynamic<Props>(() => import("./challenges/Robot")),
    relatedCourseIds: ["course-intro-robotics"],
    active: true,
    published: true,
    difficulty: "Beginner",
    displayOrder: 2,
  },
  {
    id: "ai",
    version: 1,
    shortTitle: "Train the AI",
    category: "Artificial Intelligence",
    icon: BrainCircuit,
    title: "How does a model learn?",
    instructions: "Label fruit, test a prediction, then change the examples and compare.",
    outcomes: [
      "Artificial intelligence",
      "Training data",
      "Classification",
      "Prediction",
      "Testing and improvement",
    ],
    component: dynamic<Props>(() => import("./challenges/Classifier")),
    relatedCourseIds: ["course-ai-basics"],
    active: true,
    published: true,
    difficulty: "Beginner",
    displayOrder: 3,
  },
];
const activities = registry
  .filter((c) => c.active && c.published)
  .sort((a, b) => a.displayOrder - b.displayOrder);
const key = "stembotica:activities:v2";
const version = (item: Activity) => item.id + "-" + item.version;
type Progress = { selected: string; attempts: Record<string, Attempt> };
const empty: Progress = { selected: activities[0]?.id, attempts: {} };
function read(): Progress {
  try {
    const saved = JSON.parse(localStorage.getItem(key) ?? "null");
    if (!saved) {
      const old = restore(localStorage.getItem(storageKey));
      return {
        ...empty,
        attempts: { "light-1": { done: legacySolved(old), daylight: old.step === 1 ? old.daylight : 80 } },
      };
    }
    const attempts: Progress["attempts"] = {};
    for (const item of activities) {
      const a = saved.attempts?.[version(item)];
      if (!a || typeof a !== "object") continue;
      attempts[version(item)] = {
        done: a.done === true,
        daylight: Number.isInteger(a.daylight) && a.daylight >= 0 && a.daylight <= 100 ? a.daylight : 80,
        program: validProgram(a.program) ? a.program : [],
        labels: validLabels(a.labels) ? a.labels : undefined,
        trained: a.trained === true,
        tested: validLabels(a.tested) ? a.tested : undefined,
      };
    }
    return { selected: saved.selected, attempts };
  } catch {
    return empty;
  }
}
export function Challenge() {
  const [state, set] = useState(empty);
  const [epoch, reset] = useState(0);
  const tabs = useRef<HTMLDivElement>(null);
  useEffect(() => set(read()), []);
  const index = Math.max(
    0,
    activities.findIndex((a) => a.id === state.selected),
  );
  const item = activities[index];
  if (!item) return null;
  const Component = item.component;
  const attempt = state.attempts[version(item)] ?? {};
  function write(value: Progress) {
    set(value);
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      /* Session only */
    }
  }
  function choose(i: number) {
    const next = activities[(i + activities.length) % activities.length];
    write({ ...state, selected: next.id });
    tabs.current?.querySelectorAll("button")[activities.indexOf(next)].focus({ preventScroll: true });
  }
  function save(change: Attempt) {
    if (!state.attempts[version(item)]) measure("challenge_start", item.id);
    if (change.done && !attempt.done) measure("challenge_complete", item.id);
    write({ ...state, attempts: { ...state.attempts, [version(item)]: { ...attempt, ...change } } });
  }
  function restart() {
    measure("challenge_restart", item.id);
    const attempts = { ...state.attempts };
    delete attempts[version(item)];
    write({ ...state, attempts });
    reset((v) => v + 1);
    tabs.current?.querySelectorAll("button")[index].focus();
  }
  const related = catalogue.find((c) => item.relatedCourseIds.includes(c.id));
  return (
    <section
      id="challenge"
      aria-labelledby="activity-heading"
      className="scroll-mt-20 bg-white py-8 md:py-10"
    >
      <div className={homeSection.container}>
        <header className="mx-auto max-w-3xl text-center">
          <h2 id="activity-heading" className={homeSection.heading + " text-slate-900"}>
            Experience STEM in Action
          </h2>
          <p className={homeSection.intro + " text-pretty text-slate-600"}>
            Discover how STEM concepts come to life through interactive activities. Experiment, solve problems
            and explore technology — right in your browser.
          </p>
        </header>
        <div
          ref={tabs}
          role="tablist"
          aria-label="STEM activities"
          className="mx-auto mt-5 grid max-w-2xl scroll-mt-20 grid-cols-3 gap-1 rounded-xl bg-brand-primary-light p-1"
          onKeyDown={(e) => {
            const nav: Record<string, number> = {
              ArrowLeft: index - 1,
              ArrowRight: index + 1,
              Home: 0,
              End: activities.length - 1,
            };
            if (e.key in nav) {
              e.preventDefault();
              choose(nav[e.key]);
            }
          }}
        >
          {activities.map(({ icon: Icon, ...a }, i) => (
            <button
              key={a.id}
              id={a.id + "-tab"}
              role="tab"
              aria-selected={index === i}
              aria-controls="activity"
              tabIndex={index === i ? 0 : -1}
              onClick={() => choose(i)}
              className="flex min-h-11 min-w-0 flex-col items-center justify-center gap-1 rounded-lg px-1 py-2 text-center text-xs font-semibold text-brand-primary hover:bg-white aria-selected:bg-brand-primary aria-selected:text-white sm:flex-row sm:gap-2 sm:text-sm"
            >
              {state.attempts[version(activities[i])]?.done ? (
                <CheckCircle2 size={18} role="img" aria-label="Completed" className="shrink-0" />
              ) : (
                <Icon size={18} className="shrink-0" aria-hidden="true" />
              )}
              <span className="text-balance">{a.shortTitle}</span>
            </button>
          ))}
        </div>
        <div
          id="activity"
          role="tabpanel"
          aria-labelledby={item.id + "-tab"}
          tabIndex={0}
          className="mx-auto mt-3 grid max-w-5xl grid-cols-1 items-center gap-3 rounded-2xl border border-slate-200 bg-white p-3 shadow-xs sm:p-5 md:grid-cols-2 md:gap-6 lg:gap-8"
        >
          <Component
            key={item.id + epoch}
            item={item}
            attempt={attempt}
            save={save}
            retry={restart}
            next={() => {
              choose(index + 1);
              tabs.current?.scrollIntoView({ block: "nearest" });
            }}
            related={related && `/courses/${related.slug}`}
          />
        </div>
      </div>
    </section>
  );
}
