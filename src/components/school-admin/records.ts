export type Enrolment = {
  course: string;
  progress: number;
  academic?: {
    complete: boolean;
    eligible: boolean;
    lessons: number;
    completedLessons: number;
    practicals: number;
    completedPracticals: number;
    assessments: number;
    passedAssessments: number;
    finalMark: number;
    completedOn?: string;
  };
  assessment: number | null;
  lastActivity: string | null;
  expires: string;
  certificate: "Not eligible" | "Eligible" | "Issued";
};
export type Learner = {
  id: string;
  schoolId: string;
  name: string;
  username: string;
  grade: string;
  section: string;
  roll?: string;
  enrolments: Enrolment[];
};

export function schoolRoster(learners: Learner[], schoolId: string) {
  return learners.filter((learner) => learner.schoolId === schoolId);
}

export function validity(expiry: string, today: string) {
  const days = (Date.parse(expiry) - Date.parse(today)) / 86400000;
  return days < 0 ? "Expired" : days <= 30 ? "Expiring soon" : "Active";
}

export function completion(progress: number) {
  return progress === 100 ? "Completed" : progress === 0 ? "Not started" : "In progress";
}

export function isCompleted(row: Enrolment) {
  return row.academic?.complete ?? row.progress === 100;
}

export function enrolmentCompletion(row: Enrolment) {
  return isCompleted(row) ? "Completed" : row.progress === 0 ? "Not started" : "In progress";
}

export function courseSummaries(roster: Learner[]) {
  const courses = new Map<string, { course: string; students: Set<string>; enrolments: Enrolment[] }>();
  for (const learner of roster) {
    for (const enrolment of learner.enrolments) {
      const row = courses.get(enrolment.course) ?? {
        course: enrolment.course,
        students: new Set<string>(),
        enrolments: [],
      };
      row.students.add(learner.id);
      row.enrolments.push(enrolment);
      courses.set(enrolment.course, row);
    }
  }
  return Array.from(courses.values(), (row) => {
    const completed = row.enrolments.filter((item) => isCompleted(item)).length;
    return {
      ...row,
      count: row.students.size,
      completed,
      rate: Math.round((completed * 100) / row.enrolments.length),
    };
  });
}

export type Filters = {
  grade: string;
  section: string;
  course: string;
  completion: string;
  access: string;
  certificate: string;
};
export const noFilters: Filters = {
  grade: "",
  section: "",
  course: "",
  completion: "",
  access: "",
  certificate: "",
};

export function filteredRoster(roster: Learner[], search: string, filters: Filters, today: string) {
  const term = search.trim().toLowerCase();
  return roster.filter((learner) => {
    if (
      term &&
      ![learner.name, learner.username, learner.roll].some((value) => value?.toLowerCase().includes(term))
    )
      return false;
    if (filters.grade && filters.grade !== learner.grade) return false;
    if (filters.section && filters.section !== learner.section) return false;
    if (!filters.course && !filters.completion && !filters.access && !filters.certificate) return true;
    // Course, progress, access and certificate conditions refer to the same enrolment.
    return learner.enrolments.some(
      (row) =>
        (!filters.course || filters.course === row.course) &&
        (!filters.completion || filters.completion === enrolmentCompletion(row)) &&
        (!filters.access || filters.access === validity(row.expires, today)) &&
        (!filters.certificate || filters.certificate === row.certificate),
    );
  });
}
