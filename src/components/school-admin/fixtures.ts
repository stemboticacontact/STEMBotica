import { identities } from "@/data/courseIdentity";
import { courseCompletion } from "../student/course-completion";
import { previewModules } from "../student/lesson-data";
import type { Course } from "../student/learning";
import type { LessonProgress } from "../student/lesson-progress";
import type { Enrolment, Learner } from "./records";

export const schools = [
  {
    id: "willow",
    name: "Willow Grove School",
    administrator: "school-admin-willow",
    coordinator: "Nisha Rao",
  },
  {
    id: "cedar",
    name: "Cedar Valley School",
    administrator: "school-admin-cedar",
    coordinator: "Rohan Shah",
  },
  {
    id: "meadow",
    name: "Meadow Brook School",
    administrator: "school-admin-meadow",
    coordinator: "Aditi Sen",
  },
] as const;

export function schoolFixtures(today: string): Learner[] {
  const date = (days: number) => new Date(Date.parse(today) + days * 86400000).toISOString().slice(0, 10);
  const robotics = "course-intro-robotics",
    arduino = "course-arduino-ldr",
    python = "course-coding-python";
  const lessonCounts = { [robotics]: 12, [arduino]: 10, [python]: 16 };
  const row = (
    id: keyof typeof lessonCounts,
    completedLessons: number,
    days: number,
    assessment: number | null,
    sampleIssued = false,
  ): Enrolment => {
    const course: Course = {
      id,
      lessons: lessonCounts[id],
      completed: 0,
      expires: date(days),
      module: "Module 2 · Applying concepts",
      lesson: "Making a prediction",
    };
    const lessons = previewModules(course).flatMap((module) => module.lessons);
    const record: LessonProgress = {
      completed: lessons.slice(0, completedLessons).map((lesson) => lesson.id),
      positions: {},
      assessments: {
        ...(completedLessons >= course.lessons - 1
          ? {
              module: { best: 100, last: 100, attempts: 1 },
              knowledge: { best: 100, last: 100, attempts: 1 },
            }
          : {}),
        ...(assessment === null ? {} : { final: { best: assessment, last: assessment, attempts: 1 } }),
      },
    };
    const completion = courseCompletion(course, lessons, record);
    return {
      course: identities[id].title,
      assessment,
      expires: course.expires,
      progress: Math.floor((completedLessons * 100) / course.lessons),
      certificate: completion.eligible ? (sampleIssued ? "Issued" : "Eligible") : "Not eligible",
      lastActivity: completedLessons ? date(-3) : null,
      academic: {
        complete: completion.complete,
        eligible: completion.eligible,
        lessons: course.lessons,
        completedLessons,
        practicals: completion.practicals.length,
        completedPracticals: completion.practicals.filter((item) => completion.done.has(item.id)).length,
        assessments: completion.requiredAssessments.length,
        passedAssessments: completion.requiredAssessments.length - completion.pendingAssessments.length,
        finalMark: completion.plan.final.passingMark,
        completedOn: completion.complete ? date(-31) : undefined,
      },
    };
  };
  return [
    {
      id: "willow-01",
      schoolId: "willow",
      name: "Aarav Sharma",
      username: "wgs-aarav",
      grade: "8",
      section: "B",
      roll: "08",
      enrolments: [row(robotics, 12, 120, 90, true), row(arduino, 5, 12, 67)],
    },
    {
      id: "willow-02",
      schoolId: "willow",
      name: "Diya Verma",
      username: "wgs-diya",
      grade: "8",
      section: "A",
      roll: "14",
      enrolments: [row(robotics, 12, 25, 84)],
    },
    {
      id: "willow-03",
      schoolId: "willow",
      name: "Ishaan Patel",
      username: "wgs-ishaan",
      grade: "7",
      section: "A",
      roll: "05",
      enrolments: [row(arduino, 3, -6, 50), row(python, 0, 245, null)],
    },
    {
      id: "willow-04",
      schoolId: "willow",
      name: "Meera Singh",
      username: "wgs-meera",
      grade: "7",
      section: "B",
      enrolments: [row(python, 16, 95, 100, true)],
    },
    {
      id: "willow-05",
      schoolId: "willow",
      name: "Zoya Kapoor",
      username: "wgs-zoya",
      grade: "8",
      section: "B",
      roll: "23",
      enrolments: [row(robotics, 12, 7, 33)],
    },
    {
      id: "willow-06",
      schoolId: "willow",
      name: "Kabir Rao",
      username: "wgs-kabir",
      grade: "7",
      section: "A",
      roll: "18",
      enrolments: [],
    },
    {
      id: "cedar-01",
      schoolId: "cedar",
      name: "Kavya Nair",
      username: "cvs-kavya",
      grade: "8",
      section: "C",
      roll: "09",
      enrolments: [row(arduino, 2, 16, null)],
    },
  ];
}
