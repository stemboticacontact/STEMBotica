import { test } from "node:test";
import assert from "node:assert/strict";
import { schoolRoster, courseSummaries, filteredRoster, noFilters, validity } from "../src/components/school-admin/records.ts";

const today = "2027-01-01";
const complete = {course:"Robotics",progress:100,expires:"2027-03-10",certificate:"Issued"};
const expired = {course:"Arduino",progress:55,expires:"2026-12-30",certificate:"Not eligible"};
const roster = [
  {id:"a",schoolId:"school-one", name:"Sample One",username:"sample-one",grade:"8",section:"B",enrolments:[complete,expired]},
  {id:"b",schoolId:"school-one", name:"Sample Two",username:"sample-two",grade:"8",section:"A",enrolments:[complete]},
  {id:"c",schoolId:"school-two", name:"Sample Three",username:"sample-three",grade:"8",section:"A",enrolments:[complete]},
];
test("school scoping and course totals separate students from enrolments",()=>{
  const scoped = schoolRoster(roster,"school-one");
  assert.deepEqual(scoped.map(row=>row.id),["a","b"]);
  assert.deepEqual(courseSummaries(scoped).map(row=>[row.course,row.count,row.completed,row.rate]),[
    ["Robotics",2,2,100],["Arduino",1,0,0],
  ]);
  assert.equal(schoolRoster(roster,"other").length,0);
});
test("enrolment filters match one course and use inclusive expiry",()=>{
  assert.equal(validity(today,today),"Expiring soon");
  assert.equal(validity("2027-01-31",today),"Expiring soon");
  assert.equal(validity("2027-02-01",today),"Active");
  const scoped = schoolRoster(roster,"school-one");
  assert.equal(filteredRoster(scoped,"sample",{...noFilters,course:"Robotics",access:"Expired"},today).length,0);
  assert.deepEqual(filteredRoster(scoped,"ONE",{...noFilters,course:"Arduino",access:"Expired",certificate:"Not eligible",grade:"8",section:"B"},today).map(row=>row.id),["a"]);
});
