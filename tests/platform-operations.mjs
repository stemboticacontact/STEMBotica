import { test } from "node:test";
import assert from "node:assert/strict";
import {
  adjustStock, advanceShipping, availability, defaultOperator, offerError, orderTotal,
  parseMoney, permitted, productQuantity, quoteOffer, refundable, requestRefund,
} from "../src/components/platform-admin/operations/model.ts";

const payment = { state: "Successful", reference: "DEMO", captured: 12000, refunded: 1000, reconciled: false };
const order = {
  lines: [{ name: "Digital", units: 1, price: 5000 }, { name: "Kit", units: 1, price: 8000 }],
  discount: 1000, payment, courseAccess: "Active",
  shipping: { address: "Sample", state: "Awaiting dispatch", carrier: "", tracking: "" },
  refunds: [], history: [],
};

test("money and stock respect whole units and exact minor amounts", () => {
  assert.equal(parseMoney("12.23"), 1223);
  assert.ok(Number.isNaN(parseMoney("12.235")));
  const kit = { sku: "KIT", state: "Active", kind: "Standalone kit", stock: 3, threshold: 2, history: [] };
  const bundle = { sku: "BUNDLE", stock: 8, kind: "Course-and-kit bundle", kitSkus: ["KIT"] };
  assert.equal(adjustStock(kit, 0.5, "Invalid", "2027-01-01"), undefined);
  assert.equal(adjustStock(kit, -4, "Invalid", "2027-01-01"), undefined);
  const adjusted = adjustStock(kit, -2, "Sample recount", "2027-01-01T12:00:00Z");
  assert.equal(availability(adjusted), "Low stock");
  assert.equal(productQuantity(bundle, [adjusted]), 1);
  assert.equal(productQuantity(bundle, [{ ...adjusted, state: "Archived" }]), 0);
  assert.equal(adjusted.history[0].reason, "Sample recount");
  assert.equal(kit.stock, 3);
});

test("refund requests reserve the remaining balance without changing payments or entitlements", () => {
  assert.equal(orderTotal(order), 12000);
  assert.equal(refundable(order), 11000);
  const refund = { amount: 3500, kind: "Partial", reason: "Sample reason", date: "2027-01-01", id: "REF" };
  assert.equal(requestRefund(order, { ...refund, amount: 11000 }), undefined);
  const next = requestRefund(order, refund);
  assert.equal(refundable(next), 7500);
  assert.equal(next.payment, payment);
  assert.equal(next.courseAccess, "Active");
  assert.equal(refundable(requestRefund(next, { ...refund, kind: "Full", amount: 7500 })), 0);
  assert.equal(requestRefund({ ...order, payment: { ...payment, state: "Failed" } }, refund), undefined);
});

test("physical fulfilment stays independent of course access", () => {
  assert.equal(advanceShipping({ ...order, payment: { ...payment, state: "Pending" } }, "Sample", "123", "2027-01-01"), undefined);
  const dispatched = advanceShipping(order, "Sample", "123", "2027-01-01");
  assert.equal(dispatched.courseAccess, "Active");
  assert.equal(dispatched.shipping.state, "Dispatched");
  const delivered = advanceShipping(dispatched, "Sample", "123", "2027-01-02");
  assert.equal(delivered.shipping.state, "Delivered");
  assert.equal(advanceShipping(delivered, "Sample", "123", "2027-01-03"), undefined);
});

test("permissions and dated offers enforce their configured eligibility", () => {
  assert.equal(permitted("platform-admin", defaultOperator, "Refunds"), false);
  assert.equal(permitted("super-admin", defaultOperator, "Refunds"), true);
  assert.equal(permitted("platform-admin", { ...defaultOperator, status: "Suspended" }, "Reporting"), false);
  const offer = { id: "SCHOOL", type: "School arrangement", code: "", audience: "Schools",
    from: "2027-01-01", to: "2027-01-31", active: true, target: "willow",
    percent: 10, perStudent: 45000, packageAmount: 300000, minimumSeats: 8 };
  const quote = { today: "2027-01-31", buyer: "Schools", target: "willow", subtotal: 500000, seats: 8 };
  assert.equal(offerError(offer, []), "");
  assert.ok(offerError({ ...offer, to: "2026-12-31" }, []));
  assert.deepEqual(quoteOffer(offer, quote), { basis: 300000, total: 270000 });
  assert.equal(quoteOffer(offer, { ...quote, seats: 7 }), undefined);
  assert.equal(quoteOffer(offer, { ...quote, today: "2027-02-01" }), undefined);
});
