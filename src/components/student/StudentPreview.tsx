"use client";

import Link from "next/link";
import { courseCompletion } from "./course-completion";
import { LessonPlayer } from "./LessonPlayer";
import { loadProgress } from "./lesson-progress";
import { previewModules } from "./lesson-data";
import { useSearchParams } from "next/navigation";
import { StudentHub } from "./StudentHub";
import type { Student, Course } from "./learning";
import { PurchasedAccess } from "../workspaces/PurchasedAccess";

// Local fixtures only. The service must eventually supply enrolments and exact expiry dates.
const scenarios = [
  "Personal",
  "School",
  "One course",
  "Ready to start",
  "Expiring soon",
  "Completed without certificate",
  "New personal",
  "New school",
  "All completed",
  "Expired",
  "Renewed",
] as const;
function sample(scenario: string, today: string): Student {
  const date = (days: number) => new Date(Date.parse(today) + days * 86400000).toISOString().slice(0, 10);
  const school = scenario.toLowerCase().includes("school");
  const robot: Course = {
    id: "course-intro-robotics",
    completed: 8,
    lessons: 12,
    module: "Module 3 · Sensors and movement",
    lesson: "Testing the ultrasonic sensor",
    lastStudied: date(-1),
    expires: date(247),
  };
  const lamp: Course = {
    id: "course-arduino-ldr",
    completed: 3,
    lessons: 10,
    module: "Module 2 · Light sensors",
    lesson: "Reading light levels",
    lastStudied: date(-4),
    expires: date(18),
  };
  const coding: Course = {
    id: "course-coding-python",
    completed: 0,
    lessons: 16,
    module: "Module 1 · Getting started",
    lesson: "Your first Python program",
    expires: date(364),
  };
  const rgb: Course = {
    id: "course-rgb-pwm",
    completed: 6,
    lessons: 6,
    module: "Module 3 · Colour",
    lesson: "Mixing colours",
    certificate: true,
    expires: date(97),
  };
  const iot: Course = {
    id: "course-iot-beginners",
    completed: 4,
    lessons: 10,
    module: "Module 2 · Connectivity",
    lesson: "Connecting a device",
    expires: date(-7),
  };
  const courses = scenario.startsWith("New")
    ? []
    : scenario === "One course"
      ? [robot]
      : scenario === "Ready to start"
        ? [coding]
        : scenario === "Expiring soon"
          ? [{ ...lamp, expires: date(5) }]
          : scenario === "Completed without certificate"
            ? [{ ...rgb, certificate: false }]
            : scenario === "All completed"
              ? [rgb]
              : scenario === "Expired"
                ? [iot]
                : scenario === "Renewed"
                  ? [{ ...iot, expires: date(364) }]
                  : school
                    ? [lamp, coding, rgb, iot]
                    : [robot, lamp, coding, rgb, iot];
  return school ? { name: "Aarav", school: "Willow Grove School", courses } : { name: "Ananya", courses };
}

export default function StudentPreview({ direct }: { direct: boolean }) {
  const params = useSearchParams();
  const scenario = scenarios.find((name) => name.toLowerCase() === params.get("preview")) ?? "Personal";
  const today = new Date().toISOString().slice(0, 10);
  const student = sample(scenario, today);
  const selection = params.get("learn");
  const course = student.courses.find((item) => item.id === selection && item.expires >= today);
  const storageKey = (id: Course["id"]) => "stembotica.lesson-preview." + scenario + "." + id;
  const back =
    "/dashboard/student/?" + new URLSearchParams({ preview: scenario.toLowerCase(), section: "My courses" });
  if (selection)
    return course ? (
      <LessonPlayer
        key={storageKey(course.id)}
        course={course}
        back={back}
        storageKey={storageKey(course.id)}
      />
    ) : (
      <section className="mx-auto max-w-3xl space-y-4 px-4 py-10 text-brand-primary">
        <h1 className="text-2xl font-semibold">Course unavailable</h1>
        <p>This preview account needs active enrolment to open the lesson player.</p>
        <Link href={back} className="font-semibold underline">
          Back to My Courses
        </Link>
      </section>
    );
  const updated = student.courses.map((item) => {
    const record = loadProgress(storageKey(item.id));
    if (!record.completed.length && !record.lastLesson) return item;
    const lessons = previewModules(item).flatMap((module) => module.lessons);
    const current = lessons.find((lesson) => lesson.id === record.lastLesson);
    const state = courseCompletion(item, lessons, record);
    const completed = lessons.filter((lesson) => state.done.has(lesson.id)).length;
    return {
      ...item,
      completed,
      completionPending: !state.complete,
      certificate: state.eligible,
      lesson: current?.title ?? item.lesson,
      lastStudied: today,
    };
  });
  return (
    <>
      <StudentHub
        key={scenario}
        student={{ ...student, courses: updated }}
        today={today}
        preview={
          <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-600">
            Preview
            <select
              className="min-h-11 max-w-36 rounded-xl border border-slate-300 bg-white px-2 text-sm text-brand-primary"
              value={scenario}
              onChange={(e) => {
                const url = new URL(location.href);
                url.searchParams.set("preview", e.target.value.toLowerCase());
                window.history.replaceState(null, "", url);
              }}
            >
              {scenarios.map((name) => (
                <option key={name}>{name}</option>
              ))}
            </select>
          </label>
        }
      />
      {!direct && !student.school && (
        <div className="pb-24 lg:ml-64">
          <PurchasedAccess school={false} />
        </div>
      )}
    </>
  );
}
