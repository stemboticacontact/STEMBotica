import test from "node:test";
import assert from "node:assert/strict";
import { initial, adjust, correct, restore, success, lampOn, feedback } from "../src/lib/streetLight.ts";
import { selectFeatured, columns, availability, activeNow } from "../src/data/release.ts";

test("lamp and success require strict comparisons over the entire slider range", () => {
  assert.equal(initial().daylight, 80);
  assert.equal(initial().threshold, 40);
  assert.equal(lampOn(initial()), false);
  for (let i = 0; i <= 100; i++) {
    const first = adjust(initial(), i);
    assert.equal(lampOn(first), i < 40);
    assert.equal(success(first), i < 40);
    const second = adjust(initial(2), i);
    assert.equal(second.daylight, 50);
    assert.equal(success(second), i > 50);
  }
  assert.match(feedback(adjust(initial(), 40)), /Equal/);
});
test("debugging needs a new bright and dark test after correcting the rule", () => {
  const bug = initial(3);
  assert.ok(lampOn(bug));
  const fixed = correct(adjust(bug, 10), true);
  assert.ok(!success(fixed));
  const bright = adjust(fixed, 90);
  assert.ok(!success(adjust(bright, 40)));
  const dark = adjust(bright, 20);
  assert.ok(success(dark));
  assert.ok(!success(correct(correct(dark, false), true)));
  assert.deepEqual(restore(JSON.stringify(dark)), dark);
  for (const input of [null, "{", "null", "{}", JSON.stringify({ ...dark, daylight: 101 })])
    assert.deepEqual(restore(input), initial());
});
test("only published featured entries, ordered and limited with responsive variants", () => {
  const item = { publicationStatus: "published", featured: true, featuredOrder: 1 };
  const hidden = ["under review", "draft", "archived"].map((publicationStatus) => ({
    ...item,
    publicationStatus,
  }));
  for (let count = 0; count <= 8; count++) {
    const fixtures = Array.from({ length: count }, (_, i) => ({ ...item, featuredOrder: count - i }));
    const result = selectFeatured([...hidden, ...fixtures, { ...item, featured: false }]);
    assert.deepEqual(result, fixtures.reverse().slice(0, 6));
    if (count === 1) assert.equal(columns(count), "");
    if (count === 2 || count === 4) assert.equal(columns(count), "sm:grid-cols-2");
    if (count === 3 || count > 4) assert.match(columns(result.length), /lg:grid-cols-3/);
  }
});
test("release controls fail closed and publication windows expire", () => {
  for (const mode of ["testing", "prelaunch", "production"]) {
    const flags = availability(mode);
    for (const name of [
      "pricing",
      "certificates",
      "liveAssessments",
      "shipping",
      "kitOrdering",
      "authentication",
      "schoolSeats",
      "paidEnrolment",
    ])
      assert.equal(flags[name], false);
  }
  assert.ok(!activeNow({ starts: "2030-01-01" }, 0));
  assert.ok(!activeNow({ ends: "2001-01-01" }, Date.parse("2001-01-01")));
  assert.ok(activeNow({}));
});
