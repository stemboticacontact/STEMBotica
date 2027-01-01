import { identities } from "@/data/courseIdentity";
import { catalogue } from "@/data/catalogue";
import { coursesData } from "@/data/courses";
import { kitsData } from "@/data/kits";
import { blankLesson, type Content, type CourseDraft } from "./model";

export const mediaOptions = Object.values(identities).map(
  ({ slug, title }) => [slug, title] as const,
);
export const kitOptions = kitsData.map((kit) => [kit.id, kit.name] as const);
export const asset = (directory: string, filename: string) =>
  (process.env.NEXT_PUBLIC_BASE_PATH || "") + "/" + directory + "/" + filename;

export function studioCourses(empty: boolean): CourseDraft[] {
  if (empty) return [];
  return coursesData.map((course, index) => {
    const intro = {
      ...blankLesson("Video lesson"),
      id: "intro-" + course.id,
      title: "Getting started",
      video: course.slug,
      poster: course.slug,
      media: "Sample ready" as const,
      notes: "Watch the public overview before exploring the sample activity.",
    };
    const practical = blankLesson("Virtual practical");
    const challenge = {
      ...practical,
      id: "practical-" + course.id,
      title: "Test an input and observe its output",
      prerequisite: intro.id,
      practical: {
        ...practical.practical,
        mode: "Hardware optional" as const,
        software: "Wokwi browser simulator",
        virtual: "Run the starter simulation and compare two input readings.",
        components: "Compatible controller, input sensor and USB cable",
        hardware:
          "Connect the sample low-voltage circuit with the power switched off, then compare two readings.",
        safety: "Disconnect power before changing components.",
        testing: "Record the initial reading and the changed value.",
        troubleshooting:
          "Check the input pin and verify that the simulator is running.",
      },
      resources: [
        {
          id: "resource-" + course.id,
          kind: "Code",
          title: "Sample input reading",
          content: "print(42)  # fictional reading",
          link: "wokwi",
        },
      ],
    };
    const final = blankLesson("Final assessment");
    const assessment = {
      ...final,
      id: "review-" + course.id,
      title: "Review your investigation",
      prerequisite: challenge.id,
      assessment: {
        passing: index % 2 ? 70 : 80,
        attempts: 3,
        retakes: true,
        questions: [
          {
            id: "question-" + course.id,
            type: "True / false" as const,
            prompt: "An input change can affect the system output.",
            options: ["True", "False"],
            answers: [0],
            marks: 2,
            explanation: "A system can react to a change in its inputs.",
          },
        ],
      },
    };
    const content: Content = {
      title: course.title,
      description: course.shortDescription,
      category: course.category,
      difficulty: course.level,
      duration: course.duration,
      thumbnail: course.slug,
      overview: course.slug,
      prerequisites: course.requirements.join("\n"),
      outcomes: course.learningOutcomes.join("\n"),
      kits:
        catalogue.find((item) => item.id === course.id)?.compatibleKitIds ?? [],
      modules: [
        {
          id: "foundation-" + course.id,
          title: "Foundations",
          lessons: [intro, challenge],
        },
        {
          id: "review-module-" + course.id,
          title: "Review",
          lessons: [assessment],
        },
      ],
      certificate: true,
      requireFinal: true,
    };
    const working = { number: 1, content };
    return {
      id: course.id,
      publicSlug: course.slug,
      stage:
        index === 0
          ? "Published"
          : index === 1
            ? "Under Review"
            : index === 2
              ? "Ready to Publish"
              : index === 3
                ? "Archived"
                : "Draft",
      working,
      releases: index === 0 ? [structuredClone(working)] : [],
    };
  });
}
