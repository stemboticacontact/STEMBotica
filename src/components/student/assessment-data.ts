import type { Course } from "./learning";

export type Question = {
  prompt: string;
  type: "single" | "multiple" | "boolean";
  options: string[];
  correct: number[];
  explanation: string;
};
export type Assessment = {
  id: "knowledge" | "module" | "final";
  title: string;
  questions: Question[];
  passingMark: number;
  // Total submissions, including the first attempt. Omit for unlimited attempts.
  attemptLimit?: number;
};
export type Result = { last: number; best: number; attempts: number };

const questions: Question[] = [
  {
    prompt: "What should you change during a fair comparison?",
    type: "single",
    options: ["One input at a time", "Every input together", "Only the written results"],
    correct: [0],
    explanation: "Changing one input helps show which change produced the result.",
  },
  {
    prompt: "Which two details help someone repeat your test?",
    type: "multiple",
    options: ["The input values", "The colour of your notebook", "The order of your steps"],
    correct: [0, 2],
    explanation: "Input values and step order make the procedure repeatable.",
  },
  {
    prompt: "A result that differs from your prediction can still be useful.",
    type: "boolean",
    options: ["True", "False"],
    correct: [0],
    explanation: "An unexpected result can suggest a setup error or a new question worth testing.",
  },
];

const finalMarks: Partial<Record<Course["id"], number>> = {
  "course-intro-robotics": 67,
  "course-arduino-ldr": 100,
  "course-coding-python": 67,
  "course-rgb-pwm": 67,
  "course-iot-beginners": 100,
};

export function assessmentPlan(course: Course) {
  const final: Assessment = {
    id: "final",
    title: "Final Course Assessment",
    questions,
    passingMark: finalMarks[course.id] ?? 100,
    attemptLimit: course.id === "course-arduino-ldr" ? 3 : undefined,
  };
  const moduleAssessment: Assessment = {
    id: "module",
    title: "Module Assessment",
    questions: [questions[1], questions[2]],
    passingMark: 50,
  };
  const knowledge: Assessment = {
    id: "knowledge",
    title: "Lesson Knowledge Check",
    questions: [questions[0]],
    passingMark: 100,
  };
  return {
    final,
    module: moduleAssessment,
    knowledge,
    knowledgeRequired: course.id === "course-coding-python",
    offersCertificate: course.certificate ?? course.id !== "course-iot-beginners",
    outcomes: [
      "Compare the effect of changing one input.",
      "Record evidence from a repeatable test.",
      "Explain an unexpected result using your observations.",
    ],
  };
}

export function correctAnswer(question: Question, answer: number[]) {
  return (
    question.correct.length === answer.length && question.correct.every((option) => answer.includes(option))
  );
}

export function assessmentScore(assessment: Assessment, answers: Record<number, number[]>) {
  const correct = assessment.questions.filter((question, index) =>
    correctAnswer(question, answers[index] ?? []),
  ).length;
  return Math.round((100 * correct) / assessment.questions.length);
}

export function recordResult(previous: Result | undefined, score: number): Result {
  return { last: score, best: Math.max(previous?.best ?? 0, score), attempts: (previous?.attempts ?? 0) + 1 };
}
