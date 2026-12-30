import type { Result } from "./assessment-data";

// Browser-only sample state. A future service must verify enrolment, outcomes and access.
export type LessonProgress = {
  lastLesson?: string;
  completedOn?: string;
  completed: string[];
  positions: Record<string, number>;
  assessments?: Partial<Record<"knowledge" | "module" | "final", Result>>;
  practicalChecks?: Record<string, string[]>;
};
export const emptyProgress: LessonProgress = { completed: [], positions: {} };
export function loadProgress(key: string): LessonProgress {
  try {
    const saved = JSON.parse(sessionStorage.getItem(key) || "null");
    if (saved && Array.isArray(saved.completed) && saved.positions) return saved;
  } catch {
    /* Storage may be unavailable. */
  }
  return emptyProgress;
}
export function saveProgress(key: string, value: LessonProgress) {
  try {
    sessionStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* Preview still works in memory. */
  }
}
