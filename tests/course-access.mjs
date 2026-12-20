import test from "node:test";
import assert from "node:assert/strict";
import { activeAccess } from "../src/lib/courseAccess.ts";

const now = Date.parse("2026-01-01T00:00:00Z");
const enrolled = { courseId: "robot", status: "enrolled", expiresAt: "2027-01-01T00:00:00Z", progress: 0 };

test("course access requires an active matching enrolment and valid progress", () => {
  for (const change of [
    { status: "expired" },
    { status: "demo" },
    { courseId: "other" },
    { expiresAt: "invalid" },
    { expiresAt: new Date(now).toISOString() },
    { progress: NaN },
    { progress: -1 },
    { progress: 101 },
  ]) {
    assert.equal(activeAccess({ ...enrolled, ...change }, "robot", now), null);
  }
  for (const value of [null, {}, { kitPurchased: true }, "student"])
    assert.equal(activeAccess(value, "robot", now), null);
});

test("start and resume states are independent of kit ownership and expire", () => {
  for (const progress of [0, 35, 100]) {
    assert.deepEqual(activeAccess({ ...enrolled, progress }, "robot", now), {
      progress,
      expiresAt: enrolled.expiresAt,
    });
  }
  assert.equal(activeAccess(enrolled, "robot", Date.parse(enrolled.expiresAt)), null);
});
