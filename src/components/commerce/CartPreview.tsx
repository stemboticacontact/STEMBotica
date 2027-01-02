"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { catalogue, recommended } from "@/data/catalogue";
import {
  previewDelivery,
  scenarios,
  type PurchaseScenario,
} from "@/lib/checkout-preview";
import { courseLine, kitLine } from "@/lib/preview-cart";
import { schoolLink } from "@/lib/support";
import {
  CartItems,
  CouponForm,
  EmptyCart,
  field,
  muted,
  panel,
  PriceChanges,
  primary,
  secondary,
  Totals,
  useQuote,
} from "./CommerceSummary";

export default function CartPreview() {
  const { cart, cartReady, scenario, setScenario, addPurchase } = useApp();
  const quote = useQuote(previewDelivery.standard);
  const physical = cart.some((item) => item.itemType === "kit");
  function loadSample() {
    const course = catalogue.find((item) => recommended(item).length > 0);
    if (!course) return;
    const digital = courseLine(course.slug);
    const kit = kitLine(recommended(course)[0], true);
    if (digital && kit) addPurchase([digital, kit]);
  }
  if (!cartReady) return <p role="status">Loading your cart…</p>;
  return (
    <div className="space-y-4">
      <div
        className={
          panel +
          " flex flex-wrap items-end justify-between gap-3 bg-brand-primary-light/45"
        }
      >
        <p className={muted}>
          Development preview. Prices, taxes and shipping are sample estimates.
        </p>
        <label className="grid max-w-full gap-1 text-sm font-semibold">
          Preview scenario
          <select
            className={field}
            value={scenario}
            onChange={(event) =>
              setScenario(event.target.value as PurchaseScenario)
            }
          >
            {scenarios.map(([id, label]) => (
              <option key={id} value={id}>
                {label}
              </option>
            ))}
          </select>
        </label>
      </div>
      {cart.length ? (
        <div className="grid min-w-0 items-start gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(21rem,.55fr)]">
          <div className="min-w-0 space-y-3">
            <p className={muted}>
              {physical
                ? "Digital access and kit delivery are handled separately."
                : "Your cart contains digital items only."}
            </p>
            <PriceChanges quote={quote} />
            <CartItems />
            <Link className={secondary} href={schoolLink}>
              School purchases and institutional renewals
            </Link>
          </div>
          <aside
            className={panel + " min-w-0 space-y-4"}
            aria-label="Order summary"
          >
            <h2 className="text-lg font-bold text-brand-primary">
              Order summary
            </h2>
            <CouponForm />
            <Totals quote={quote} estimate />
            {quote.blocked || !!quote.changed.length ? (
              <p role="status" className={muted}>
                Resolve cart changes before checkout.
              </p>
            ) : (
              <Link className={primary + " w-full"} href="/checkout/">
                Proceed to checkout <ArrowRight size={17} aria-hidden />
              </Link>
            )}
          </aside>
        </div>
      ) : (
        <div className="space-y-3">
          <EmptyCart />
          <button type="button" className={secondary} onClick={loadSample}>
            Load sample course and kit
          </button>
        </div>
      )}
    </div>
  );
}
