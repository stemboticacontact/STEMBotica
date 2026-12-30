import type { identities } from "@/data/courseIdentity";

export type Course = {
  id: keyof typeof identities;
  lessons: number;
  completed: number;
  module: string;
  lesson: string;
  expires: string; // Inclusive access date in the service's calendar, YYYY-MM-DD.
  lastStudied?: string;
  certificate?: boolean;
  completionPending?: boolean;
};
export type Student = { name: string; school?: string; courses: Course[] };

export function progress(course: Course, today: string) {
  const days = (Date.parse(course.expires) - Date.parse(today)) / 86400000;
  const complete = course.completed === course.lessons && !course.completionPending;
  const expired = days < 0;
  return {
    percent: Math.floor((course.completed * 100) / course.lessons),
    complete,
    expired,
    urgent: days >= 0 && days <= 7,
    reminder:
      expired || days > 30
        ? ""
        : days === 0
          ? "Expires today"
          : `Expires in ${days} day${days === 1 ? "" : "s"}`,
    status: expired ? "Expired" : complete ? "Completed" : course.completed ? "In Progress" : "Not started",
  };
}
