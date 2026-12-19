"use client";

import { PreviewAccess } from "./PreviewAccess";
import { siteStyles } from "@/lib/siteStyles";
import React, { useState } from "react";
import Link from "next/link";
import { Lock, Tag } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { readOrders, previewEnrolments, saveOrder } from "@/lib/preview-orders";
import { formatINR } from "@/lib/format";

export function CheckoutClient() {
  return (
    <PreviewAccess>
      <Preview />
    </PreviewAccess>
  );
}
function Preview() {
  const { cart, clearCart, cartSubtotal, appliedCoupon, discountPercent, applyCouponCode } = useApp();
  const [couponInput, setCouponInput] = useState(appliedCoupon ?? "");
  const [couponFeedback, setCouponFeedback] = useState<{
    valid: boolean;
    message: string;
  } | null>(null);
  const [receipt, setReceipt] = useState("");
  const [error, setError] = useState("");

  const hasPhysicalKit = cart.some((item) => item.itemType === "kit");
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
      const existing = previewEnrolments(readOrders());
      if (cart.some((item) => item.purchaseMode === "course-only" && existing.has(item.slug))) {
        setError(
          "This preview course is already in your learning workspace. Remove it from the cart to order a kit separately.",
        );
        return;
      }
      saveOrder({
        id,
        total,
        items: cart,
        assignments: {},
        payment: "simulation",
        fulfilment: hasPhysicalKit ? "simulated" : "none",
      });
      setReceipt(id);
      clearCart();
    } catch {
      setError("Unable to save this preview order in your browser.");
    }
  }

  if (receipt)
    return (
      <section className={`${siteStyles.card} ${siteStyles.cardPadding} space-y-4`}>
        <h2 className={siteStyles.cardHeading}>Preview order complete</h2>
        <p>Reference {receipt.slice(0, 8)}. No payment was taken.</p>
        <p>Use the Student, Parent or School Admin demo account to review your order.</p>
        <Link className="underline" href="/login">
          Sign in to a demo workspace
        </Link>
      </section>
    );

  return (
    <div className="grid min-w-0 grid-cols-1 gap-8 lg:grid-cols-12">
      <section className={`${siteStyles.card} ${siteStyles.cardPadding} self-start space-y-3 lg:col-span-7`}>
        <h2 className={`${siteStyles.cardHeading} text-brand-primary`}>What this preview includes</h2>
        <p className="text-sm leading-relaxed text-slate-600">
          Review your total and place a sample order. The preview saves your order in this browser and does
          not ask for personal details.
        </p>
        {hasPhysicalKit && (
          <p className="text-sm text-slate-600">
            Your order includes a physical kit. Shipping would be required. This simulation does not ship
            products.
          </p>
        )}
        {cart.some((item) => item.seats) && (
          <p className="text-sm text-slate-600">
            After checkout, sign in with the School Admin demo account to try assigning seats.
          </p>
        )}
      </section>

      {/* Order Summary & Razorpay Placeholder */}
      <aside className="lg:col-span-5">
        <div className={`${siteStyles.card} ${siteStyles.cardPadding}`}>
          <h2 className={`${siteStyles.cardHeading} text-slate-900`}>Order Summary</h2>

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
                      {
                        {
                          "course-only": "Course only",
                          "kit-only": "Hardware kit",
                          "school-package": "School package",
                        }[item.purchaseMode]
                      }{" "}
                      × {item.quantity}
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
            disabled={!cart.length}
            onClick={completePreviewOrder}
            className="mt-6 flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#183D35] px-5 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#102D27] cursor-pointer"
          >
            <Lock className="h-4 w-4" aria-hidden="true" />
            <span>Complete preview order</span>
          </button>

          <p className="mt-3 text-xs">
            Preview checkout uses sample prices. No payment or shipment is initiated.
          </p>
          {error && <p role="alert">{error}</p>}
        </div>
      </aside>
    </div>
  );
}
