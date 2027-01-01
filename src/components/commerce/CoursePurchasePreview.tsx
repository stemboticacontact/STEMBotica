"use client";

import Link from "next/link";
import { useState } from "react";
import { useApp } from "@/context/AppContext";
import { catalogue, guides } from "@/data/catalogue";
import { checkoutQuote, type QuoteLine } from "@/lib/checkout-rules";
import { courseLine, kitLine, offers } from "@/lib/preview-cart";
import { supportLink } from "@/lib/support";
import { money, muted, primary, secondary } from "./CommerceSummary";

export function CoursePurchasePreview({ slug }: { slug: string }) {
  const { cart, cartReady, accessFor, addPurchase } = useApp();
  const [selected, select] = useState("");
  const info = catalogue.find((item) => item.slug === slug);
  const course = courseLine(slug);
  if (!course || !info) return null;
  const access = accessFor(slug);
  const kits = guides.flatMap((kit) => {
    const item = [...info.compatibleKitIds, ...info.expansionKitIds].includes(
      kit.id,
    )
      ? kitLine(kit, access !== "active" && access !== "expired")
      : undefined;
    return item ? [item] : [];
  });
  const kit = kits.find((item) => item.id === selected);
  const alreadyCourse = cart.some((item) => item.id === course.id);
  const alreadyKit = Boolean(kit && cart.some((item) => item.id === kit.id));
  const choices = [...(access ? [] : [course]), ...(kit ? [kit] : [])];
  const lines: QuoteLine[] = choices.map((item) => ({
    item: { ...item, quantity: 1 },
    unitPrice: item.unitPrice * 100,
    stock: 1,
  }));
  const quote = checkoutQuote(lines, offers, [], null, undefined, "", 0);
  return (
    <section
      className="space-y-3 border-t border-brand-secondary bg-brand-primary-light/35 p-4 sm:p-5"
      aria-label="Course purchase preview"
    >
      <p className="text-xs font-bold uppercase tracking-wider text-brand-primary">
        Purchase preview
      </p>
      <h2 className="text-lg font-bold text-brand-primary">
        {access ? "Course access and kits" : "12 months of course access"}
      </h2>
      {!access && (
        <p className={muted}>
          One enrolment includes all course learning materials.
        </p>
      )}
      <p className="text-sm font-semibold">{info.hardwareRequirement}</p>
      <p className={muted}>
        {info.hardware === "required"
          ? "Use your own compatible components or select a kit for the physical activities."
          : info.hardware === "optional"
            ? "Learn digitally or use compatible components for the hardware activities."
            : "Complete this course digitally."}
      </p>
      {access === "active" && (
        <p className={muted}>
          Already enrolled in this sample course. You can order a kit
          separately.
        </p>
      )}
      {access === "expired" && (
        <Link
          className={secondary}
          href={supportLink("student", slug, "account")}
        >
          Get renewal assistance
        </Link>
      )}
      {!!kits.length && (
        <fieldset className="space-y-1">
          <legend className="mb-1 text-sm font-semibold">
            Compatible kit selection
          </legend>
          {[{ id: "", title: "No kit", unitPrice: 0 }, ...kits].map((item) => (
            <label
              className="flex min-h-11 items-center gap-2 rounded-lg border border-brand-secondary bg-white px-2 text-sm"
              key={item.id}
            >
              <input
                type="radio"
                name={"kit-for-" + slug}
                value={item.id}
                checked={selected === item.id}
                onChange={() => select(item.id)}
                className="accent-brand-primary"
              />
              <span className="min-w-0 flex-1">{item.title}</span>
              {item.id && (
                <span className="shrink-0 text-xs font-semibold">
                  {money(item.unitPrice * 100)}
                </span>
              )}
            </label>
          ))}
        </fieldset>
      )}
      <dl className="space-y-1 text-sm">
        {!access && (
          <div className="flex justify-between">
            <dt>Digital course</dt>
            <dd>{money(course.unitPrice * 100)}</dd>
          </div>
        )}
        {kit && (
          <div className="flex justify-between">
            <dt>Selected kit</dt>
            <dd>{money(kit.unitPrice * 100)}</dd>
          </div>
        )}
        {!!quote.bundle && (
          <div className="flex justify-between">
            <dt>Sample bundle discount</dt>
            <dd>−{money(quote.bundle)}</dd>
          </div>
        )}
        {!!choices.length && (
          <div
            aria-live="polite"
            className="flex justify-between border-t border-brand-secondary pt-2 font-semibold"
          >
            <dt>Sample subtotal</dt>
            <dd>{money(quote.payable)}</dd>
          </div>
        )}
      </dl>
      {alreadyKit && (
        <p className={muted}>
          This kit is already in your cart. Its quantity will stay the same.
        </p>
      )}
      <div className="flex flex-wrap gap-2">
        {choices.length > 0 && (
          <button
            type="button"
            disabled={
              !cartReady ||
              ((Boolean(access) || alreadyCourse) && (!kit || alreadyKit))
            }
            className={primary}
            onClick={() => addPurchase(choices)}
          >
            {access ? "Add selected kit" : "Add selection to cart"}
          </button>
        )}
        {cart.length > 0 && (
          <Link className={secondary} href="/cart/">
            View cart
          </Link>
        )}
      </div>
    </section>
  );
}
