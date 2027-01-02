"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight, ReceiptText } from "lucide-react";
import { orderHref, paymentResultHref } from "@/lib/order-session";
import { orderKind, type SampleOrder } from "@/lib/purchase-results";
import {
  money,
  muted,
  panel,
  primary,
  secondary,
} from "../commerce/CommerceSummary";
import { OrderDetails, orderDate, PaymentBadge } from "./OrderDetails";

export function OrderHistory({
  orders,
  scenario,
  reference,
  state,
  refresh,
}: {
  orders: SampleOrder[];
  scenario: string;
  reference?: string;
  state: "loading" | "ready" | "error";
  refresh: () => void;
}) {
  if (state === "loading")
    return (
      <p className={panel} role="status">
        Loading orders…
      </p>
    );
  if (state === "error")
    return (
      <section className={panel + " space-y-3"}>
        <p role="alert">Sample orders could not be read.</p>
        <button className={secondary} onClick={refresh}>
          Try again
        </button>
      </section>
    );
  const order = orders.find((item) => item.reference === reference);
  if (reference)
    return (
      <div className="space-y-4">
        <Link className={secondary} href={orderHref(undefined, scenario)}>
          <ArrowLeft size={17} aria-hidden /> Back to My Orders
        </Link>
        {order ? (
          <>
            <OrderDetails key={order.reference} order={order} />
            {order.payment !== "Successful" && (
              <Link
                className={primary}
                href={paymentResultHref(order.reference)}
              >
                View payment status
              </Link>
            )}
          </>
        ) : (
          <p className={panel} role="status">
            This order is unavailable in the current preview.
          </p>
        )}
      </div>
    );
  if (!orders.length)
    return (
      <section className={panel + " space-y-3 py-10 text-center"}>
        <ReceiptText
          className="mx-auto text-brand-primary"
          aria-hidden
          size={28}
        />
        <h2 className="font-bold">No orders yet</h2>
        <p className={muted}>
          Your personal course and STEM kit purchases will appear here.
        </p>
        <Link className={primary} href="/courses/">
          Explore courses
        </Link>
      </section>
    );
  return (
    <ul aria-label="Order history" className="space-y-3">
      {orders.map((item) => (
        <li
          key={item.reference}
          className={
            panel +
            " grid items-center gap-3 sm:grid-cols-[1.25fr_1.2fr_.75fr_auto]"
          }
        >
          <div>
            <p className="font-bold text-brand-primary">{item.reference}</p>
            <p className={muted}>{orderDate(item.date)}</p>
          </div>
          <p className={muted}>
            {orderKind(item)} · {item.lines.length}{" "}
            {item.lines.length === 1 ? "item" : "items"}
            <br />
            {money(item.total)}
          </p>
          <div>
            <PaymentBadge state={item.payment} />
          </div>
          <Link
            className={secondary + " justify-self-start"}
            href={orderHref(item.reference, scenario)}
            aria-label={"View order " + item.reference}
          >
            View Order <ArrowRight size={15} aria-hidden />
          </Link>
        </li>
      ))}
    </ul>
  );
}
