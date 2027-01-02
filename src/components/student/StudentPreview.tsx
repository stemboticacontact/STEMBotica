"use client";

import Link from "next/link";
import { courseCompletion } from "./course-completion";
import { renewalExpiry } from "./renewal";
import type { CertificateRecord } from "./StudentCertificates";
import { identities } from "@/data/courseIdentity";
import { LessonPlayer } from "./LessonPlayer";
import { loadProgress } from "./lesson-progress";
import { previewModules } from "./lesson-data";
import { useSearchParams } from "next/navigation";
import { StudentHub } from "./StudentHub";
import type { Student, Course } from "./learning";
import { checkoutPreview } from "@/lib/checkout-preview";
import { purchasedCourseIds, renewedExpiry } from "@/lib/purchase-results";
import { useSampleOrders } from "../orders/useSampleOrders";
import { sampleHistory } from "../orders/fixtures";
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
  "Certificate eligible",
  "Certificate pending",
  "Archived certificate",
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
    expires: renewalExpiry(today, today),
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
            : scenario === "All completed" ||
                scenario === "Certificate pending" ||
                scenario === "Certificate eligible"
              ? [rgb]
              : scenario === "Archived certificate"
                ? [{ ...rgb, expires: date(-7) }]
                : scenario === "Expired"
                  ? [iot]
                  : scenario === "Renewed"
                    ? [{ ...iot, expires: renewalExpiry(iot.expires, today) }]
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
  const purchase = useSampleOrders();
  const personalOrders = checkoutPreview && !student.school;
  if (personalOrders) {
    const courseIds = purchasedCourseIds(purchase.orders);
    for (const id of courseIds) {
      if (!Object.hasOwn(identities, id) || student.courses.some((item) => item.id === id)) continue;
      const order = purchase.orders.find((item) => item.payment === "Successful" && item.lines.some((line) => line.kind === "course" && line.id === id));
      if (!order) continue;
      student.courses.push({ id: id as Course["id"], completed: 0, lessons: 8, module: "Getting started",
        lesson: "Course introduction", expires: renewalExpiry(order.date, order.date) });
    }
    student.courses = student.courses.map((item) => ({ ...item, expires:
      renewedExpiry(purchase.orders, scenario.toLowerCase(), item.id, item.expires) }));
  }
  const selection = params.get("learn");
  const course = student.courses.find((item) => item.id === selection && item.expires >= today);
  const storageKey = (id: Course["id"]) => "stembotica.lesson-preview." + scenario + "." + id;
  const back =
    "/dashboard/student/?" + new URLSearchParams({ preview: scenario.toLowerCase(), section: "My courses" });
  if (selection && !course && personalOrders && purchase.state === "loading")
    return <p role="status" className="mx-auto max-w-3xl px-4 py-10">Loading course access…</p>;
  if (selection)
    return course ? (
      <LessonPlayer
        key={storageKey(course.id)}
        course={course}
        back={back}
        storageKey={storageKey(course.id)}
        certificateHref={
          "/dashboard/student/?" +
          new URLSearchParams({
            preview: scenario.toLowerCase(),
            section: "My certificates",
            view: course.id,
          })
        }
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
  const certificates: CertificateRecord[] = updated.flatMap((course) => {
    if (!course.certificate) return [];
    const info = identities[course.id];
    const fixtureIssued =
      course.id === "course-rgb-pwm" &&
      scenario !== "Certificate eligible" &&
      scenario !== "Certificate pending";
    const state = scenario === "Certificate pending" ? "pending" : fixtureIssued ? "issued" : "eligible";
    const completedOn = fixtureIssued
      ? "2026-10-12"
      : (loadProgress(storageKey(course.id)).completedOn ?? today);
    return [
      {
        courseId: course.id,
        slug: info.slug,
        course: info.title,
        state,
        student: student.name + (student.school ? " Sharma" : " Rao"),
        id: "SB-DEMO-" + (student.school ? "S" : "P") + "-" + course.id.replace(/^course-/, "").toUpperCase(),
        date: new Intl.DateTimeFormat("en-GB", { dateStyle: "medium", timeZone: "UTC" }).format(
          new Date(completedOn),
        ),
      },
    ];
  });
  return (
    <>
      <StudentHub
        key={scenario}
        student={{ ...student, courses: updated }}
        today={today}
        orders={personalOrders ? { ...purchase, orders: [...purchase.orders, ...(scenario === "Personal" ? sampleHistory(today) : [])] } : undefined}
        scenarioName={scenario.toLowerCase()}
        certificates={certificates}
        certificateNameKey={"stembotica.sample-names." + (student.school ? "school" : "personal")}
        preview={
          <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-600">
            Preview
            <select
              className="min-h-11 max-w-36 rounded-xl border border-slate-300 bg-white px-2 text-sm text-brand-primary"
              value={scenario}
              onChange={(e) => {
                const url = new URL(location.href);
                url.searchParams.set("preview", e.target.value.toLowerCase());
                url.searchParams.delete("view");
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
