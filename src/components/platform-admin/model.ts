import { renewalExpiry } from "../student/renewal";
import type { Enrolment } from "../school-admin/records";

export type AdminRole = "super-admin" | "platform-admin";
export type Status = "Active" | "Suspended" | "Archived";
export type Source =
  | "Personal purchase"
  | "School assignment"
  | "Authorised manual";
export type StudentFields = {
  name: string;
  schoolId: string;
  grade: string;
  section: string;
  roll: string;
};
export type Student = StudentFields & {
  id: string;
  username: string;
  status: Status;
};
export type School = {
  id: string;
  name: string;
  coordinator: string;
  email: string;
  administrator: string;
  status: Status;
  commercialReference: string;
};
export type Assignment = Enrolment & {
  id: string;
  studentId: string;
  courseId: string;
  activation: string;
  source: Source;
  order?: string;
  lastRenewal?: string;
  certificateId?: string;
};
export type Records = {
  students: Student[];
  schools: School[];
  assignments: Assignment[];
};
export type ImportRow = StudentFields & {
  line: number;
  courseIds: string[];
  errors: string[];
};

export function canManageRestricted(role: AdminRole) {
  return role === "super-admin";
}

export function studentExists(students: StudentFields[], row: StudentFields) {
  const normalise = (text: string) =>
    text.trim().replace(/\s+/g, " ").toLowerCase();
  return students.some(
    (student) =>
      student.schoolId === row.schoolId &&
      normalise(student.grade) === normalise(row.grade) &&
      normalise(student.section) === normalise(row.section) &&
      (normalise(student.name) === normalise(row.name) ||
        Boolean(
          row.roll &&
            student.roll &&
            normalise(student.roll) === normalise(row.roll),
        )),
  );
}

export function assignmentProblem(
  assignments: Assignment[],
  student: Student,
  courseId: string,
  today: string,
) {
  if (student.status !== "Active") return "Student account must be active.";
  const existing = assignments.find(
    (item) => item.studentId === student.id && item.courseId === courseId,
  );
  if (!existing) return "";
  return existing.expires >= today
    ? "An active enrolment already exists."
    : "An expired enrolment already exists. Use Renew Access to retain the learning record.";
}

export function newAssignment(
  student: Student,
  courseId: string,
  title: string,
  today: string,
): Assignment {
  return {
    id: student.id + ":" + courseId,
    studentId: student.id,
    courseId,
    course: title,
    activation: today,
    expires: renewalExpiry(today, today),
    source: student.schoolId ? "School assignment" : "Authorised manual",
    progress: 0,
    assessment: null,
    lastActivity: null,
    certificate: "Not eligible",
  };
}

export function renewAssignment(row: Assignment, today: string): Assignment {
  if (row.lastRenewal === today) return row;
  return {
    ...row,
    expires: renewalExpiry(row.expires, today),
    lastRenewal: today,
  };
}
