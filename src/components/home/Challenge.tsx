"use client";
import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { Bot, BrainCircuit, Lightbulb, CheckCircle2, RotateCcw } from "lucide-react";
import { catalogue } from "@/data/catalogue";
import { homeSection } from "./sectionStyles";
import { StreetLight } from "./challenges/StreetLight";
import type { Activity, Attempt, Props } from "./challenges/Activity";
import { storageKey, restore } from "@/lib/streetLight";
import { legacySolved, validLabels, validProgram } from "@/lib/challenges";
import { measure } from "@/lib/measure";
import { Button } from "@/components/ui/Button";

const registry: Activity[] = [
  {
    id: "light",
    version: 1,
    shortTitle: "Smart Street Light",
    category: "Electronics",
    icon: Lightbulb,
    title: "Can You Make the Street Light Turn On?",
    instructions:
      "This automatic street light turns on when daylight drops below 40%. Move the daylight slider and see if you can make the lamp light up.",
    objective: "Connect a sensor input to a lamp output.",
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
    title: "Can You Guide the Robot?",
    instructions:
      "Create a sequence of commands to help the robot reach its charging station without hitting an obstacle.",
    objective: "Plan an algorithm, run it and debug the steps.",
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
    title: "Can You Teach a Computer?",
    instructions:
      "Give the computer examples, train your model and test whether it can recognise something new.",
    objective: "Compare predictions after changing the examples.",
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
  const complete = activities.every((a) => state.attempts[version(a)]?.done);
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
  function restart(all: boolean) {
    measure("challenge_restart", all ? "all" : item.id);
    const attempts = { ...state.attempts };
    delete attempts[version(item)];
    write(all ? empty : { ...state, attempts });
    reset((v) => v + 1);
    tabs.current?.querySelectorAll("button")[all ? 0 : index].focus();
  }
  const related = catalogue.find((c) => item.relatedCourseIds.includes(c.id));
  return (
    <section id="challenge" className={homeSection.spacing + " bg-white"}>
      <div className={homeSection.container}>
        <p className={homeSection.eyebrow + " text-[#b84b0b]"}>Interactive STEM Challenges</p>
        <h2 className={homeSection.heading + " mt-1 text-slate-900"}>Think you can solve this?</h2>
        <p className={homeSection.intro}>
          Explore different technologies through fun, interactive challenges. Experiment, solve problems and
          discover how things work.
        </p>
        <div
          ref={tabs}
          role="tablist"
          aria-label="STEM activities"
          className="mt-6 grid gap-2 sm:grid-cols-3"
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
              className="flex items-center gap-2 rounded-xl border border-slate-200 px-3 py-2 text-left text-brand-primary hover:border-brand-green aria-selected:border-brand-primary aria-selected:bg-brand-primary aria-selected:text-white sm:p-4"
            >
              <Icon size={24} className="shrink-0" aria-hidden="true" />
              <span className="flex flex-1 flex-wrap items-center justify-between gap-x-2 sm:block">
                <strong className="block text-sm lg:text-base">{a.shortTitle}</strong>
                <span className="text-xs">{a.category}</span>
              </span>
              {state.attempts[version(activities[i])]?.done && (
                <CheckCircle2 size={18} role="img" aria-label="Completed" className="shrink-0" />
              )}
            </button>
          ))}
        </div>
        <div
          id="activity"
          role="tabpanel"
          aria-labelledby={item.id + "-tab"}
          tabIndex={0}
          className="mt-4 grid items-center gap-6 rounded-2xl border border-brand-secondary bg-white p-4 shadow-sm sm:p-7 lg:grid-cols-2 lg:gap-10"
        >
          <Component
            key={item.id + epoch}
            item={item}
            attempt={attempt}
            save={save}
            retry={() => restart(false)}
            next={() => {
              choose(index + 1);
              tabs.current?.scrollIntoView({ block: "nearest" });
            }}
            related={related && `/courses/${related.slug}`}
          />
        </div>
        <div className="flex items-center justify-between gap-2 pt-2 text-sm text-brand-primary">
          <span role="status">
            {activities.filter((a) => state.attempts[version(a)]?.done).length} of {activities.length}{" "}
            complete
          </span>
          <button onClick={() => restart(true)} className="flex min-h-11 items-center gap-2 font-semibold">
            <RotateCcw size={16} />
            Restart all
          </button>
        </div>
        {complete && (
          <div className="mt-3 rounded-xl bg-brand-primary-light p-5 text-brand-primary">
            <h3 className="text-xl font-bold" role="status">
              Three challenges. Three technologies. One curious mind.
            </h3>
            <p className="my-3">
              You’ve explored electronics, coding and artificial intelligence. Discover what you can build
              next.
            </p>
            <div className="flex flex-wrap items-center gap-4 text-sm font-semibold">
              <Button href="/courses">Explore Courses</Button>
              <button onClick={() => restart(true)}>Try Again</button>
              <button
                onClick={() => {
                  choose(0);
                  tabs.current?.scrollIntoView();
                }}
              >
                Revisit Challenges
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
