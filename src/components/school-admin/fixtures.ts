import type { Enrolment, Learner } from "./records";

export const schools = [
  { id: "willow", name: "Willow Grove School", administrator: "school-admin-willow" },
  { id: "cedar", name: "Cedar Valley School", administrator: "school-admin-cedar" },
  { id: "meadow", name: "Meadow Brook School", administrator: "school-admin-meadow" },
] as const;

export function schoolFixtures(today: string): Learner[] {
  const date = (days: number) => new Date(Date.parse(today) + days * 86400000).toISOString().slice(0, 10);
  const robotics = "Introduction to Robotics",
    arduino = "Smart Street Light with Arduino",
    python = "Python Programming for Beginners";
  const row = (
    course: string,
    progress: number,
    days: number,
    assessment: number | null,
    certificate: Enrolment["certificate"] = "Not eligible",
  ): Enrolment => ({
    course,
    progress,
    expires: date(days),
    assessment,
    certificate,
    lastActivity: progress ? date(-3) : null,
  });
  return [
    {
      id: "willow-01",
      schoolId: "willow",
      name: "Aarav Sharma",
      username: "wgs-aarav",
      grade: "8",
      section: "B",
      roll: "08",
      enrolments: [row(robotics, 100, 120, 90, "Issued"), row(arduino, 55, 12, 67)],
    },
    {
      id: "willow-02",
      schoolId: "willow",
      name: "Diya Verma",
      username: "wgs-diya",
      grade: "8",
      section: "A",
      roll: "14",
      enrolments: [row(robotics, 100, 25, 84, "Eligible")],
    },
    {
      id: "willow-03",
      schoolId: "willow",
      name: "Ishaan Patel",
      username: "wgs-ishaan",
      grade: "7",
      section: "A",
      roll: "05",
      enrolments: [row(arduino, 30, -6, 50), row(python, 0, 245, null)],
    },
    {
      id: "willow-04",
      schoolId: "willow",
      name: "Meera Singh",
      username: "wgs-meera",
      grade: "7",
      section: "B",
      enrolments: [row(python, 100, 95, 100, "Issued")],
    },
    {
      id: "willow-05",
      schoolId: "willow",
      name: "Zoya Kapoor",
      username: "wgs-zoya",
      grade: "8",
      section: "B",
      roll: "23",
      enrolments: [row(robotics, 65, 7, 70)],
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
      enrolments: [row(arduino, 20, 16, null)],
    },
  ];
}
