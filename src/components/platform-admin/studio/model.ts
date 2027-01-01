import type { AdminRole } from "../model";

export const stages = [
  "Draft",
  "Under Review",
  "Ready to Publish",
  "Published",
  "Archived",
] as const;
export type Stage = (typeof stages)[number];
export const lessonKinds = [
  "Video lesson",
  "Virtual practical",
  "Hardware practical",
  "Project",
  "Knowledge check",
  "Module assessment",
  "Final assessment",
] as const;
export type LessonKind = (typeof lessonKinds)[number];
export const rules = [
  "Manual completion",
  "Watch to end",
  "Complete practical method",
  "Pass assessment",
] as const;
export type Rule = (typeof rules)[number];
export const questionTypes = [
  "Multiple choice",
  "Multiple select",
  "True / false",
] as const;
export type Question = {
  id: string;
  type: (typeof questionTypes)[number];
  prompt: string;
  options: string[];
  answers: number[];
  explanation: string;
  marks: number;
};
export type Assessment = {
  passing: number;
  attempts: number;
  retakes: boolean;
  questions: Question[];
};
export type Resource = {
  id: string;
  kind: string;
  title: string;
  content: string;
  link: string;
};
export const resourceKinds = [
  "Worksheet",
  "Code",
  "Circuit diagram",
  "Project files",
  "Reference document",
];
export const platforms = [
  ["wokwi", "Wokwi", "https://wokwi.com/"],
  ["tinkercad", "Tinkercad Circuits", "https://www.tinkercad.com/circuits"],
  ["arduino", "Arduino documentation", "https://docs.arduino.cc/"],
] as const;
export type Practical = {
  mode: "Digital only" | "Hardware optional" | "Hardware required";
  software: string;
  components: string;
  virtual: string;
  hardware: string;
  safety: string;
  testing: string;
  troubleshooting: string;
  kits: string[];
};
export type Lesson = {
  id: string;
  title: string;
  kind: LessonKind;
  required: boolean;
  prerequisite: string;
  rule: Rule;
  notes: string;
  video: string;
  poster: string;
  captions: boolean;
  media: "Sample ready" | "Awaiting upload" | "Processing preview";
  resources: Resource[];
  practical: Practical;
  assessment: Assessment;
};
export type CourseModule = { id: string; title: string; lessons: Lesson[] };
export type Content = {
  title: string;
  description: string;
  category: string;
  difficulty: string;
  duration: string;
  thumbnail: string;
  overview: string;
  prerequisites: string;
  outcomes: string;
  kits: string[];
  modules: CourseModule[];
  certificate: boolean;
  requireFinal: boolean;
};
export type Version = { number: number; content: Content };
export type CourseDraft = {
  id: string;
  publicSlug?: string;
  stage: Stage;
  working: Version;
  releases: Version[];
};
export type Result = { attempts: number; best: number; last: number };
export type LearningRecord = { done: string[]; scores: Record<string, Result> };
export const emptyRecord: LearningRecord = { done: [], scores: {} };
export const isAssessment = (kind: LessonKind) =>
  (lessonKinds.slice(4) as readonly string[]).includes(kind);
export const isPractical = (kind: LessonKind) =>
  kind === "Virtual practical" || kind === "Hardware practical";

export function blankQuestion(): Question {
  return {
    id: crypto.randomUUID(),
    type: "Multiple choice",
    prompt: "",
    options: ["", ""],
    answers: [],
    marks: 1,
    explanation: "",
  };
}

export function blankLesson(kind: LessonKind): Lesson {
  return {
    id: crypto.randomUUID(),
    title: "",
    kind,
    required: true,
    prerequisite: "",
    rule: isAssessment(kind)
      ? "Pass assessment"
      : isPractical(kind)
        ? "Complete practical method"
        : "Manual completion",
    notes: "",
    video: "",
    poster: "",
    captions: false,
    media: "Awaiting upload",
    resources: [],
    practical: {
      mode:
        kind === "Hardware practical" ? "Hardware required" : "Digital only",
      software: "",
      components: "",
      virtual: "",
      hardware: "",
      safety: "",
      testing: "",
      troubleshooting: "",
      kits: [],
    },
    assessment: { passing: 0, attempts: 1, retakes: false, questions: [] },
  };
}

export function blankCourse(): CourseDraft {
  return {
    id: crypto.randomUUID(),
    stage: "Draft",
    releases: [],
    working: {
      number: 1,
      content: {
        title: "",
        description: "",
        category: "",
        difficulty: "",
        duration: "",
        thumbnail: "",
        overview: "",
        prerequisites: "",
        outcomes: "",
        kits: [],
        modules: [],
        certificate: false,
        requireFinal: false,
      },
    },
  };
}

export function duplicateCourse(source: CourseDraft): CourseDraft {
  const copy = structuredClone(source.working.content);
  const ids = new Map(
    copy.modules.flatMap((module) =>
      module.lessons.map((item) => [item.id, crypto.randomUUID()]),
    ),
  );
  return {
    ...blankCourse(),
    working: {
      number: 1,
      content: {
        ...copy,
        title: copy.title + " (copy)",
        modules: copy.modules.map((module) => ({
          ...module,
          id: crypto.randomUUID(),
          lessons: module.lessons.map((lesson) => ({
            ...lesson,
            id: ids.get(lesson.id)!,
            prerequisite: ids.get(lesson.prerequisite) ?? "",
            resources: lesson.resources.map((resource) => ({
              ...resource,
              id: crypto.randomUUID(),
            })),
            assessment: {
              ...lesson.assessment,
              questions: lesson.assessment.questions.map((question) => ({
                ...question,
                id: crypto.randomUUID(),
              })),
            },
          })),
        })),
      },
    },
  };
}

export function moveItem<T extends { id: string }>(
  items: T[],
  source: string,
  target: string,
) {
  const from = items.findIndex((item) => item.id === source);
  const to = items.findIndex((item) => item.id === target);
  if (from < 0 || to < 0 || from === to) return items;
  const next = [...items];
  next.splice(to, 0, ...next.splice(from, 1));
  return next;
}

export function allowedMethods(practical: Practical) {
  return practical.mode === "Digital only"
    ? ["Virtual"]
    : practical.mode === "Hardware required"
      ? ["Hardware"]
      : ["Virtual", "Hardware"];
}

export function validateCourse(content: Content) {
  const issues: string[] = [];
  for (const [label, value] of [
    ["Title", content.title],
    ["Description", content.description],
    ["Thumbnail", content.thumbnail],
    ["Overview video", content.overview],
    ["Category", content.category],
    ["Difficulty", content.difficulty],
    ["Duration", content.duration],
    ["Learning outcomes", content.outcomes],
  ])
    if (!value.trim()) issues.push(label + " is required.");
  if (!content.modules.length) issues.push("Add at least one module.");
  const preceding = new Set<string>();
  for (const [moduleIndex, module] of content.modules.entries()) {
    if (!module.title.trim() || !module.lessons.length)
      issues.push(
        "Module " + (moduleIndex + 1) + " needs a title and a lesson.",
      );
    for (const [lessonIndex, lesson] of module.lessons.entries()) {
      const label =
        lesson.title.trim() ||
        "Module " + (moduleIndex + 1) + ", lesson " + (lessonIndex + 1);
      if (!lesson.title.trim()) issues.push(label + " needs a title.");
      if (lesson.prerequisite && !preceding.has(lesson.prerequisite))
        issues.push(
          label +
            " needs a prerequisite that appears earlier in the curriculum.",
        );
      preceding.add(lesson.id);
      if (
        lesson.kind === "Video lesson" &&
        (lesson.media !== "Sample ready" || !lesson.video)
      )
        issues.push(label + " needs a ready preview video.");
      if (
        (lesson.kind === "Project" || lesson.required) &&
        lesson.rule === "Manual completion" &&
        lesson.kind !== "Video lesson" &&
        !lesson.notes.trim()
      )
        issues.push(label + " needs learning content.");
      if (isPractical(lesson.kind)) {
        const values = lesson.practical;
        const methods = allowedMethods(values);
        if (
          (methods.includes("Virtual") &&
            (!values.virtual.trim() || !values.software.trim())) ||
          (methods.includes("Hardware") &&
            (!values.hardware.trim() ||
              !values.components.trim() ||
              !values.safety.trim())) ||
          !values.testing.trim() ||
          !values.troubleshooting.trim()
        )
          issues.push(
            label +
              " needs instructions, requirements and checks for its practical methods.",
          );
      }
      if (isAssessment(lesson.kind)) {
        const config = lesson.assessment;
        if (
          config.passing < 1 ||
          config.passing > 100 ||
          !Number.isInteger(config.passing) ||
          !Number.isInteger(config.attempts) ||
          config.attempts < 1 ||
          !config.questions.length
        )
          issues.push(
            label +
              " needs a passing score, valid attempt limit and questions.",
          );
        config.questions.forEach((question, index) => {
          const correct = question.answers.every(
            (answer) =>
              Number.isInteger(answer) &&
              answer >= 0 &&
              answer < question.options.length,
          );
          const options = question.options.map((option) =>
            option.trim().toLowerCase(),
          );
          if (
            !question.prompt.trim() ||
            !question.explanation.trim() ||
            options.length < 2 ||
            options.some((option) => !option) ||
            new Set(options).size !== options.length ||
            !correct ||
            !question.answers.length ||
            (question.type !== "Multiple select" &&
              question.answers.length !== 1) ||
            !Number.isInteger(question.marks) ||
            question.marks < 1
          ) {
            issues.push(
              label +
                " question " +
                (index + 1) +
                " needs a prompt, distinct options, valid answers, marks and an explanation.",
            );
          }
        });
      }
      if (
        lesson.resources.some(
          (item) => !item.title.trim() || (!item.content.trim() && !item.link),
        )
      )
        issues.push(label + " has an incomplete resource.");
    }
  }
  const lessons = content.modules.flatMap((module) => module.lessons);
  if (
    content.certificate &&
    !lessons.some(
      (lesson) =>
        lesson.required ||
        (content.requireFinal && lesson.kind === "Final assessment"),
    )
  ) {
    issues.push(
      "Certificate eligibility needs at least one required activity.",
    );
  }
  if (
    content.certificate &&
    content.requireFinal &&
    !lessons.some((lesson) => lesson.kind === "Final assessment")
  ) {
    issues.push("Add a final assessment for the certificate rule.");
  }
  return issues;
}

export function transition(
  course: CourseDraft,
  destination: Stage,
  role: AdminRole,
): CourseDraft | undefined {
  const stage = course.stage;
  const superAdmin = role === "super-admin";
  if (destination === "Draft" && stage === "Published") {
    return {
      ...course,
      stage: "Draft",
      working: {
        number: course.working.number + 1,
        content: structuredClone(course.working.content),
      },
    };
  }
  if (
    destination === "Draft" &&
    (stage === "Under Review" || (stage === "Ready to Publish" && superAdmin))
  )
    return { ...course, stage: destination };
  if (destination === "Archived" && superAdmin && stage !== "Archived")
    return { ...course, stage: destination };
  if (stage === "Archived" && destination === "Draft" && superAdmin) {
    const last = course.releases.at(-1)?.number ?? 0;
    return {
      ...course,
      stage: destination,
      working: {
        ...course.working,
        number: Math.max(last + 1, course.working.number),
      },
    };
  }
  if (validateCourse(course.working.content).length) return;
  if (destination === "Under Review" && stage === "Draft")
    return { ...course, stage: destination };
  if (
    destination === "Ready to Publish" &&
    stage === "Under Review" &&
    superAdmin
  )
    return { ...course, stage: destination };
  if (
    destination === "Published" &&
    stage === "Ready to Publish" &&
    superAdmin
  ) {
    return {
      ...course,
      stage: destination,
      releases: [...course.releases, structuredClone(course.working)],
    };
  }
}

export function completeLesson(record: LearningRecord, lesson: Lesson) {
  return record.done.includes(lesson.id)
    ? record
    : { ...record, done: [...record.done, lesson.id] };
}

export function submitAssessment(
  record: LearningRecord,
  lesson: Lesson,
  selections: Record<string, number[]>,
) {
  const config = lesson.assessment;
  const previous = record.scores[lesson.id];
  if (
    (previous?.attempts ?? 0) >= (config.retakes ? config.attempts : 1) ||
    !config.questions.length ||
    config.questions.some((question) => !selections[question.id]?.length)
  )
    return record;
  const total = config.questions.reduce(
    (sum, question) => sum + question.marks,
    0,
  );
  if (total <= 0) return record;
  const earned = config.questions.reduce((sum, question) => {
    const chosen = selections[question.id];
    return (
      sum +
      (chosen.length === question.answers.length &&
      question.answers.every((answer) => chosen.includes(answer))
        ? question.marks
        : 0)
    );
  }, 0);
  const last = Math.floor((100 * earned) / total);
  const best = Math.max(previous?.best ?? 0, last);
  const next = {
    ...record,
    scores: {
      ...record.scores,
      [lesson.id]: { best, last, attempts: 1 + (previous?.attempts ?? 0) },
    },
  };
  return best >= config.passing ? completeLesson(next, lesson) : next;
}

export function certificateEligible(content: Content, record: LearningRecord) {
  const required = content.modules.flatMap((module) =>
    module.lessons.filter(
      (lesson) =>
        lesson.required ||
        (content.requireFinal && lesson.kind === "Final assessment"),
    ),
  );
  return (
    content.certificate &&
    required.length > 0 &&
    required.every((lesson) => record.done.includes(lesson.id))
  );
}
