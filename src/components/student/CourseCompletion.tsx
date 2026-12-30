"use client";

import { useState } from "react";
import { Award, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { Modal } from "../ui/Modal";
import { assessmentResult, type courseCompletion } from "./course-completion";
import type { Course } from "./learning";
import type { LessonProgress } from "./lesson-progress";

export function CourseCompletion({
  state,
  course,
  record,
  overviewHref,
  showOverview,
}: {
  state: ReturnType<typeof courseCompletion>;
  course: Course;
  record: LessonProgress;
  overviewHref: string;
  showOverview: boolean;
}) {
  const [certificate, setCertificate] = useState(false);
  const completedPracticals = state.practicals.filter((lesson) => state.done.has(lesson.id)).length;
  const panel = "space-y-4 rounded-2xl border border-brand-primary/15 bg-white p-4 sm:p-6";
  return (
    <>
      {showOverview && (
        <section id="enrolled-overview" className={panel} aria-labelledby="overview-title">
          <h2 id="overview-title" className="text-xl font-semibold">
            Course Overview
          </h2>
          <div className="grid gap-5 text-sm sm:grid-cols-2">
            <div>
              <h3 className="mb-2 font-semibold">Learning outcomes</h3>
              <ul className="list-disc space-y-1 pl-5">
                {state.plan.outcomes.map((outcome) => (
                  <li key={outcome}>{outcome}</li>
                ))}
              </ul>
            </div>
            <div className="space-y-3">
              <div>
                <h3 className="font-semibold">Practical requirements</h3>
                <p>
                  {state.practicals
                    .map((lesson) =>
                      lesson.methods?.length === 2
                        ? "Complete either the virtual or hardware method."
                        : lesson.methods?.[0].id === "hardware"
                          ? "Complete the practical using a compatible controller."
                          : "Complete the digital practical in a Python environment.",
                    )
                    .join(" ")}
                </p>
              </div>
              <div>
                <h3 className="font-semibold">Certificate criteria</h3>
                <p>
                  {state.plan.offersCertificate
                    ? "Complete the required lessons and practicals and pass the required assessments."
                    : "This preview course does not offer a certificate."}
                </p>
              </div>
            </div>
          </div>
          <Link
            href={overviewHref}
            className="inline-flex min-h-11 items-center text-sm font-semibold underline"
          >
            Watch the public course introduction
          </Link>
        </section>
      )}
      <section id="completion-summary" className={panel} aria-labelledby="completion-title">
        <h2 id="completion-title" className="text-xl font-semibold">
          Course Completion
        </h2>
        {state.complete && (
          <p className="flex items-center gap-2 font-semibold">
            <CheckCircle2 className="shrink-0" size={20} aria-hidden />
            Congratulations on completing the course!
          </p>
        )}
        <dl className="grid gap-3 text-sm sm:grid-cols-2">
          <div>
            <dt className="font-semibold">Required lessons</dt>
            <dd>{state.pendingLessons.length} remaining</dd>
          </div>
          <div>
            <dt className="font-semibold">Practicals</dt>
            <dd>
              {completedPracticals} of {state.practicals.length} complete
            </dd>
          </div>
          {state.requiredAssessments.map((assessment) => {
            const result = assessmentResult(course, record, assessment);
            return (
              <div key={assessment.id}>
                <dt className="font-semibold">{assessment.title}</dt>
                <dd>
                  {result
                    ? "Best " +
                      result.best +
                      "% · " +
                      (result.best >= assessment.passingMark ? "Passed" : "Pass pending")
                    : "Awaiting submission"}
                </dd>
              </div>
            );
          })}
        </dl>
        <p className="text-sm font-medium">
          {state.eligible
            ? "Certificate eligible"
            : state.plan.offersCertificate
              ? "Certificate eligibility pending the remaining requirements."
              : "Certificate unavailable for this course."}
        </p>
        {state.eligible && (
          <button
            className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-brand-primary px-4 text-sm font-semibold text-white"
            onClick={() => setCertificate(true)}
          >
            <Award size={17} aria-hidden />
            View Certificate
          </button>
        )}
      </section>
      {certificate && (
        <Modal label="View Certificate" close={() => setCertificate(false)}>
          <p className="text-sm">
            This sample record meets the certificate criteria. Certificate generation and downloads are
            planned for Part 8.5C and require backend integration.
          </p>
        </Modal>
      )}
    </>
  );
}
