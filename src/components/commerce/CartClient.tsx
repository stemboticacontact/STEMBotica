"use client";

import { PreviewAccess } from "./PreviewAccess";
import { siteStyles } from "@/lib/siteStyles";
import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Minus, Plus, ShoppingBag, Tag, Trash2 } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { formatINR } from "@/lib/format";
import { catalogue, matchingCourses, recommended } from "@/data/catalogue";
import { courseLine, kitLine, offers } from "@/lib/preview-cart";
import { totals } from "@/lib/products";
import { Button } from "@/components/ui/Button";

export function CartClient() {
  return (
    <PreviewAccess>
      <Preview />
    </PreviewAccess>
  );
}
function Preview() {
  const {
    cart,
    cartSubtotal,
    appliedCoupon,
    discountPercent,
    removeFromCart,
    updateQuantity,
    addToCart,
    applyCouponCode,
    clearCoupon,
  } = useApp();

  const [couponInput, setCouponInput] = useState(appliedCoupon ?? "");
  const [feedback, setFeedback] = useState<{ valid: boolean; message: string } | null>(null);

  const discountAmount = Math.round((cartSubtotal * discountPercent) / 100);
  const total = Math.max(0, cartSubtotal - discountAmount);

  const handleCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    const res = applyCouponCode(couponInput);
    setFeedback({ valid: res.valid, message: res.message });
  };

  const handleLoadSample = () => {
    const sample = catalogue.find((c) => recommended(c).length);
    if (!sample) return;
    const kit = kitLine(recommended(sample)[0], true);
    addToCart(courseLine(sample.slug)!);
    if (kit) addToCart(kit);
  };

  if (cart.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-10 text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EAF0E9] text-[#183D35]">
          <ShoppingBag className="h-7 w-7" aria-hidden="true" />
        </div>
        <h2 className={`${siteStyles.cardHeading} mt-4 text-slate-900`}>Your cart is empty</h2>
        <p className="mx-auto mt-2 max-w-md text-sm text-slate-600">
          Browse our Robotics, Arduino, IoT, Python, and AI courses or load a sample Course + Kit item to
          preview the checkout layout.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Button href="/courses" variant="primary">
            Explore Courses
          </Button>
          <button
            type="button"
            onClick={handleLoadSample}
            className="min-h-11 rounded-xl border border-[#183D35] bg-white px-5 py-2.5 text-sm font-semibold text-[#183D35] hover:bg-[#EAF0E9] cursor-pointer"
          >
            Load Sample Course + Kit
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="grid min-w-0 grid-cols-1 gap-8 lg:grid-cols-12">
      <p role="status" className="lg:col-span-12 text-sm">
        {totals(cart, offers).shipping
          ? "A physical kit requires shipping. No shipment is created in this preview."
          : "Digital access only · No shipping needed."}{" "}
        Course and kit prices are separate. Any offer applies only while both items remain in your cart.
      </p>
      <div className="space-y-4 lg:col-span-8">
        {cart.map((item) => (
          <div
            key={`${item.id}-${item.purchaseMode}`}
            className={`${siteStyles.card} ${siteStyles.cardPadding} flex flex-col justify-between gap-4 sm:flex-row sm:items-center`}
          >
            <div className="min-w-0">
              <span className="inline-block rounded-full bg-[#EAF0E9] px-2.5 py-0.5 text-[11px] font-semibold text-[#183D35]">
                {
                  {
                    "course-only": "Course only",
                    "kit-only": "Hardware kit",
                    "school-package": "School package",
                  }[item.purchaseMode]
                }
              </span>
              <h2 className={`${siteStyles.cardHeading} mt-2 text-slate-900`}>
                <Link
                  href={`/${item.itemType === "kit" ? "kits" : "courses"}/${item.slug}`}
                  className="hover:text-[#183D35]"
                >
                  {item.title}
                </Link>
              </h2>
              {item.itemType === "kit" &&
                matchingCourses(item.id).filter((c) => cart.some((line) => line.id === c.id)).length > 1 && (
                  <p>
                    One kit supports multiple courses in your cart. Increase its quantity only if you need
                    another.
                  </p>
                )}
              {item.itemType === "kit" && <p className="text-xs">Physical product · No course included</p>}
              <p className="mt-1 text-sm font-semibold text-slate-700">{formatINR(item.unitPrice)} each</p>
            </div>

            <div className="flex items-center justify-between gap-4 sm:justify-end">
              {item.purchaseMode !== "course-only" && (
                <div className="inline-flex items-center rounded-xl border border-slate-200 bg-slate-50">
                  <button
                    type="button"
                    aria-label={`Decrease quantity for ${item.title}`}
                    onClick={() => updateQuantity(item.id, item.purchaseMode, item.quantity - 1)}
                    className="inline-flex h-9 w-9 items-center justify-center text-slate-700 hover:bg-slate-200 rounded-l-xl cursor-pointer"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="w-8 text-center text-sm font-semibold">{item.quantity}</span>
                  <button
                    type="button"
                    aria-label={`Increase quantity for ${item.title}`}
                    onClick={() => updateQuantity(item.id, item.purchaseMode, item.quantity + 1)}
                    className="inline-flex h-9 w-9 items-center justify-center text-slate-700 hover:bg-slate-200 rounded-r-xl cursor-pointer"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
              )}

              <div className="text-right">
                <p className="font-heading text-base font-bold text-[#183D35]">
                  {formatINR(item.unitPrice * item.quantity)}
                </p>
              </div>

              <button
                type="button"
                aria-label={`Remove ${item.title}`}
                onClick={() => removeFromCart(item.id, item.purchaseMode)}
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl text-slate-400 hover:bg-red-50 hover:text-red-600 cursor-pointer"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Order Summary */}
      <aside className="min-w-0 lg:col-span-4">
        <div className={`${siteStyles.card} ${siteStyles.cardPadding}`}>
          <h2 className={`${siteStyles.cardHeading} text-slate-900`}>Order Summary</h2>

          <form onSubmit={handleCoupon} className="mt-4">
            <label
              htmlFor="cart-coupon"
              className="flex items-center gap-1.5 text-xs font-semibold text-slate-700"
            >
              <Tag className="h-3.5 w-3.5 text-[#183D35]" aria-hidden="true" />
              Coupon / School Batch Code
            </label>
            <div className="mt-2 flex gap-2">
              <input
                id="cart-coupon"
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
            {feedback && (
              <p
                role="status"
                className={`mt-2 rounded-lg px-2.5 py-1.5 text-xs font-medium ${
                  feedback.valid ? "bg-[#EAF3E9] text-[#246447]" : "bg-red-50 text-red-700"
                }`}
              >
                {feedback.message}
              </p>
            )}
            {appliedCoupon && (
              <button
                type="button"
                onClick={() => {
                  clearCoupon();
                  setCouponInput("");
                  setFeedback(null);
                }}
                className="mt-1.5 text-xs font-medium text-slate-500 underline hover:text-slate-800 cursor-pointer"
              >
                Remove code ({appliedCoupon})
              </button>
            )}
          </form>

          <dl className="mt-5 space-y-2.5 border-t border-slate-100 pt-4 text-sm">
            <div className="flex justify-between text-slate-600">
              <dt>Subtotal (Placeholder)</dt>
              <dd className="font-medium text-slate-900">{formatINR(cartSubtotal)}</dd>
            </div>
            {discountAmount > 0 && (
              <div className="flex justify-between text-[#246447]">
                <dt>Discount ({appliedCoupon})</dt>
                <dd className="font-semibold">-{formatINR(discountAmount)}</dd>
              </div>
            )}
            <div className="flex justify-between border-t border-slate-100 pt-3 font-heading text-base font-bold text-slate-900">
              <dt>Total</dt>
              <dd className="text-[#183D35]">{formatINR(total)}</dd>
            </div>
          </dl>

          <Link
            href="/checkout"
            className="mt-6 flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#B84B0B] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-[#C44D08]"
          >
            <span>Proceed to Checkout</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </aside>
    </div>
  );
}
