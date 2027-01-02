import assert from "node:assert/strict";
import {test} from "node:test";
import {checkoutErrors,checkoutQuote,prepareHostedPayment,validPin} from "../src/lib/checkout-rules.ts";

const course = {id:"digital",slug:"digital",title:"Digital",itemType:"course",purchaseMode:"course-only",unitPrice:999,quantity:1};
const kit = {id:"physical",slug:"physical",title:"Kit",itemType:"kit",purchaseMode:"kit-only",unitPrice:1200,quantity:2};
const lines = [{item:course,unitPrice:99900,stock:1},{item:kit,unitPrice:120000,stock:3}];
const offers = [{courseId:"digital",kitId:"physical",amount:150}];
const coupons = [
  {code:"DEMO10",type:"percent",amount:10,approved:true},
  {code:"FIXED",type:"fixed",amount:35000,scope:"kit",approved:true},
  {code:"INACTIVE",type:"percent",amount:30,approved:false},
  {code:"EXPIRED",type:"percent",amount:30,approved:true,through:"2026-12-31"},
];
const today="2027-01-01";
const delivery={label:"Sample delivery",paise:7900};
const details={billingName:"Sample Payer",billingEmail:"payer@example.invalid",billingState:"Delhi",
  recipient:"Sample Person",phone:"+91 99999 00000",address:"12 Sample Road",city:"Example",state:"Delhi",pin:"110001"};

test("quote applies one compatible bundle discount and an approved coupon in integer paise",()=>{
  const q=checkoutQuote(lines,offers,coupons,"demo10",delivery,today,18);
  assert.equal(q.subtotal,339900);
  assert.equal(q.bundle,15000);
  assert.equal(q.coupon.amount,32490);
  assert.equal(q.shipping,7900);
  assert.equal(q.tax,54056);
  assert.equal(q.payable,354366);
});

test("coupons are capped to eligible items and date and approval rules still apply",()=>{
  assert.equal(checkoutQuote(lines,offers,coupons,"FIXED",delivery,today,18).coupon.amount,35000);
  for(const code of ["INACTIVE","EXPIRED","UNKNOWN"])
    assert.equal(checkoutQuote(lines,offers,coupons,code,delivery,today,18).coupon.amount,0);
  const digital=checkoutQuote([lines[0]],offers,coupons,"FIXED",delivery,today,18);
  assert.equal(digital.bundle,0);
  assert.equal(digital.shipping,0);
  assert.equal(digital.coupon.amount,0);
  assert.equal(checkoutQuote([lines[1]],offers,coupons,null,undefined,today,18).shipping,undefined);
});

test("hosted handoff requires personal access, an accepted quote and validated physical delivery",()=>{
  const valid=checkoutQuote(lines,offers,coupons,null,delivery,today,18);
  assert.equal(prepareHostedPayment(lines,valid,details,false,null,"standard"),undefined);
  const waiting=checkoutQuote(lines,offers,coupons,null,undefined,today,18);
  assert.equal(prepareHostedPayment(lines,waiting,details,true,null,"standard"),undefined);
  const changed=checkoutQuote([{...lines[0],unitPrice:109900},lines[1]],offers,coupons,null,delivery,today,18);
  assert.equal(changed.changed.length,1);
  assert.equal(prepareHostedPayment(lines,changed,details,true,null,"standard"),undefined);
  const blocked=checkoutQuote([lines[0],{...lines[1],blocked:"Out of stock"}],offers,coupons,null,delivery,today,18);
  assert.equal(prepareHostedPayment(lines,blocked,details,true,null,"standard"),undefined);
  assert.deepEqual(prepareHostedPayment(lines,valid,details,true,null,"standard").items,[{id:"digital",quantity:1},{id:"physical",quantity:2}]);
});

test("digital handoff omits delivery and physical validation rejects unsupported PIN codes",()=>{
  assert.equal(validPin("010001"),false);
  assert.match(checkoutErrors({...details,pin:"999999"},true).pin,/unavailable/);
  assert.deepEqual(checkoutErrors({...details,pin:"",address:"",phone:""},false),{});
  const quote=checkoutQuote([lines[0]],offers,coupons,null,undefined,today,18);
  const request=prepareHostedPayment([lines[0]],quote,details,true,null);
  assert.equal(request.delivery,undefined);
  assert.equal(request.billing.billingName,"Sample Payer");
});
