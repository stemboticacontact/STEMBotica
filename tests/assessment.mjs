import { test } from "node:test";
import assert from "node:assert/strict";
import { assessmentPlan, assessmentScore, recordResult } from "../src/components/student/assessment-data.ts";

test("assessment grading handles exact multiple selections and unanswered questions", () => {
  const { final } = assessmentPlan({ id: "course-intro-robotics" });
  assert.equal(assessmentScore(final, { 0: [0], 1: [2, 0], 2: [0] }), 100);
  assert.equal(assessmentScore(final, { 0: [0], 1: [0, 1, 2] }), 33);
  assert.equal(assessmentScore(final, {}), 0);
});
test("passing marks and limits are course-specific, and a failed retake keeps the prior best", () => {
  const robot = assessmentPlan({ id: "course-intro-robotics" }).final;
  const lamp = assessmentPlan({ id: "course-arduino-ldr" }).final;
  const score = assessmentScore(robot, { 0: [0], 2: [0] });
  assert.equal(score >= robot.passingMark, true);
  assert.equal(score >= lamp.passingMark, false);
  assert.equal(lamp.attemptLimit, 3);
  const passed = recordResult(undefined, score);
  assert.deepEqual(recordResult(passed, 0), { last: 0, best: 67, attempts: 2 });
});
