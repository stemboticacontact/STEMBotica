import { test } from "node:test";
import assert from "node:assert/strict";
import { renewalExpiry } from "../src/components/student/renewal.ts";

test("renewal adds twelve calendar months to active access or starts from the renewal date", () => {
  assert.equal(renewalExpiry("2027-11-30","2027-11-12"),"2028-11-30");
  assert.equal(renewalExpiry("2027-11-30","2027-11-30"),"2028-11-30");
  assert.equal(renewalExpiry("2027-11-30","2028-01-01"),"2029-01-01");
  assert.equal(renewalExpiry("2028-02-29","2028-01-01"),"2029-02-28");
});
