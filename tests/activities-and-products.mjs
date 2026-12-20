import assert from "node:assert/strict";
import test from "node:test";
import {
  execute,
  commands,
  validProgram,
  train,
  classify,
  testFruit,
  samples,
  legacySolved,
  blankLabels,
  validLabels,
} from "../src/lib/challenges.ts";
import { progress } from "../src/lib/progress.ts";
import {
  insert,
  bundleQuote,
  totals,
  enrolledSlugs,
  validateCatalogue,
  mayOrder,
  availableLines,
} from "../src/lib/products.ts";

const [F, L, R] = commands.map((action) => (count = 1) => ({ action, count }));
test("movement, turns, repeats, bounds and collision stop", () => {
  assert.deepEqual(
    execute([L(), R(), F()]).frames.map((f) => [f.cell, f.direction]),
    [
      [20, 0],
      [20, 3],
      [20, 0],
      [21, 0],
    ],
  );
  assert.equal(execute([L(4)]).frames.at(-1).direction, 0);
  assert.equal(execute([R(), F()]).result, "edge");
  assert.equal(execute([F()]).result, "short");
  const crash = execute([F(4), L()]);
  assert.equal(crash.result, "obstacle");
  assert.equal(crash.frames.at(-1).cell, 22);
  assert.equal(crash.index, 0);
});
test("bounded repeatable robot solution", () => {
  const program = [F(2), L(), F(4), R(), F(2)];
  const result = execute(program);
  assert.equal(result.result, "success");
  assert.equal(result.frames.at(-1).cell, 4);
  assert.deepEqual(execute(program), result);
  for (const input of [
    null,
    [F(0)],
    [F(Infinity)],
    [F(1.2)],
    [null],
    Array(17).fill(F()),
    [{ action: "Skip", count: 1 }],
  ]) {
    assert.ok(!validProgram(input));
    assert.throws(() => execute(input));
  }
});
test("legacy completion only maps to lamp, including exact threshold", () => {
  for (const [step, daylight, done] of [
    [1, 40, false],
    [1, 39, true],
    [2, 50, true],
    [5, 80, true],
  ])
    assert.equal(legacySolved({ step, daylight }), done);
});
test("learner labels, held-out test, changed model and incorrect labels", () => {
  const labels = blankLabels();
  assert.ok(!samples.includes(testFruit));
  labels[0] = "Apple";
  assert.deepEqual(train(labels), []);
  labels[2] = "Banana";
  const before = train(labels);
  assert.equal(before.length, 2);
  assert.equal(classify(before, testFruit).label, "Banana");
  labels[4] = "Apple";
  assert.equal(classify(train(labels), testFruit).label, "Apple");
  assert.equal(classify(before, testFruit).label, "Banana");
  labels[4] = "Banana";
  assert.equal(classify(train(labels), testFruit).label, "Banana");
  assert.ok(validLabels(labels));
  assert.ok(!validLabels(["Apple"]));
});
const course = {
  id: "c",
  slug: "one",
  itemType: "course",
  purchaseMode: "course-only",
  unitPrice: 100,
  publicationStatus: "published",
  hardware: "optional",
  compatibleKitIds: ["k"],
  recommendedKitIds: ["k"],
  expansionKitIds: [],
};
const kit = {
  id: "k",
  slug: "kit",
  itemType: "kit",
  purchaseMode: "kit-only",
  unitPrice: 80,
  publishedPrice: 80,
  publicationStatus: "published",
  purchaseIndependently: true,
  purchaseWithCourse: true,
  requiredBaseKitIds: [],
  relatedKitIds: [],
  stockStatus: "available",
  shippingAvailability: true,
};
const other = { ...course, id: "c2", slug: "two", hardware: "required" };
const standalone = { ...kit, id: "independent", purchaseWithCourse: false };
const expansion = { ...standalone, id: "ext", requiredBaseKitIds: ["k"] };
test("standalone, shared, multiple, required, expansion and digital only", () => {
  validateCatalogue(
    [
      { ...course, compatibleKitIds: ["k", "independent"], expansionKitIds: ["ext"] },
      other,
      { ...course, id: "digital", hardware: "none", compatibleKitIds: [], recommendedKitIds: [] },
    ],
    [kit, standalone, expansion],
  );
  assert.throws(() => validateCatalogue([course], []));
  assert.throws(() => validateCatalogue([course], [kit, kit]));
  assert.throws(() => validateCatalogue([{ ...course, recommendedKitIds: ["x"] }], [kit]));
  assert.throws(() => validateCatalogue([], [expansion]));
  assert.throws(() => validateCatalogue([], [expansion, { ...kit, requiredBaseKitIds: ["ext"] }]));
  assert.ok(mayOrder(standalone, false));
  assert.ok(!mayOrder(standalone, true));
  assert.deepEqual(
    availableLines(insert([], expansion), [], [kit, expansion]).map((i) => i.id),
    ["ext"],
  );
});
test("unavailable, archived, unpublished and dependent items fail closed", () => {
  const lines = insert(insert([], course), kit);
  for (const change of [
    { stockStatus: "unavailable" },
    { publicationStatus: "archived" },
    { publishedPrice: undefined },
    { shippingAvailability: false },
  ]) {
    assert.deepEqual(
      availableLines(lines, [course], [{ ...kit, ...change }]).map((i) => i.id),
      ["c"],
    );
  }
  assert.deepEqual(
    availableLines(lines, [{ ...course, publicationStatus: "draft" }], [kit]).map((i) => i.id),
    ["k"],
  );
  assert.deepEqual(availableLines(lines.slice(1), [], [{ ...kit, purchaseIndependently: false }]), []);
});
test("course and kit independent totals, discount removal, duplicate control, quantities, later order", () => {
  const offer = [{ courseId: "c", kitId: "k", amount: 10 }];
  const digital = insert([], course, 2);
  const physical = insert([], kit, 2);
  const pair = insert(digital, kit, 2);
  assert.deepEqual(totals(pair, offer), { subtotal: 250, savings: 10, shipping: true });
  assert.deepEqual(totals(pair.slice(1), offer), { subtotal: 160, savings: 0, shipping: true });
  assert.deepEqual(totals(pair.slice(0, 1), offer), { subtotal: 100, savings: 0, shipping: false });
  assert.equal(totals(insert(insert(pair, other), kit)).subtotal, 360);
  assert.deepEqual(insert(pair, course), pair);
  assert.deepEqual(enrolledSlugs([...digital, ...physical, ...digital]), new Set(["one"]));
  assert.equal(enrolledSlugs(physical).size, 0);
});
const plan = { required: ["concept", "project"], alternatives: [["virtual", "hardware"]] };
const scores = { 0: 4, 1: 5, final: 25 };
test("equal routes and no double credit, no purchase or optional demo needed", () => {
  for (const routes of [["virtual"], ["hardware"], ["virtual", "hardware"]]) {
    const result = progress(plan, [...plan.required, ...routes], scores, 2);
    assert.equal(result.percent, 100);
    assert.ok(result.eligible);
  }
  assert.ok(!progress(plan, [...plan.required, "kit", "attempted-virtual"], scores, 2).eligible);
  assert.ok(!progress(plan, [...plan.required, "hardware"], { ...scores, final: 24 }, 2).eligible);
  assert.ok(!progress(plan, [...plan.required, "hardware"], scores, 3).eligible);
  assert.ok(progress({ ...plan, alternatives: [] }, plan.required, scores, 2).eligible);
});
test("compulsory physical outcome cannot be substituted", () => {
  const physical = { ...plan, alternatives: [], physicalRequired: true };
  assert.ok(!progress(physical, [...plan.required, "virtual"], scores, 2).eligible);
  assert.ok(progress(physical, [...plan.required, "hardware"], scores, 2).eligible);
});

test("explicit kit pairs use approved prices and only compatible offers", () => {
  const listing = { ...course, publishedPrice: 100 };
  const quote = (amount) => bundleQuote(listing, kit, [{ courseId: "c", kitId: "k", amount }]);
  assert.deepEqual(quote(10), { subtotal: 170, savings: 10, shipping: true });
  for (const invalid of [-1, 0.5, 81]) assert.equal(quote(invalid).subtotal, 180);
  assert.equal(bundleQuote(course, kit), null);
  assert.equal(bundleQuote({ ...listing, compatibleKitIds: [] }, kit), null);
  assert.equal(bundleQuote({ ...listing, compatibleKitIds: [], expansionKitIds: ["k"] }, kit).subtotal, 180);
  assert.equal(bundleQuote(listing, standalone), null);
  for (const stockStatus of ["unknown", "unavailable", "coming-soon", "customised", "discontinued"]) {
    assert.equal(bundleQuote(listing, { ...kit, stockStatus }), null);
    assert.equal(mayOrder({ ...kit, stockStatus }, false), false);
  }
  assert.equal(mayOrder({ ...kit, productType: "Components & Accessories" }, false), false);
});
