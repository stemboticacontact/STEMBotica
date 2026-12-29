import { test } from 'node:test';
import assert from 'node:assert/strict';
import { progress } from '../src/components/student/learning.ts';

test('Access includes the expiry date and alerts only during the last 30 days',()=>{
  const course={completed:3, lessons:10, expires:"2027-01-31"};
  assert.equal(progress(course,"2026-12-31").reminder,"");
  assert.equal(progress(course,"2027-01-01").reminder,"Expires in 30 days");
  assert.equal(progress(course,"2027-01-23").urgent,false);
  assert.equal(progress(course,"2027-01-24").urgent,true);
  assert.equal(progress(course,"2027-01-31").urgent,true);
  assert.equal(progress(course,"2027-02-01").urgent,false);
  assert.equal(progress(course,"2027-01-30").reminder,"Expires in 1 day");
  assert.equal(progress(course,"2027-01-31").reminder,"Expires today");
  assert.equal(progress(course,"2027-02-01").status,"Expired");
});
test('Renewal updates entitlement without resetting learning progress',()=>{
  const course={completed:3,lessons:10,expires:"2026-01-31"};
  const at="2026-02-01";
  const renewed={...course,expires:"2027-01-31"};
  assert.equal(progress(renewed,at).percent,progress(course,at).percent);
  assert.equal(progress(renewed,at).status,"In Progress");
  assert.equal(progress({...renewed,completed:0},at).status,"Not started");
  assert.equal(progress({...renewed,completed:10},at).status,"Completed");
});
