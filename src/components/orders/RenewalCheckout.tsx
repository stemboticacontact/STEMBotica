"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import type { Course } from "../student/learning";
import { renewalExpiry } from "../student/renewal";
import { identities } from "@/data/courseIdentity";
import { samplePrices } from "@/data/previewPrices";
import { previewTax } from "@/lib/checkout-preview";
import { setDemoRole } from "@/lib/demo-session";
import { selectSampleCheckoutAccount } from "@/lib/checkout-account";
import {
  paymentResultHref,
  sampleReference,
  saveSampleOrder,
} from "@/lib/order-session";
import {
  paymentStates,
  renewalOrder,
  type PaymentState,
} from "@/lib/purchase-results";
import {
  field,
  money,
  muted,
  panel,
  primary,
  secondary,
} from "../commerce/CommerceSummary";
import { orderDate } from "./OrderDetails";

export function RenewalCheckout({
  course,
  today,
  scenario,
  back,
}: {
  course?: Course;
  today: string;
  scenario: string;
  back: string;
}) {
  const router = useRouter();
  const [state, setState] = useState<PaymentState | "">("");
  const [error, setError] = useState("");
  if (!course)
    return (
      <section className={panel + " space-y-3"}>
        <p role="status">Select a personal enrolment to review a renewal.</p>
        <Link className={secondary} href={back}>
          Back to My Courses
        </Link>
      </section>
    );
  const info = identities[course.id];
  const price = (samplePrices[course.id] ?? 0) * 100;
  const projected = renewalExpiry(course.expires, today);
  const tax = Math.round((price * previewTax) / 100);
  return (
    <div className="grid items-start gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(18rem,.7fr)]">
      <section className={panel + " space-y-4"}>
        <Link className={secondary} href={back}>
          Back to My Courses
        </Link>
        <div>
          <h2 className="text-lg font-bold text-brand-primary">{info.title}</h2>
          <p className={muted}>
            Manual 12-month renewal. Course progress and previously earned
            certificates carry forward.
          </p>
        </div>
        <dl className="grid gap-3 text-sm sm:grid-cols-2">
          <div>
            <dt>Current expiry</dt>
            <dd className="font-bold">{orderDate(course.expires)}</dd>
          </div>
          <div>
            <dt>Projected expiry</dt>
            <dd className="font-bold">{orderDate(projected)}</dd>
          </div>
        </dl>
        <p className={muted}>
          {course.expires >= today
            ? "Renewing early adds 12 months to the current expiry."
            : "For an expired course, a successful renewal starts a new 12-month access period."}{" "}
          Your existing equipment can still be used.
        </p>
      </section>
      <section className={panel + " space-y-3"}>
        <h2 className="text-lg font-bold text-brand-primary">
          Renewal summary
        </h2>
        <dl className="space-y-2 text-sm">
          <div className="flex justify-between">
            <dt>Course renewal</dt>
            <dd>{money(price)}</dd>
          </div>
          <div className="flex justify-between">
            <dt>Sample taxes</dt>
            <dd>{money(tax)}</dd>
          </div>
          <div className="flex justify-between border-t border-brand-secondary pt-2 font-bold">
            <dt>Sample payable</dt>
            <dd>{money(price + tax)}</dd>
          </div>
        </dl>
        <label className="grid gap-1 text-sm font-semibold">
          Sample payment outcome
          <select
            className={field}
            aria-label="Sample payment outcome"
            value={state}
            onChange={(event) =>
              setState(event.target.value as PaymentState | "")
            }
          >
            <option value="">Choose an outcome</option>
            {paymentStates.map((value) => (
              <option key={value}>{value}</option>
            ))}
          </select>
        </label>
        <button
          disabled={!state || !price}
          className={primary + " w-full"}
          onClick={() => {
            if (!state || !course || !price) return;
            const order = renewalOrder(sampleReference(), state, today, {
              scenario,
              courseId: course.id,
              title: info.title,
              expires: course.expires,
              projected,
              price,
              taxPercent: previewTax,
            });
            if (!selectSampleCheckoutAccount() || !saveSampleOrder(order)) {
              setError("The browser could not keep the renewal preview.");
              return;
            }
            setDemoRole("student");
            router.push(paymentResultHref(order.reference));
          }}
        >
          Preview renewal result
        </button>
        {error && (
          <p role="alert" className="text-sm text-red-800">
            {error}
          </p>
        )}
        <p className={muted}>
          Fictional payment only. Renewals are made manually.
        </p>
      </section>
    </div>
  );
}
