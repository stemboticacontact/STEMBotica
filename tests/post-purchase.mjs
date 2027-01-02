import assert from "node:assert/strict";
import { test } from "node:test";
import { checkedOrder, orderKind, orderShipment, purchasedCourseIds, renewedExpiry, renewalOrder } from "../src/lib/purchase-results.ts";
import { renewalExpiry } from "../src/components/student/renewal.ts";

const date = "2027-01-01";
const quote = {subtotal:200,shipping:10,tax:30,bundle:5,coupon:{amount:10},payable:225,blocked:false,changed:[]};
const lines = [
  {item:{id:"course",itemType:"course",title:"Digital",quantity:1}, unitPrice:100},
  {item:{id:"kit",itemType:"kit",title:"Kit",quantity:1}, unitPrice:100},
];

test("only a successful sample record can provide learning and shipment state", () => {
  for (const state of ["Pending","Failed","Cancelled"]) {
    const order = checkedOrder("sample",state,date,lines,quote);
    assert.equal(orderShipment(order),undefined);
    assert.deepEqual(purchasedCourseIds([order]),[]);
  }
  const combined = checkedOrder("sample","Successful",date,lines,quote);
  assert.equal(orderKind(combined),"Course and kit");
  assert.equal(orderShipment(combined).stage,"Order Confirmed");
  assert.deepEqual(purchasedCourseIds([combined,combined]),["course"]);
  assert.equal(checkedOrder("sample","Successful",date,lines,{...quote,changed:[lines[0]]}),undefined);
  assert.equal(checkedOrder("sample","Successful",date,lines,{...quote,blocked:true}),undefined);
});

test("digital and kit confirmations are distinct and ignore unrelated tracking", () => {
  const digital = checkedOrder("sample","Successful",date,[lines[0]],quote);
  const kit = checkedOrder("sample","Successful",date,[lines[1]],quote);
  assert.equal(orderKind(digital),"Digital course");
  assert.equal(orderKind(kit),"STEM kit");
  assert.equal(orderShipment({...digital,shipment:{stage:"Delivered"}}),undefined);
  assert.deepEqual(purchasedCourseIds([kit]),[]);
});

test("only confirmed renewals extend the original enrolment and remain scoped to its scenario", () => {
  const base = { scenario:"personal",courseId:"course",title:"Test",price:100,taxPercent:18 };
  for (const expires of ["2026-12-31","2027-03-12"]) {
    const projected = renewalExpiry(expires,date);
    const details = {...base,expires,projected};
    const pending = renewalOrder("a","Pending",date,details);
    const paid = renewalOrder("b","Successful",date,details);
    assert.equal(renewedExpiry([pending],"personal","course",expires),expires);
    assert.equal(renewedExpiry([paid],"personal","other",expires),expires);
    assert.equal(renewedExpiry([paid],"school","course",expires),expires);
    assert.equal(renewedExpiry([pending,paid,paid],"personal","course",expires),projected);
    assert.equal(orderShipment(paid),undefined);
    assert.deepEqual(purchasedCourseIds([paid]),[]);
  }
});
