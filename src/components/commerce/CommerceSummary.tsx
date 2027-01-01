"use client";

import Link from "next/link";
import {
  BookOpen,
  Minus,
  Package,
  Plus,
  ShoppingBag,
  Tag,
  Trash2,
} from "lucide-react";
import { useState } from "react";
import { useApp } from "@/context/AppContext";
import { catalogue, matchingCourses } from "@/data/catalogue";
import { schoolLink, supportLink } from "@/lib/support";
import {
  checkoutQuote,
  type CheckoutQuote,
  type Delivery,
} from "@/lib/checkout-rules";
import { previewCoupons, previewTax } from "@/lib/checkout-preview";
import { offers } from "@/lib/preview-cart";

export const panel =
  "rounded-2xl border border-[#dbe6dc] bg-white p-4 shadow-sm sm:p-5";
export const button =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-3 py-2 text-center text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary disabled:opacity-50";
export const primary = button + " bg-[#b84708] text-white hover:bg-[#9c3907]";
export const secondary =
  button +
  " border border-brand-secondary bg-white text-brand-primary hover:bg-brand-primary-light";
export const field =
  "min-h-11 w-full min-w-0 rounded-xl border border-slate-400 bg-white px-3 py-2 text-base text-slate-900 focus:border-brand-primary focus:outline-2 focus:outline-brand-primary";
export const muted = "text-sm leading-relaxed text-slate-600";
const currency = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
});
export const money = (paise: number) => currency.format(paise / 100);

export function useQuote(delivery?: Delivery) {
  const { lines, appliedCoupon } = useApp();
  return checkoutQuote(
    lines,
    offers,
    previewCoupons,
    appliedCoupon,
    delivery,
    new Date().toISOString().slice(0, 10),
    previewTax,
  );
}

export function EmptyCart() {
  return (
    <section
      className={panel + " max-w-3xl space-y-4 py-10 text-center sm:py-14"}
    >
      <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-brand-primary-light text-brand-primary">
        <ShoppingBag aria-hidden size={25} />
      </div>
      <h2 className="text-xl font-bold text-brand-primary">
        Your cart is empty
      </h2>
      <p className={muted}>Choose a digital course, a STEM kit or both.</p>
      <div className="flex flex-wrap justify-center gap-2">
        <Link href="/courses" className={primary}>
          Explore courses
        </Link>
        <Link href="/kits" className={secondary}>
          Browse STEM kits
        </Link>
      </div>
    </section>
  );
}

export function CartItems({ compact = false }: { compact?: boolean }) {
  const { cart, lines, accessFor, updateQuantity, removeFromCart } = useApp();
  return (
    <ul
      className={compact ? "divide-y divide-brand-secondary" : "space-y-3"}
      aria-label="Cart items"
    >
      {lines.map(({ item, unitPrice, stock, blocked }) => {
        const kit = item.itemType === "kit";
        const access = !kit && accessFor(item.slug);
        const course =
          !kit && catalogue.find((entry) => entry.slug === item.slug);
        const Icon = kit ? Package : BookOpen;
        return (
          <li
            key={item.id}
            className={(compact ? "py-3" : panel) + " space-y-2"}
          >
            <div className="flex min-w-0 items-start gap-3">
              <div className="rounded-xl bg-brand-primary-light p-2 text-brand-primary">
                <Icon size={18} aria-hidden />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-semibold text-brand-primary">
                  {kit
                    ? "Physical STEM kit"
                    : item.purchaseMode === "school-package"
                      ? "Institutional package"
                      : "Digital course · 12 months"}
                </p>
                <Link
                  className="block break-words text-sm font-bold text-brand-primary hover:underline"
                  href={`/${kit ? "kits" : "courses"}/${item.slug}/`}
                >
                  {item.title}
                </Link>
                <p className={muted}>
                  {course && course.hardwareRequirement}
                  {course && " · "}
                  {money(unitPrice)}
                  {kit && " per kit"}
                </p>
              </div>
              <span className="shrink-0 text-sm font-semibold">
                {money(unitPrice * item.quantity)}
              </span>
            </div>
            {kit &&
              !compact &&
              matchingCourses(item.id).filter((c) =>
                cart.some((line) => line.id === c.id),
              ).length > 1 && (
                <p className={muted}>
                  One kit covers multiple courses in your cart. Increase its
                  quantity only if you need another.
                </p>
              )}
            {blocked && (
              <p className="text-sm font-semibold text-red-800">{blocked}</p>
            )}
            {access && (
              <div className="flex flex-wrap gap-2">
                {access === "active" && (
                  <Link
                    className={secondary}
                    href="/dashboard/student/?preview=personal"
                  >
                    View sample learning access
                  </Link>
                )}
                {access === "expired" && (
                  <Link
                    className={secondary}
                    href={supportLink("student", item.slug, "account")}
                  >
                    Get renewal assistance
                  </Link>
                )}
                {course && course.hasKit && (
                  <Link className={secondary} href="/kits">
                    Shop for a kit separately
                  </Link>
                )}
              </div>
            )}
            {item.purchaseMode === "school-package" && (
              <Link className={secondary} href={schoolLink}>
                School purchase assistance
              </Link>
            )}
            <div className="flex flex-wrap items-center justify-between gap-2">
              {kit ? (
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    className={secondary}
                    disabled={item.quantity <= 1}
                    aria-label={`Decrease quantity for ${item.title}`}
                    onClick={() =>
                      updateQuantity(
                        item.id,
                        item.purchaseMode,
                        item.quantity > stock
                          ? Math.max(1, stock)
                          : item.quantity - 1,
                      )
                    }
                  >
                    <Minus size={15} aria-hidden />
                  </button>
                  <output
                    className="min-w-8 text-center text-sm"
                    aria-label="Quantity"
                  >
                    {item.quantity}
                  </output>
                  <button
                    type="button"
                    className={secondary}
                    disabled={item.quantity >= stock}
                    aria-label={`Increase quantity for ${item.title}`}
                    onClick={() =>
                      updateQuantity(
                        item.id,
                        item.purchaseMode,
                        item.quantity + 1,
                      )
                    }
                  >
                    <Plus size={15} aria-hidden />
                  </button>
                </div>
              ) : (
                <span />
              )}
              <button
                type="button"
                className={button + " text-slate-700 hover:bg-slate-100"}
                aria-label={`Remove ${item.title}`}
                onClick={() => removeFromCart(item.id, item.purchaseMode)}
              >
                <Trash2 size={16} aria-hidden /> Remove
              </button>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

export function PriceChanges({ quote }: { quote: CheckoutQuote }) {
  const { acceptPrices } = useApp();
  if (!quote.changed.length) return null;
  return (
    <section
      className="space-y-2 rounded-xl border border-amber-400 bg-amber-50 p-3 text-sm text-amber-950"
      aria-label="Price changes"
    >
      <p className="font-semibold">Review updated prices</p>
      <ul className="list-disc pl-5">
        {quote.changed.map(({ item, unitPrice }) => (
          <li key={item.id}>
            {item.title}: {money(item.unitPrice * 100)} → {money(unitPrice)} per
            item
          </li>
        ))}
      </ul>
      <button type="button" className={secondary} onClick={acceptPrices}>
        Accept updated prices
      </button>
    </section>
  );
}

export function CouponForm() {
  const { appliedCoupon, applyCouponCode, clearCoupon } = useApp();
  const [input, setInput] = useState(appliedCoupon ?? "");
  const [feedback, setFeedback] = useState("");
  return (
    <form
      className="space-y-2"
      onSubmit={(event) => {
        event.preventDefault();
        setFeedback(applyCouponCode(input).message);
      }}
    >
      <label
        htmlFor="preview-coupon"
        className="flex items-center gap-2 text-sm font-semibold"
      >
        <Tag size={16} aria-hidden /> Coupon code
      </label>
      <div className="flex gap-2">
        <input
          id="preview-coupon"
          className={field}
          maxLength={24}
          value={input}
          onChange={(event) => setInput(event.target.value)}
          autoComplete="off"
        />
        <button className={secondary}>Apply</button>
      </div>
      {feedback && (
        <p role="status" className={muted}>
          {feedback}
        </p>
      )}
      {appliedCoupon && (
        <button
          type="button"
          className={button + " underline"}
          onClick={() => {
            clearCoupon();
            setInput("");
            setFeedback("");
          }}
        >
          Remove code {appliedCoupon}
        </button>
      )}
    </form>
  );
}

export function Totals({
  quote,
  estimate = false,
}: {
  quote: CheckoutQuote;
  estimate?: boolean;
}) {
  const { appliedCoupon } = useApp();
  return (
    <dl className="space-y-2 border-t border-brand-secondary pt-3 text-sm">
      <div className="flex justify-between gap-2">
        <dt>Subtotal</dt>
        <dd>{money(quote.subtotal)}</dd>
      </div>
      {!!quote.bundle && (
        <div className="flex justify-between gap-2">
          <dt>Sample bundle discount</dt>
          <dd>−{money(quote.bundle)}</dd>
        </div>
      )}
      {!!quote.coupon.amount && (
        <div className="flex justify-between gap-2">
          <dt>Coupon · {appliedCoupon}</dt>
          <dd>−{money(quote.coupon.amount)}</dd>
        </div>
      )}
      {appliedCoupon && !quote.coupon.amount && (
        <div className={muted}>
          <dt>{appliedCoupon}</dt>
          <dd>{quote.coupon.message}</dd>
        </div>
      )}
      <div className="flex justify-between gap-2">
        <dt>
          {estimate && quote.shipping ? "Estimated shipping" : "Shipping"}
        </dt>
        <dd>
          {quote.shipping == null
            ? "Enter a serviceable PIN"
            : quote.shipping
              ? money(quote.shipping)
              : "No shipping needed"}
        </dd>
      </div>
      <div className="flex justify-between gap-2">
        <dt>Sample taxes ({previewTax}%)</dt>
        <dd>{money(quote.tax)}</dd>
      </div>
      <div
        className="flex justify-between gap-2 border-t border-brand-secondary pt-3 text-base font-bold text-brand-primary"
        aria-live="polite"
      >
        <dt>
          {quote.shipping == null
            ? "Estimated total before shipping"
            : estimate
              ? "Estimated payable"
              : "Final payable (preview)"}
        </dt>
        <dd>{money(quote.payable)}</dd>
      </div>
    </dl>
  );
}
