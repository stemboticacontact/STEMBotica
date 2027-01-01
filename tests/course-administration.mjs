import assert from "node:assert/strict";
import { test } from "node:test";
import {
  allowedMethods, blankCourse, blankLesson, certificateEligible, completeLesson, duplicateCourse,
  emptyRecord, moveItem, submitAssessment, transition, validateCourse,
} from "../src/components/platform-admin/studio/model.ts";

function draft() {
  const course = blankCourse();
  const intro = { ...blankLesson("Project"), title: "Develop a prototype", notes: "Build a fictional sample." };
  const review = {
    ...blankLesson("Final assessment"), title: "Review", required: false, prerequisite: intro.id,
    assessment: { passing: 75, attempts: 3, retakes: true, questions: [
      { id: "q", type: "Multiple select", prompt: "Choose the inputs.", options: ["Sensor", "Button", "Motor"],
        answers: [0, 1], explanation: "Sensors and buttons supply input.", marks: 3 },
      { id: "q2", type: "True / false", prompt: "A motor is an output.", options: ["True", "False"],
        answers: [0], explanation: "It responds to a signal.", marks: 1 },
    ] },
  };
  course.working.content = {
    ...course.working.content, title: "Signals", description: "Explore sample signals.", category: "Arduino",
    difficulty: "Beginner", duration: "1 hour", thumbnail: "art", overview: "video", outcomes: "Test a circuit.",
    modules: [{ id: "module", title: "Basics", lessons: [intro, review] }], certificate: true, requireFinal: true,
  };
  return { course, intro, review };
}

test("validation, role transitions and archive preserve immutable published versions", () => {
  assert.equal(transition(blankCourse(), "Under Review", "platform-admin"), undefined);
  const { course } = draft();
  const review = transition(course, "Under Review", "platform-admin");
  assert.equal(transition(review, "Ready to Publish", "platform-admin"), undefined);
  const ready = transition(review, "Ready to Publish", "super-admin");
  assert.equal(transition(ready, "Published", "platform-admin"), undefined);
  const published = transition(ready, "Published", "super-admin");
  const revision = transition(published, "Draft", "platform-admin");
  assert.equal(revision.working.number, 2);
  revision.working.content.modules[0].lessons[0].title = "Revised project";
  assert.equal(published.releases[0].content.modules[0].lessons[0].title, "Develop a prototype");
  assert.equal(transition(revision, "Archived", "platform-admin"), undefined);
  const archived = transition(published, "Archived", "super-admin");
  assert.equal(transition(archived, "Draft", "super-admin").working.number, 2);
});

test("reordering preserves IDs and duplicate courses get their own prerequisite references", () => {
  const { course, intro, review } = draft();
  const section = course.working.content.modules[0];
  const original = section.lessons;
  assert.deepEqual(validateCourse(course.working.content), []);
  section.lessons = moveItem(original, review.id, intro.id);
  assert.deepEqual(section.lessons.map((item) => item.id), [review.id, intro.id]);
  assert.match(validateCourse(course.working.content).join(" "), /prerequisite.*earlier/);
  section.lessons = original;
  const copy = duplicateCourse(course);
  const [first, final] = copy.working.content.modules[0].lessons;
  assert.notEqual(first.id, intro.id);
  assert.equal(final.prerequisite, first.id);
  assert.deepEqual(validateCourse(copy.working.content), []);
});

test("equivalent methods count once, multi-select is exact and retakes cannot erase earlier eligibility", () => {
  const { course, intro, review } = draft();
  const practical = blankLesson("Virtual practical");
  assert.deepEqual(allowedMethods({ ...practical.practical, mode: "Hardware optional" }), ["Virtual", "Hardware"]);
  assert.deepEqual(completeLesson(completeLesson(emptyRecord, practical), practical).done, [practical.id]);
  const start = completeLesson(emptyRecord, intro);
  assert.equal(certificateEligible(course.working.content, start), false);
  assert.equal(submitAssessment(start, review, { q: [0, 1] }), start);
  const pass = submitAssessment(start, review, { q: [0, 1], q2: [1] });
  assert.equal(pass.scores[review.id].last, 75);
  assert.equal(certificateEligible(course.working.content, pass), true);
  const fail = submitAssessment(pass, review, { q: [0, 1, 2], q2: [0] });
  assert.deepEqual(fail.scores[review.id], { best: 75, last: 25, attempts: 2 });
  assert.equal(certificateEligible(course.working.content, fail), true);
  const noRetake = { ...review, assessment: { ...review.assessment, retakes: false } };
  assert.equal(submitAssessment(fail, noRetake, { q: [0, 1], q2: [0] }), fail);
});
