"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Lock, Tag } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { saveOrder } from "@/lib/preview-orders";
import { formatINR } from "@/lib/format";

export function CheckoutClient() {
  const { cart, clearCart, cartSubtotal, appliedCoupon, discountPercent, applyCouponCode } = useApp();
  const [couponInput, setCouponInput] = useState(appliedCoupon ?? "");
  const [couponFeedback, setCouponFeedback] = useState<{
    valid: boolean;
    message: string;
  } | null>(null);
  const [receipt,setReceipt] = useState("");
  const [error,setError] = useState("");

  const hasPhysicalKit = cart.some((item) => item.purchaseMode === "course-kit" || item.purchaseMode === "kit-only");
  const discountAmount = Math.round((cartSubtotal * discountPercent) / 100);
  const total = Math.max(0, cartSubtotal - discountAmount);

  const handleCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    const res = applyCouponCode(couponInput);
    setCouponFeedback({ valid: res.valid, message: res.message });
  };

  function completePreviewOrder() {
    if (!cart.length) return;
    const id = crypto.randomUUID();
    try {
      saveOrder({id, total, items:cart, assignments:{}});
      setReceipt(id);
      clearCart();
    } catch { setError("Unable to save this preview order in your browser."); }
  }

  if (receipt) return <section className="space-y-4 rounded-2xl border bg-white p-8">
    <h1 className="text-2xl font-bold">Preview order complete</h1>
    <p>Reference {receipt.slice(0,8)}. No payment was taken.</p>
    <Link className="mr-4 underline" href="/dashboard/student">View learner courses</Link>
    <Link className="underline" href="/dashboard/school-admin">Manage school seats</Link>
  </section>;

  return (
    <div className="grid min-w-0 grid-cols-1 gap-8 lg:grid-cols-12">
      {/* Parent / Student Details Form */}
      <div className="space-y-6 lg:col-span-7">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
          <h2 className="font-heading text-xl font-bold text-slate-900">
            {cart.some(item => item.seats) ? "School billing contact" : "Purchaser details"}
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            UI layout only — no personal data is transmitted or stored on any server.
          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="studentName" className="block text-xs font-semibold text-slate-700">
                {cart.some(item => item.seats) ? "School name" : "Learner or purchaser name"}
              </label>
              <input
                id="studentName"
                type="text"
                placeholder="For certificate"
                className="mt-1 min-h-11 w-full rounded-xl border border-slate-300 px-3.5 text-sm focus:border-[#183D35] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="studentClass" className="block text-xs font-semibold text-slate-700">
                Student Class *
              </label>
              <select
                id="studentClass"
                defaultValue="Class 7"
                className="mt-1 min-h-11 w-full rounded-xl border border-slate-300 bg-white px-3 text-sm focus:border-[#183D35] focus:outline-none"
              >
                {Array.from({ length: 9 }, (_, i) => `Class ${i + 4}`).map((cls) => (
                  <option key={cls} value={cls}>
                    {cls}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="parentName" className="block text-xs font-semibold text-slate-700">
                Contact name
              </label>
              <input
                id="parentName"
                type="text"
                placeholder="Parent full name"
                className="mt-1 min-h-11 w-full rounded-xl border border-slate-300 px-3.5 text-sm focus:border-[#183D35] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="parentPhone" className="block text-xs font-semibold text-slate-700">
                Contact phone / WhatsApp
              </label>
              <input
                id="parentPhone"
                type="tel"
                placeholder="+91 XXXXX XXXXX"
                className="mt-1 min-h-11 w-full rounded-xl border border-slate-300 px-3.5 text-sm focus:border-[#183D35] focus:outline-none"
              />
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="parentEmail" className="block text-xs font-semibold text-slate-700">
                Email for Course Access &amp; Receipt *
              </label>
              <input
                id="parentEmail"
                type="email"
                placeholder="parent@example.com"
                className="mt-1 min-h-11 w-full rounded-xl border border-slate-300 px-3.5 text-sm focus:border-[#183D35] focus:outline-none"
              />
            </div>
          </div>

          <div className="mt-8 border-t border-slate-100 pt-6">
            <h3 className="font-heading text-base font-bold text-slate-900">
              Kit Delivery Address {hasPhysicalKit ? "(Required for Physical Kit)" : "(Optional)"}
            </h3>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label htmlFor="addressLine" className="block text-xs font-semibold text-slate-700">
                  House / Flat / Street Address
                </label>
                <input
                  id="addressLine"
                  type="text"
                  placeholder="House no., locality, landmark"
                  className="mt-1 min-h-11 w-full rounded-xl border border-slate-300 px-3.5 text-sm focus:border-[#183D35] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="city" className="block text-xs font-semibold text-slate-700">
                  City &amp; State
                </label>
                <input
                  id="city"
                  type="text"
                  placeholder="e.g. Ghaziabad, UP"
                  className="mt-1 min-h-11 w-full rounded-xl border border-slate-300 px-3.5 text-sm focus:border-[#183D35] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="pincode" className="block text-xs font-semibold text-slate-700">
                  PIN Code
                </label>
                <input
                  id="pincode"
                  type="text"
                  maxLength={6}
                  placeholder="201206"
                  className="mt-1 min-h-11 w-full rounded-xl border border-slate-300 px-3.5 text-sm focus:border-[#183D35] focus:outline-none"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Order Summary & Razorpay Placeholder */}
      <aside className="lg:col-span-5">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
          <h2 className="font-heading text-lg font-bold text-slate-900">Order Summary</h2>

          {cart.length === 0 ? (
            <div className="mt-4 rounded-xl bg-slate-50 p-4 text-sm text-slate-600">
              No items in cart yet.{" "}
              <Link href="/courses" className="font-semibold text-[#183D35] underline">
                Pick a course
              </Link>{" "}
              or{" "}
              <Link href="/cart" className="font-semibold text-[#183D35] underline">
                load a sample item
              </Link>
              .
            </div>
          ) : (
            <ul className="mt-4 divide-y divide-slate-100 text-sm">
              {cart.map((item) => (
                <li
                  key={`${item.id}-${item.purchaseMode}`}
                  className="flex items-start justify-between gap-3 py-3"
                >
                  <div>
                    <p className="font-semibold text-slate-900">{item.title}</p>
                    <p className="text-xs text-slate-500">
                      {({ "course-kit": "Course + Kit", "course-only": "Course only", "kit-only": "Hardware kit", "school-package": "School package" })[item.purchaseMode]} ×{" "}
                      {item.quantity}
                    </p>
                  </div>
                  <span className="font-semibold text-slate-900">
                    {formatINR(item.unitPrice * item.quantity)}
                  </span>
                </li>
              ))}
            </ul>
          )}

          {/* Coupon Field */}
          <form onSubmit={handleCoupon} className="mt-4 border-t border-slate-100 pt-4">
            <label
              htmlFor="checkout-coupon"
              className="flex items-center gap-1.5 text-xs font-semibold text-slate-700"
            >
              <Tag className="h-3.5 w-3.5 text-[#183D35]" aria-hidden="true" />
              Coupon / School Batch Code
            </label>
            <div className="mt-2 flex gap-2">
              <input
                id="checkout-coupon"
                type="text"
                value={couponInput}
                onChange={(e) => setCouponInput(e.target.value)}
                placeholder="SCHOOL20 or STEM10"
                className="min-h-10 min-w-0 flex-1 rounded-xl border border-slate-300 px-3 text-sm uppercase placeholder:normal-case focus:border-[#183D35] focus:outline-none"
              />
              <button
                type="submit"
                className="min-h-10 rounded-xl bg-slate-900 px-3.5 text-xs font-semibold text-white hover:bg-slate-800 cursor-pointer"
              >
                Apply
              </button>
            </div>
            {couponFeedback && (
              <p
                role="status"
                className={`mt-2 rounded-lg px-2.5 py-1.5 text-xs font-medium ${
                  couponFeedback.valid ? "bg-[#EAF3E9] text-[#246447]" : "bg-red-50 text-red-700"
                }`}
              >
                {couponFeedback.message}
              </p>
            )}
          </form>

          <dl className="mt-5 space-y-2 border-t border-slate-100 pt-4 text-sm">
            <div className="flex justify-between text-slate-600">
              <dt>Subtotal</dt>
              <dd>{formatINR(cartSubtotal)}</dd>
            </div>
            {discountAmount > 0 && (
              <div className="flex justify-between text-[#246447]">
                <dt>Discount ({appliedCoupon})</dt>
                <dd>-{formatINR(discountAmount)}</dd>
              </div>
            )}
            <div className="flex justify-between border-t border-slate-100 pt-3 font-heading text-lg font-bold text-slate-900">
              <dt>Payable Amount</dt>
              <dd className="text-[#183D35]">{formatINR(total)}</dd>
            </div>
          </dl>

          {/* Razorpay UI Button Placeholder */}
          <button
            type="button"
            disabled={!cart.length} onClick={completePreviewOrder}
            className="mt-6 flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#183D35] px-5 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#102D27] cursor-pointer"
          >
            <Lock className="h-4 w-4" aria-hidden="true" />
            <span>Complete preview order</span>
          </button>

          <p className="mt-3 text-xs">Preview checkout uses sample prices. No payment or shipment is initiated.</p>
          {error && <p role="alert">{error}</p>}
        </div>
      </aside>
    </div>
  );
}
