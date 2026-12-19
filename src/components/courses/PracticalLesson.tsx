"use client";
import { useState } from "react";
import Link from "next/link";
import { practicals } from "@/data/practicals";
import { recommended, type PublicCourse } from "@/data/catalogue";
import { useLearning } from "@/lib/useLearning";
import { RoverDemo } from "./RoverDemo";
import { StreetScene } from "@/components/home/challenges/StreetScene";
import { lampOn, adjust, initial } from "@/lib/streetLight";

function LightExperiment() {
  const [daylight, set] = useState(80);
  const on = lampOn(adjust(initial(), daylight));
  return (
    <div className="max-w-md">
      <StreetScene daylight={daylight} on={on} />
      <label>
        Daylight · {daylight}% · Lamp {on ? "ON" : "OFF"}
        <input
          className="block h-11 w-full accent-brand-green"
          type="range"
          min="0"
          max="100"
          value={daylight}
          onChange={(e) => set(+e.target.value)}
        />
      </label>
      <p>Illustrative daylight level. The lamp turns on below 40%.</p>
    </div>
  );
}
export function PracticalLesson({ course, track = false }: { course: PublicCourse; track?: boolean }) {
  const lesson = practicals[course.slug];
  const [route, choose] = useState<"virtual" | "hardware">(lesson?.virtual ? "virtual" : "hardware");
  const { completed, mark, notice, percent } = useLearning(course.slug);
  const kit = recommended(course)[0];
  if (!lesson || (!track && !lesson.virtual && !lesson.hardware)) return null;
  const tutorial = lesson[route];
  function completion(id: string, label: string) {
    return (
      track && (
        <button
          className="min-h-11 rounded-lg border border-brand-primary bg-white px-3 py-2 font-semibold text-brand-green disabled:border-brand-secondary"
          disabled={completed.includes(id)}
          onClick={() => mark(id)}
        >
          {completed.includes(id) ? "Completed · " : "Mark complete · "}
          {label}
        </button>
      )
    );
  }
  return (
    <section
      className="my-6 space-y-4 rounded-2xl border border-slate-200 bg-white p-4 text-sm leading-relaxed sm:p-6"
      id="practical"
    >
      <h2 className="text-xl font-bold text-brand-primary">Put the concept into practice</h2>
      <p>{lesson.concept}</p>
      {track && (
        <>
          <p role="status">
            Practice progress · {percent}% {notice}
          </p>
          {completion("concept", "Concept")}
        </>
      )}
      {lesson.virtual && lesson.hardware && (
        <>
          <div role="group" aria-label="Practical route" className="flex flex-wrap gap-2">
            {(["virtual", "hardware"] as const).map((r) => (
              <button
                key={r}
                aria-pressed={route === r}
                onClick={() => {
                  choose(r);
                  if (track) mark("attempted-" + r);
                }}
                className="min-h-11 rounded-lg bg-brand-primary-light px-3 font-semibold text-brand-primary aria-pressed:bg-brand-primary aria-pressed:text-white"
              >
                {r === "virtual" ? "Virtual Practical" : "Hardware Practical"}
              </button>
            ))}
          </div>
          <p>Either route covers this introductory outcome. You can try both.</p>
        </>
      )}
      {tutorial && (
        <div key={route} className="space-y-3">
          {!(lesson.virtual && lesson.hardware) && (
            <h3 className="font-bold">{route === "hardware" ? "Hardware Practical" : "Virtual Practical"}</h3>
          )}
          {tutorial.safety && <p className="rounded-xl bg-amber-50 p-3">{tutorial.safety}</p>}
          {tutorial.video && (
            <video
              controls
              playsInline
              preload="none"
              className="w-full"
              src={(process.env.NEXT_PUBLIC_BASE_PATH || "") + tutorial.video}
            />
          )}
          <ol className="list-decimal space-y-1 pl-5">
            {tutorial.steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
          {tutorial.simulator === "rover" && <RoverDemo />}
          {tutorial.simulator === "light" && <LightExperiment />}
          {tutorial.external?.verified && (
            <p>
              {tutorial.external.requirements}{" "}
              <a href={tutorial.external.url} target="_blank" rel="noopener noreferrer" className="underline">
                Open in {tutorial.external.name} ↗
              </a>
            </p>
          )}
          {tutorial.resources?.map((file) => (
            <a
              key={file.path}
              className="block underline"
              download
              href={(process.env.NEXT_PUBLIC_BASE_PATH || "") + file.path}
            >
              {file.label}
            </a>
          ))}
          <p>
            <strong>Test</strong> · {tutorial.test}
          </p>
          <p>
            <strong>Troubleshooting</strong> · {tutorial.troubleshooting}
          </p>
          {route === "hardware" && (
            <div className="space-y-2 rounded-xl bg-brand-primary-light p-4">
              <strong>Want to build this project physically?</strong>
              <p>Use your own compatible components{kit ? " or explore a matching kit" : ""}.</p>
              <details>
                <summary className="cursor-pointer font-semibold">View Required Components</summary>
                <ul className="list-disc pl-5">
                  {course.requiredComponents.map((part) => (
                    <li key={part}>{part}</li>
                  ))}
                </ul>
              </details>
              {kit && (
                <Link
                  className="inline-block py-1 font-semibold text-brand-green underline"
                  href={`/kits/${kit.slug}`}
                >
                  Explore Compatible Kit
                </Link>
              )}
            </div>
          )}
          {completion(route, route === "hardware" ? "Hardware practical" : "Virtual practical")}
        </div>
      )}
      <p>
        <strong>Independent challenge</strong> · {lesson.challenge}
      </p>
      {completion("project", "Independent project")}
    </section>
  );
}
