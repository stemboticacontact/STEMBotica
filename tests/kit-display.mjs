import test from "node:test";
import assert from "node:assert/strict";
import { categories, componentLabel, validPin } from "../src/lib/kitDisplay.ts";
import { kitsData } from "../src/data/kits.ts";
import { kitGuides } from "../src/data/kitGuides.ts";

test("multiple categories, known quantities and PIN format", () => {
  const kit = { category: "Electronics", additionalCategories: ["Robotics"], quantities: { sensor: 2 } };
  assert.deepEqual(categories(kit), ["Electronics", "Robotics"]);
  assert.equal(componentLabel(kit, "sensor"), "sensor × 2");
  assert.equal(componentLabel(kit, "wire"), "wire");
  assert.equal(validPin("110001"), true);
  for (const invalid of ["012345", "12345", "1234567", "1a3456"]) assert.equal(validPin(invalid), false);
});

test("published kit guides have a stable slug, safety information and consistent component counts", () => {
  const ids = new Set();
  for (const k of kitsData.filter((k) => k.publicationStatus === "published")) {
    assert.ok(!ids.has(k.slug));
    ids.add(k.slug);
    assert.ok(kitGuides[k.id]?.safety);
    for (const [part, n] of Object.entries(k.quantities ?? {})) {
      assert.ok(k.contents.includes(part) && Number.isInteger(n) && n > 0);
    }
  }
});
