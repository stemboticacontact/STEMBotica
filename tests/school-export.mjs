import {test} from "node:test";
import assert from "node:assert/strict";
import {csvDocument} from "../src/components/school-admin/csv.ts";
import {enrolmentCompletion,courseSummaries} from "../src/components/school-admin/records.ts";

test("Excel-compatible CSV preserves quoting and disarms formula-like cells",()=>{
  const csv=csvDocument([["Student","Note"],['A "sample"', " =SUM(A1:A9)"],["Sample B","@formula"]]);
  assert.equal(csv,'\uFEFF"Student","Note"\r\n"A ""sample""","\' =SUM(A1:A9)"\r\n"Sample B","\'@formula"\r\n');
});
test("finishing every lesson cannot override an outstanding assessment",()=>{
  const enrolment={course:"Robotics",progress:100,academic:{complete:false}};
  assert.equal(enrolmentCompletion(enrolment),"In progress");
  const [course]=courseSummaries([{id:"example",enrolments:[enrolment]}]);
  assert.equal(course.completed,0);
});
