import { identities } from "@/data/courseIdentity";
import { schoolFixtures, schools } from "../school-admin/fixtures";
import { newAssignment, type Records } from "./model";

export const courses = Object.values(identities);

export function previewRecords(today: string, empty: boolean): Records {
  if (empty) return { schools: [], students: [], assignments: [] };
  const roster = schoolFixtures(today);
  const personal = [
    {
      id: "sample-personal-01",
      name: "Ananya Mehta",
      username: "ananya@example.invalid",
      status: "Active" as const,
    },
    {
      id: "sample-personal-02",
      name: "Ishaan Verma",
      username: "ishaan@example.invalid",
      status: "Suspended" as const,
    },
  ].map((student) => ({
    ...student,
    schoolId: "",
    grade: "",
    section: "",
    roll: "",
  }));
  const date = (days: number) =>
    new Date(Date.parse(today) + days * 86400000).toISOString().slice(0, 10);
  return {
    schools: schools.map((school, index) => ({
      ...school,
      email: school.id + "-coordinator@example.invalid",
      status: "Active",
      commercialReference:
        index === 0 ? "DEMO-SCHOOL-001 · Centrally managed" : "",
    })),
    students: [
      ...roster.map(({ enrolments: _, roll, ...student }) => ({
        ...student,
        roll: roll ?? "",
        status: "Active" as const,
      })),
      ...personal,
    ],
    assignments: [
      ...roster.flatMap((student, index) =>
        student.enrolments.flatMap((row) => {
          const identity = courses.find((item) => item.title === row.course);
          return identity
            ? [
                {
                  ...newAssignment(
                    { ...student, roll: student.roll ?? "", status: "Active" },
                    identity.id,
                    identity.title,
                    today,
                  ),
                  ...row,
                  activation: date(
                    -365 +
                      Math.round(
                        (Date.parse(row.expires) - Date.parse(today)) /
                          86400000,
                      ),
                  ),
                  certificateId:
                    row.certificate === "Issued"
                      ? "SB-SAMPLE-" + (index + 1)
                      : undefined,
                },
              ]
            : [];
        }),
      ),
      {
        ...newAssignment(
          personal[0],
          identities["course-rgb-pwm"].id,
          identities["course-rgb-pwm"].title,
          date(-47),
        ),
        source: "Personal purchase",
        order: "DEMO-ORDER-1042",
        progress: 45,
      },
      {
        ...newAssignment(
          personal[1],
          identities["course-coding-python"].id,
          identities["course-coding-python"].title,
          date(-88),
        ),
      },
    ],
  };
}
