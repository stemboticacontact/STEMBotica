import { useState } from "react";
import { ArrowLeft, ReceiptText } from "lucide-react";
import {
  caption,
  Dialog,
  downloadBytes,
  Empty,
  heading,
  panel,
  prettyDate,
  primary,
  secondary,
  Select,
} from "../ui";
import { PaymentBadge } from "@/components/ui/PaymentBadge";
import { Text } from "../studio/Fields";
import {
  advanceShipping,
  money,
  orderTotal,
  orderTypes,
  parseMoney,
  paymentStates,
  refundable,
  requestRefund,
  shipmentStates,
  type LogAction,
  type Order,
} from "./model";

export default function Orders({
  orders,
  payments,
  refunds,
  save,
  log,
}: {
  orders: Order[];
  payments: boolean;
  refunds: boolean;
  save: (order: Order) => void;
  log: LogAction;
}) {
  const [query, search] = useState("");
  const [kind, setKind] = useState("");
  const [payment, setPayment] = useState("");
  const [fulfilment, setFulfilment] = useState("");
  const [selected, select] = useState("");
  const [action, open] = useState<
    "Refund" | "Shipping" | "Reconciliation" | "Invoice"
  >();
  const [refundKind, setRefundKind] = useState<"Full" | "Partial">("Partial");
  const [amount, setAmount] = useState("");
  const [reason, setReason] = useState("");
  const [carrier, setCarrier] = useState("");
  const [tracking, setTracking] = useState("");
  const [feedback, setFeedback] = useState("");
  const [notification, notify] = useState("");
  const order = orders.find((item) => item.id === selected);
  const rows = orders.filter(
    (item) =>
      (!kind || kind === item.kind) &&
      (!payment || payment === item.payment.state) &&
      (!fulfilment ||
        fulfilment === (item.shipping?.state ?? "Digital only")) &&
      [item.id, item.customer, item.payment.reference].some((value) =>
        value.toLowerCase().includes(query.trim().toLowerCase()),
      ),
  );
  if (!order)
    return (
      <div className="space-y-4">
        <p className={caption}>
          Fictional transactions for workflow review. No payment or entitlement
          changes are made.
        </p>
        <section
          className={panel + " grid gap-3 sm:grid-cols-2 xl:grid-cols-4"}
        >
          <Text
            label={payments ? "Search payments" : "Search orders"}
            value={query}
            change={search}
          />
          <Select
            label="Order type"
            value={kind}
            onChange={setKind}
            all="All order types"
            options={orderTypes}
          />
          <Select
            label="Payment status"
            value={payment}
            onChange={setPayment}
            all="All payment states"
            options={paymentStates}
          />
          {!payments && (
            <Select
              label="Delivery status"
              value={fulfilment}
              onChange={setFulfilment}
              all="All delivery states"
              options={[...shipmentStates, "Digital only"]}
            />
          )}
        </section>
        <p className={caption} role="status">
          {rows.length} {payments ? "transactions" : "orders"}
        </p>
        {rows.length ? (
          <ul className="grid gap-3 xl:grid-cols-2">
            {rows.map((item) => (
              <li key={item.id}>
                <button
                  className={
                    panel +
                    " flex h-full w-full items-start gap-3 text-left hover:border-brand-primary/50"
                  }
                  onClick={() => {
                    select(item.id);
                    notify("");
                  }}
                >
                  <span className="rounded-xl bg-brand-primary-light p-2">
                    <ReceiptText size={18} aria-hidden />
                  </span>
                  <div className="min-w-0">
                    <p className={caption}>
                      {prettyDate(item.date)} · {item.kind}
                    </p>
                    <p className={heading}>
                      {payments ? item.payment.reference : item.id}
                    </p>
                    <p className={caption}>
                      {item.customer} · {money(orderTotal(item))}
                    </p>
                    <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1">
                      <PaymentBadge state={item.payment.state} />
                      <p className={caption}>
                      {payments
                        ? item.payment.reconciled
                          ? "Reconciled in preview"
                          : "Unreconciled"
                        : (item.shipping?.state ?? "Digital order")}
                      </p>
                    </div>
                  </div>
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <Empty>No records match these filters.</Empty>
        )}
      </div>
    );

  function show(kind: typeof action) {
    setCarrier(order?.shipping?.carrier ?? "");
    setTracking(order?.shipping?.tracking ?? "");
    setRefundKind("Partial");
    setAmount("");
    setReason("");
    setFeedback("");
    open(kind);
  }

  function confirm() {
    if (!order) return;
    const at = new Date().toISOString();
    let next: Order | undefined;
    if (action === "Refund" && refunds) {
      const available = refundable(order);
      next = requestRefund(order, {
        id: "REF-DEMO-" + crypto.randomUUID().slice(0, 8),
        kind: refundKind,
        amount: refundKind === "Full" ? available : parseMoney(amount),
        date: at,
        reason: reason.trim(),
      });
      if (!next) {
        setFeedback(
          "Enter a reason and an amount below the remaining balance for a partial request.",
        );
        return;
      }
      log("Refund requested", order.id, reason);
    } else if (action === "Shipping") {
      next = advanceShipping(order, carrier, tracking, at);
      if (!next) {
        setFeedback(
          "Enter a sample carrier and tracking number for an eligible shipment.",
        );
        return;
      }
      log(
        next.shipping?.state === "Delivered"
          ? "Delivery recorded"
          : "Dispatch recorded",
        order.id,
      );
    } else if (
      action === "Reconciliation" &&
      ["Successful", "Refunded"].includes(order.payment.state)
    ) {
      next = {
        ...order,
        payment: { ...order.payment, reconciled: true },
        history: [
          ...order.history,
          { at, label: "Sample payment reference reconciled" },
        ],
      };
      log("Payment reconciled", order.payment.reference);
    }
    if (next) {
      save(next);
      notify(
        action === "Refund"
          ? "Sample refund request recorded."
          : "Preview record updated.",
      );
    }
    open(undefined);
  }

  return (
    <div className="space-y-4">
      <button className={secondary} onClick={() => select("")}>
        <ArrowLeft size={16} aria-hidden /> Back to{" "}
        {payments ? "payments" : "orders"}
      </button>
      <section className={panel + " space-y-3"}>
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <p className={caption}>
              {prettyDate(order.date)} · {order.kind} · Fictional order
            </p>
            <h2 className={heading}>{order.id}</h2>
            <p className={caption + " break-all"}>
              {order.customer} · {order.email}
            </p>
          </div>
          <button className={secondary} onClick={() => show("Invoice")}>
            Preview invoice
          </button>
        </div>
        <ul className="divide-y divide-brand-primary/10 border-y border-brand-primary/10">
          {order.lines.map((item) => (
            <li
              key={item.name}
              className="flex flex-wrap justify-between gap-2 py-2 text-sm"
            >
              <span>
                {item.name} × {item.units}
              </span>
              <span>{money(item.price * item.units)}</span>
            </li>
          ))}
        </ul>
        {!!order.discount && (
          <p className={caption}>Discount {money(order.discount)}</p>
        )}
        <p className="text-sm font-bold">
          Order total {money(orderTotal(order))}
        </p>
      </section>
      {notification && (
        <p role="status" className={caption}>
          {notification}
        </p>
      )}
      <div className="grid gap-3 xl:grid-cols-2">
        <section className={panel + " space-y-2"} aria-label="Payment details">
          <h2 className={heading}>Payment</h2>
          <p className={caption}>
            {order.payment.state} · {order.payment.reference}
          </p>
          <p className={caption}>
            Captured {money(order.payment.captured)} · Refunded{" "}
            {money(order.payment.refunded)}
          </p>
          <p className={caption}>
            Available for a new request {money(refundable(order))}
          </p>
          <p className={caption}>
            {order.payment.reconciled
              ? "Reconciled in preview"
              : "Unreconciled"}
          </p>
          <div className="flex flex-wrap gap-2">
            {refunds && (
              <button
                className={secondary}
                disabled={!refundable(order)}
                onClick={() => show("Refund")}
              >
                Request refund
              </button>
            )}
            {!refunds && (
              <p className={caption}>
                Refund permission is required to create requests.
              </p>
            )}
            <button
              className={secondary}
              disabled={
                order.payment.reconciled ||
                !["Successful", "Refunded"].includes(order.payment.state)
              }
              onClick={() => show("Reconciliation")}
            >
              Review reconciliation
            </button>
          </div>
          {order.refunds.length > 0 && (
            <ul className="space-y-2 rounded-lg bg-brand-primary-light/60 p-3">
              {order.refunds.map((item) => (
                <li key={item.id} className={caption + " break-words"}>
                  {item.kind} request · {money(item.amount)} · {item.id} ·{" "}
                  {item.reason}
                </li>
              ))}
            </ul>
          )}
        </section>
        <section
          className={panel + " space-y-2"}
          aria-label="Fulfilment details"
        >
          <h2 className={heading}>Fulfilment</h2>
          <p className={caption}>
            Course activation · {order.courseAccess ?? "No digital item"}
          </p>
          <p className={caption}>
            Kit delivery · {order.shipping?.state ?? "No physical item"}
          </p>
          {order.shipping && (
            <>
              <p className={caption}>{order.shipping.address}</p>
              <p className={caption}>
                {[order.shipping.carrier, order.shipping.tracking]
                  .filter(Boolean)
                  .join(" · ") || "No tracking reference"}
              </p>
              <button
                className={secondary}
                disabled={
                  order.payment.state !== "Successful" ||
                  order.shipping.state === "Delivered"
                }
                onClick={() => show("Shipping")}
              >
                {order.shipping.state === "Awaiting dispatch"
                  ? "Record sample dispatch"
                  : "Record sample delivery"}
              </button>
            </>
          )}
        </section>
      </div>
      <section className={panel + " space-y-2"}>
        <h2 className={heading}>Order and transaction history</h2>
        <ul className="space-y-2">
          {[...order.history].reverse().map((item, index) => (
            <li key={index} className={caption}>
              {prettyDate(item.at)} · {item.label}
            </li>
          ))}
        </ul>
      </section>
      {action && (
        <Dialog
          title={
            action === "Invoice"
              ? "Sample invoice"
              : action === "Refund"
                ? "Prepare refund request"
                : action === "Shipping"
                  ? "Update sample delivery"
                  : "Payment reconciliation preview"
          }
          close={() => open(undefined)}
        >
          <div className="space-y-3">
            <p className={caption}>
              {order.id} · {order.payment.reference}
            </p>
            {action === "Refund" && (
              <>
                <Select
                  label="Refund type"
                  value={refundKind}
                  options={["Partial", "Full"]}
                  onChange={(kind) => setRefundKind(kind as "Full" | "Partial")}
                />
                {refundKind === "Partial" ? (
                  <Text
                    label="Amount (INR)"
                    value={amount}
                    change={setAmount}
                    max={10}
                  />
                ) : (
                  <p className={caption}>
                    Remaining refundable balance {money(refundable(order))}
                  </p>
                )}
                <Text
                  label="Reason"
                  value={reason}
                  change={setReason}
                  lines={3}
                  max={240}
                />
              </>
            )}
            {action === "Shipping" && (
              <>
                <Text
                  label="Sample carrier"
                  value={carrier}
                  change={setCarrier}
                  max={80}
                />
                <Text
                  label="Tracking number"
                  value={tracking}
                  change={setTracking}
                  max={80}
                />
              </>
            )}
            {action === "Reconciliation" && (
              <p className={caption}>
                Confirm that the fictional reference and captured amount{" "}
                {money(order.payment.captured)} agree with the demonstration
                record.
              </p>
            )}
            {feedback && (
              <p role="alert" className="text-sm text-red-800">
                {feedback}
              </p>
            )}
            {action === "Invoice" ? (
              <>
                <ul className={caption}>
                  {order.lines.map((line) => (
                    <li key={line.name}>
                      {line.name} × {line.units} ·{" "}
                      {money(line.price * line.units)}
                    </li>
                  ))}
                </ul>
                <p className="font-semibold">
                  {money(orderTotal(order))} · Sample invoice only
                </p>
                <button
                  className={secondary}
                  onClick={() =>
                    downloadBytes(
                      [
                        "STEMBotica · SAMPLE INVOICE",
                        order.id,
                        order.customer,
                        ...order.lines.map(
                          (line) =>
                            line.name +
                            " × " +
                            line.units +
                            " " +
                            money(line.price * line.units),
                        ),
                        "Discount " + money(order.discount),
                        "Total " + money(orderTotal(order)),
                        "Preview only · no tax or payment record",
                      ].join("\n"),
                      order.id + "-invoice-sample.txt",
                      "text/plain;charset=utf-8",
                    )
                  }
                >
                  Download sample invoice
                </button>
              </>
            ) : (
              <button
                className={primary}
                disabled={
                  action === "Refund" &&
                  (!reason.trim() ||
                    (refundKind === "Partial" && !amount.trim()))
                }
                onClick={confirm}
              >
                Confirm preview{" "}
                {action === "Refund"
                  ? "request"
                  : action === "Shipping"
                    ? "delivery update"
                    : "reconciliation"}
              </button>
            )}
          </div>
        </Dialog>
      )}
    </div>
  );
}
