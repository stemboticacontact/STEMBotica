"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { CheckCircle2, Clock3, CircleX, OctagonAlert } from "lucide-react";
import { orderHref } from "@/lib/order-session";
import { orderKind } from "@/lib/purchase-results";
import { useSandbox } from "@/lib/useSandbox";
import { checkoutAccount } from "@/lib/checkout-account";
import { muted, panel, primary, secondary } from "../commerce/CommerceSummary";
import { OrderDetails, orderSupport } from "./OrderDetails";
import { useSampleOrders } from "./useSampleOrders";

export default function PaymentResultPreview() {
  const params = useSearchParams();
  const reference = params.get("reference");
  const { role } = useSandbox();
  const { state, orders, refresh } = useSampleOrders();
  const [checked, setChecked] = useState(false);
  if (!checkoutAccount() || role !== "student")
    return (
      <section className={panel + " space-y-3"}>
        <h1 className="text-2xl font-bold text-brand-primary">
          Payment result unavailable
        </h1>
        <p className={muted}>
          Open checkout with a sample personal account to review payment
          results.
        </p>
        <Link className={primary} href="/checkout/">
          Back to checkout
        </Link>
      </section>
    );
  if (state === "loading")
    return (
      <p className={panel} role="status">
        Loading payment result…
      </p>
    );
  if (state === "error")
    return (
      <section className={panel + " space-y-3"}>
        <h1 className="text-xl font-bold">Payment result unavailable</h1>
        <p role="alert">The sample payment record could not be read.</p>
        <button className={secondary} onClick={refresh}>
          Try again
        </button>
      </section>
    );
  const order = orders.find((item) => item.reference === reference);
  if (!order)
    return (
      <section className={panel + " space-y-3"}>
        <h1 className="text-2xl font-bold text-brand-primary">
          Payment result unavailable
        </h1>
        <p className={muted}>
          This reference is unavailable in the current sample account.
        </p>
        <Link className={secondary} href="/cart/">
          Return to Cart
        </Link>
      </section>
    );
  const course = order.lines.find((item) => item.kind !== "kit");
  const kit = order.lines.some((item) => item.kind === "kit");
  const success = order.payment === "Successful";
  const retry = order.renewal
    ? "/dashboard/student/?" +
      new URLSearchParams({
        preview: order.renewal.scenario,
        section: "Renew access",
        view: order.renewal.courseId,
      })
    : "/checkout/";
  const kind = orderKind(order);
  const text = {
    Successful: [
      order.renewal ? "Sample renewal confirmed" : "Sample order confirmed",
      order.renewal
        ? "The sample access period has been extended. Your progress and certificates are retained."
        : course && kit
          ? "Start learning while your kit moves through the sample delivery stages."
          : course
            ? "Your digital course is ready in the sample learning workspace."
            : "Your kit order has been confirmed in the preview. Track it from My Orders.",
    ],
    Pending: [
      "Sample payment pending",
      "A verified payment is needed before course access or kit fulfilment begins.",
    ],
    Failed: [
      "Sample payment failed",
      "Review your selections and try the payment preview again.",
    ],
    Cancelled: [
      "Sample payment cancelled",
      "Return to your cart or reopen checkout when you are ready.",
    ],
  }[order.payment];
  const Icon = {
    Successful: CheckCircle2,
    Pending: Clock3,
    Failed: CircleX,
    Cancelled: OctagonAlert,
  }[order.payment];
  const learnScenario = order.renewal?.scenario ?? "new personal";
  return (
    <>
      <section className={panel + " space-y-4 bg-brand-primary-light/45"}>
        <div className="inline-flex rounded-xl bg-brand-primary-light p-3 text-brand-primary">
          <Icon size={24} aria-hidden />
        </div>
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-brand-primary">
            Development preview · {kind}
          </p>
          <h1 className="text-2xl font-bold text-brand-primary sm:text-3xl">
            {text[0]}
          </h1>
          <p className={muted + " mt-1"}>{text[1]}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {success && course && (
            <Link
              className={primary}
              href={
                "/dashboard/student/?" +
                new URLSearchParams({
                  preview: learnScenario,
                  learn: course.id,
                })
              }
            >
              Start Learning
            </Link>
          )}
          <Link
            className={success && !course ? primary : secondary}
            href={orderHref(order.reference)}
          >
            View Order
          </Link>
          {order.payment === "Pending" && (
            <button
              className={primary}
              onClick={() => {
                refresh();
                setChecked(true);
              }}
            >
              Check Payment Status
            </button>
          )}
          {["Failed", "Cancelled"].includes(order.payment) && (
            <Link className={primary} href={retry}>
              Retry Payment
            </Link>
          )}
          {!success && (
            <Link className={secondary} href="/cart/">
              Return to Cart
            </Link>
          )}
          {order.payment === "Pending" && (
            <a className={secondary} href={orderSupport(order.reference)}>
              Payment assistance
            </a>
          )}
        </div>
        {checked && order.payment === "Pending" && (
          <p role="status" className={muted}>
            Checked the sample record. Payment is still pending.
          </p>
        )}
      </section>
      <OrderDetails order={order} />
    </>
  );
}
