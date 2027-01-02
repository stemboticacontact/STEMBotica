"use client";

import { useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  paymentResultHref,
  sampleReference,
  saveSampleOrder,
} from "@/lib/order-session";
import {
  checkedOrder,
  paymentStates,
  type PaymentState,
} from "@/lib/purchase-results";
import { ArrowRight, LockKeyhole, ShieldCheck } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { useSandbox } from "@/lib/useSandbox";
import { accountLink } from "@/lib/account-links";
import { checkoutAccount } from "@/lib/checkout-account";
import {
  checkoutErrors,
  prepareHostedPayment,
  validPin,
  type CheckoutDetails,
} from "@/lib/checkout-rules";
import { previewDelivery, previewLearner } from "@/lib/checkout-preview";
import { schoolLink } from "@/lib/support";
import {
  CartItems,
  CouponForm,
  EmptyCart,
  field,
  money,
  muted,
  panel,
  PriceChanges,
  primary,
  secondary,
  Totals,
  useQuote,
} from "./CommerceSummary";

const empty: CheckoutDetails = {
  billingName: "",
  billingEmail: "",
  billingState: "",
  recipient: "",
  phone: "",
  address: "",
  city: "",
  state: "",
  pin: "",
};
const example: CheckoutDetails = {
  billingName: "Sample Payer",
  billingEmail: "sample.payer@example.invalid",
  billingState: "Uttar Pradesh",
  recipient: "Sample Recipient",
  phone: "9999900000",
  address: "12 Example Road, Demo Colony",
  city: "Sample City",
  state: "Uttar Pradesh",
  pin: "201206",
};

export default function CheckoutPreview() {
  const { role } = useSandbox();
  const { cart, cartReady, lines, appliedCoupon, removePurchased } = useApp();
  const router = useRouter();
  const [outcome, setOutcome] = useState<PaymentState | "">("");
  const [resultIssue, setResultIssue] = useState("");
  const personal = role === "student" && checkoutAccount();
  const physical = cart.some((item) => item.itemType === "kit");
  const [details, setDetails] = useState<CheckoutDetails>(empty);
  const [shipping, setShipping] = useState<"standard" | "express">("standard");
  const delivery =
    physical && validPin(details.pin) && details.pin !== "999999"
      ? previewDelivery[shipping]
      : undefined;
  const quote = useQuote(delivery);
  const [checked, setChecked] = useState(false);
  const [reviewed, setReviewed] = useState("");
  const handoffHeading = useRef<HTMLHeadingElement>(null);
  const errors = checked ? checkoutErrors(details, physical) : {};
  const reviewKey = JSON.stringify([
    details,
    quote.payable,
    appliedCoupon,
    shipping,
    lines.map(({ item }) => [item.id, item.quantity]),
  ]);
  if (!cartReady) return <p role="status">Loading your cart…</p>;
  if (!cart.length) return <EmptyCart />;

  const update = (key: keyof CheckoutDetails, value: string) =>
    setDetails({ ...details, [key]: value });
  function input(
    key: keyof CheckoutDetails,
    label: string,
    type = "text",
    autoComplete = "off",
  ) {
    return (
      <div className="grid gap-1">
        <label className="text-sm font-semibold" htmlFor={"checkout-" + key}>
          {label}
        </label>
        <input
          id={"checkout-" + key}
          name={key}
          type={type}
          autoComplete={autoComplete}
          maxLength={key === "pin" ? 6 : 160}
          inputMode={key === "pin" ? "numeric" : undefined}
          value={details[key]}
          required
          className={field + (errors[key] ? " border-red-700" : "")}
          aria-invalid={Boolean(errors[key])}
          aria-describedby={errors[key] ? key + "-error" : undefined}
          onChange={(event) =>
            update(
              key,
              key === "pin"
                ? event.target.value.replace(/\D/g, "")
                : event.target.value,
            )
          }
        />
        {errors[key] && (
          <p id={key + "-error"} className="text-sm text-red-800">
            {errors[key]}
          </p>
        )}
      </div>
    );
  }

  function review(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const issues = checkoutErrors(details, physical);
    setChecked(true);
    const first = Object.keys(issues)[0];
    if (first) {
      requestAnimationFrame(() =>
        document.getElementById("checkout-" + first)?.focus(),
      );
      return;
    }
    const intent = prepareHostedPayment(
      lines,
      quote,
      details,
      personal,
      appliedCoupon,
      physical ? shipping : undefined,
    );
    // A future authenticated server endpoint will exchange the validated intent for
    // a hosted-session URL. This preview neither sends nor stores the intent.
    if (intent) {
      setReviewed(reviewKey);
      requestAnimationFrame(() => handoffHeading.current?.focus());
    }
  }

  return (
    <div className="grid min-w-0 items-start gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(22rem,.74fr)]">
      <div className="min-w-0 space-y-4">
        {!personal ? (
          <section
            className={panel + " space-y-4"}
            aria-label="Personal account required"
          >
            <div className="inline-flex rounded-xl bg-brand-primary-light p-2 text-brand-primary">
              <LockKeyhole size={21} aria-hidden />
            </div>
            <h2 className="text-xl font-bold text-brand-primary">
              Continue with a personal account
            </h2>
            <p className={muted}>
              Use a personal account to check out. Your course and kit
              selections will be here when you return.
            </p>
            <div className="flex flex-wrap gap-2">
              <Link
                className={primary}
                href={accountLink("/login", "/checkout/")}
              >
                Sign in to continue <ArrowRight size={16} aria-hidden />
              </Link>
              <Link
                className={secondary}
                href={accountLink("/register", "/checkout/")}
              >
                Create a personal account
              </Link>
            </div>
            <p className={muted}>
              Buying for a school?{" "}
              <Link
                className="font-semibold text-brand-primary underline"
                href={schoolLink}
              >
                School purchase and renewal assistance
              </Link>
            </p>
          </section>
        ) : (
          <form
            id="preview-checkout-details"
            noValidate
            className="space-y-4"
            onSubmit={review}
          >
            <section
              className={panel + " space-y-2"}
              aria-label="Account and learner"
            >
              <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-primary">
                <ShieldCheck size={17} aria-hidden /> Sample personal account
              </p>
              <h2 className="text-lg font-bold text-brand-primary">
                {cart.some((item) => item.itemType === "course")
                  ? "Learner account"
                  : "Personal account"}
              </h2>
              <p className={muted}>
                {previewLearner?.name} · {previewLearner?.email}
              </p>
              {cart.some((item) => item.itemType === "course") && (
                <p className={muted}>
                  Course access is assigned to this learner for 12 months. The
                  payer and delivery recipient may be different people.
                </p>
              )}
              <button
                type="button"
                className={secondary}
                onClick={() => {
                  setDetails(example);
                  setChecked(false);
                }}
              >
                Fill sample details
              </button>
            </section>
            <section
              className={panel + " space-y-3"}
              aria-labelledby="billing-heading"
            >
              <h2
                id="billing-heading"
                className="text-lg font-bold text-brand-primary"
              >
                Billing and payer
              </h2>
              <div className="grid gap-3 sm:grid-cols-2">
                {input("billingName", "Billing name")}
                {input("billingEmail", "Billing email", "email")}
                {input("billingState", "Billing state")}
              </div>
            </section>
            {physical && (
              <section
                className={panel + " space-y-4"}
                aria-labelledby="delivery-heading"
              >
                <h2
                  id="delivery-heading"
                  className="text-lg font-bold text-brand-primary"
                >
                  Kit delivery
                </h2>
                <div className="grid gap-3 sm:grid-cols-2">
                  {input("recipient", "Recipient name")}
                  {input("phone", "Delivery contact number", "tel")}
                  <div className="sm:col-span-2">
                    {input("address", "Delivery address")}
                  </div>
                  {input("city", "Delivery city")}
                  {input("state", "Delivery state")}
                  {input("pin", "Delivery PIN code")}
                </div>
                {details.pin === "999999" && !errors.pin && (
                  <p role="status" className="text-sm text-red-800">
                    Delivery is unavailable for this sample PIN code.
                  </p>
                )}
                <fieldset className="space-y-2">
                  <legend className="mb-1 text-sm font-semibold">
                    Shipping options
                  </legend>
                  {Object.entries(previewDelivery).map(([method, option]) => (
                    <label
                      key={method}
                      className="flex min-h-11 cursor-pointer items-center gap-3 rounded-xl border border-brand-primary/25 px-3 text-sm has-checked:border-brand-primary has-checked:bg-brand-primary-light"
                    >
                      <input
                        type="radio"
                        name="shipping-method"
                        value={method}
                        checked={shipping === method}
                        className="accent-brand-primary"
                        onChange={() => setShipping(method as typeof shipping)}
                      />
                      <span>{option.label}</span>
                      <span className="ml-auto font-semibold">
                        {money(option.paise)}
                      </span>
                    </label>
                  ))}
                  <p className={muted}>
                    Delivery charges are sample estimates. Enter a serviceable
                    PIN to include shipping in the quote.
                  </p>
                </fieldset>
              </section>
            )}
          </form>
        )}

      </div>
      <aside
        className={panel + " min-w-0 space-y-4"}
        aria-label="Order summary"
      >
        <h2 className="text-lg font-bold text-brand-primary">Order summary</h2>
        <PriceChanges quote={quote} />
        <CartItems compact />
        <CouponForm />
        <Totals quote={quote} />
        {personal && reviewed !== reviewKey && (
          <button
            type="submit"
            form="preview-checkout-details"
            disabled={quote.blocked || !!quote.changed.length}
            className={primary + " w-full"}
          >
            Review payment handoff <ArrowRight size={16} aria-hidden />
          </button>
        )}
        {personal &&
          reviewed === reviewKey &&
          !quote.blocked &&
          !quote.changed.length && (
            <section
              className="space-y-2 rounded-xl border border-brand-primary/20 bg-brand-primary-light p-4"
              aria-labelledby="payment-handoff-title"
            >
              <h3
                ref={handoffHeading}
                id="payment-handoff-title"
                tabIndex={-1}
                className="scroll-mt-2 font-bold text-brand-primary"
              >
                Payment handoff preview ready
              </h3>
              <p className={muted}>
                Choose an outcome to preview the payment result.
              </p>
              <div
                className="mt-3 space-y-2"
                aria-label="Fictional payment controls"
              >
                <label className="grid gap-1 text-sm font-semibold">
                  Sample payment outcome
                  <select
                    className={field}
                    aria-label="Sample payment outcome"
                    value={outcome}
                    onChange={(event) =>
                      setOutcome(event.target.value as PaymentState | "")
                    }
                  >
                    <option value="">Choose an outcome</option>
                    {paymentStates.map((state) => (
                      <option key={state}>{state}</option>
                    ))}
                  </select>
                </label>
                <button
                  type="button"
                  className={primary + " w-full"}
                  disabled={!outcome}
                  onClick={() => {
                    if (!outcome || reviewed !== reviewKey || !personal) return;
                    const order = checkedOrder(
                      sampleReference(),
                      outcome,
                      new Date().toISOString().slice(0, 10),
                      lines,
                      quote,
                    );
                    if (!order || !saveSampleOrder(order)) {
                      setResultIssue(
                        "The sample payment result could not be saved in this browser.",
                      );
                      return;
                    }
                    if (outcome === "Successful")
                      removePurchased(order.lines.map((item) => item.id));
                    router.push(paymentResultHref(order.reference));
                  }}
                >
                  Open sample payment result
                </button>
                {resultIssue && (
                  <p role="alert" className="text-sm text-red-800">
                    {resultIssue}
                  </p>
                )}
              </div>
            </section>
          )}
        {(quote.blocked || !!quote.changed.length) && (
          <p className={muted}>
            Resolve unavailable items or accept updated prices before
            continuing.
          </p>
        )}
        <p className={muted}>Fictional checkout · Sample charges only</p>
      </aside>
    </div>
  );
}
