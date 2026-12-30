import { assessmentPlan, type Assessment } from "./assessment-data";
import type { Course } from "./learning";
import type { Lesson } from "./lesson-data";
import type { LessonProgress } from "./lesson-progress";

export function assessmentResult(course: Course, record: LessonProgress, assessment: Assessment) {
  const result = record.assessments?.[assessment.id];
  if (result) return result;
  // The completed-account preview starts with fictional historical passes.
  if (course.completed === course.lessons) return { last: 100, best: 100, attempts: 1 };
}

export function courseCompletion(course: Course, lessons: Lesson[], record: LessonProgress) {
  const plan = assessmentPlan(course);
  const done = new Set([
    ...lessons.slice(0, course.completed).map((lesson) => lesson.id),
    ...record.completed,
  ]);
  const requiredAssessments = [plan.module, plan.final];
  if (plan.knowledgeRequired) requiredAssessments.unshift(plan.knowledge);
  const pendingAssessments = requiredAssessments.filter(
    (assessment) => (assessmentResult(course, record, assessment)?.best ?? -1) < assessment.passingMark,
  );
  const pendingLessons = lessons.filter((lesson) => !done.has(lesson.id));
  const practicals = lessons.filter((lesson) => lesson.kind === "practical");
  const complete = pendingLessons.length === 0 && pendingAssessments.length === 0;
  return {
    done,
    pendingLessons,
    pendingAssessments,
    requiredAssessments,
    complete,
    eligible: complete && plan.offersCertificate,
    practicals,
    plan,
  };
}
