"use client";

import { useState } from "react";
import { Download, ExternalLink, Mail, Package } from "lucide-react";
import { siteConfig } from "@/data/site";
import {
  orderShipment,
  shipmentStages,
  type SampleOrder,
} from "@/lib/purchase-results";
import { money, muted, panel, secondary } from "../commerce/CommerceSummary";

export const orderDate = (date: string) =>
  new Intl.DateTimeFormat("en-IN", {
    dateStyle: "medium",
    timeZone: "UTC",
  }).format(new Date(date));
const tones = {
  Successful: "bg-brand-primary-light text-brand-primary",
  Pending: "bg-amber-100 text-amber-950",
  Failed: "bg-red-100 text-red-950",
  Cancelled: "bg-slate-100 text-slate-800",
};

export function PaymentBadge({ state }: { state: SampleOrder["payment"] }) {
  return (
    <span
      className={
        "inline-flex rounded-full px-2.5 py-1 text-xs font-semibold " +
        tones[state]
      }
    >
      {state}
    </span>
  );
}

export function orderSupport(reference: string) {
  return (
    "mailto:" +
    siteConfig.contact.email +
    "?subject=" +
    encodeURIComponent("STEMBotica order assistance · " + reference)
  );
}

async function downloadSample(order: SampleOrder) {
  const { PDFDocument, StandardFonts, rgb } = await import("pdf-lib");
  const file = await PDFDocument.create();
  file.setTitle("STEMBotica sample receipt");
  const regular = await file.embedFont(StandardFonts.Helvetica);
  const bold = await file.embedFont(StandardFonts.HelveticaBold);
  const clean = (value: string) =>
    value.normalize("NFKD").replace(/[^\x20-\x7E]/g, " ");
  const inr = (value: number) => "INR " + (value / 100).toFixed(2);
  let page = file.addPage([595, 842]);
  let y = 785;
  function line(value: string, size = 12, weight = false) {
    if (y < 48) {
      page = file.addPage([595, 842]);
      y = 785;
    }
    page.drawText(clean(value), {
      x: 48,
      y,
      size,
      font: weight ? bold : regular,
      color: rgb(0.09, 0.24, 0.21),
      maxWidth: 500,
    });
    y -= size + 13;
  }
  line("STEMBotica", 24, true);
  line("SAMPLE RECEIPT - NO TAX OR PAYMENT RECORD", 14, true);
  line(order.reference);
  line(order.date);
  order.lines.forEach((item) => {
    line(item.title, 12, true);
    line(
      item.quantity +
        " x " +
        inr(item.unitPrice) +
        "  |  " +
        inr(item.quantity * item.unitPrice),
    );
  });
  line("Subtotal: " + inr(order.subtotal));
  line("Sample discounts: " + inr(order.discount));
  line("Sample shipping: " + inr(order.shipping));
  line("Sample taxes: " + inr(order.tax));
  line("Sample total: " + inr(order.total), 14, true);
  line("This document is for development review only.");
  const bytes = await file.save();
  const url = URL.createObjectURL(
    new Blob([new Uint8Array(bytes)], { type: "application/pdf" }),
  );
  const link = document.createElement("a");
  link.href = url;
  link.download = order.reference + "-sample-receipt.pdf";
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function OrderDetails({ order }: { order: SampleOrder }) {
  const shipment = orderShipment(order);
  const current = shipment ? shipmentStages.indexOf(shipment.stage) : -1;
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);
  return (
    <div className="min-w-0 space-y-4">
      <div className="grid min-w-0 items-start gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(16rem,.67fr)]">
        <section className={panel + " min-w-0 space-y-3"}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-lg font-bold text-brand-primary">
                {order.reference}
              </h2>
              <p className={muted}>{orderDate(order.date)}</p>
            </div>
            <PaymentBadge state={order.payment} />
          </div>
          <ul
            className="divide-y divide-brand-secondary border-y border-brand-secondary"
            aria-label="Purchased items"
          >
            {order.lines.map((item) => (
              <li
                className="flex flex-wrap justify-between gap-2 py-3 text-sm"
                key={item.id}
              >
                <div className="min-w-0">
                  <p className="break-words font-semibold">{item.title}</p>
                  <p className={muted}>
                    {item.kind === "kit"
                      ? "Physical STEM kit"
                      : item.kind === "renewal"
                        ? "12-month course renewal"
                        : "Digital course · 12 months"}{" "}
                    · Qty {item.quantity}
                  </p>
                </div>
                <p>{money(item.unitPrice * item.quantity)}</p>
              </li>
            ))}
          </ul>
          {order.payment === "Successful" &&
            order.lines.some((item) => item.kind === "course") && (
              <p className={muted}>
                Course access is available independently of kit delivery.
              </p>
            )}
          {order.renewal && (
            <p className={muted}>
              Access{" "}
              {order.payment === "Successful" ? "through" : "projected through"}{" "}
              {orderDate(order.renewal.projected)}.
            </p>
          )}
        </section>
        <section className={panel + " space-y-3"}>
          <h2 className="text-lg font-bold text-brand-primary">
            Payment summary
          </h2>
          <dl className="space-y-2 text-sm">
            {(
              [
                ["Subtotal", order.subtotal],
                ["Discount", -order.discount],
                ["Shipping", order.shipping],
                ["Sample taxes", order.tax],
              ] as const
            )
              .filter(([label, value]) => value || label === "Subtotal")
              .map(([label, value]) => (
                <div className="flex justify-between gap-2" key={label}>
                  <dt>{label}</dt>
                  <dd>{money(value)}</dd>
                </div>
              ))}
            <div className="flex justify-between gap-2 border-t border-brand-secondary pt-2 font-bold">
              <dt>Sample total</dt>
              <dd>{money(order.total)}</dd>
            </div>
          </dl>
          {order.payment === "Successful" && (
            <button
              disabled={busy}
              className={secondary}
              onClick={async () => {
                setBusy(true);
                setNotice("");
                try {
                  await downloadSample(order);
                  setNotice("Sample receipt ready.");
                } catch {
                  setNotice(
                    "The sample receipt could not be generated. Try again.",
                  );
                } finally {
                  setBusy(false);
                }
              }}
            >
              <Download size={16} aria-hidden /> Download sample receipt
            </button>
          )}
        </section>
      </div>
      {shipment && (
        <section
          className={panel + " space-y-4"}
          aria-labelledby="tracking-heading"
        >
          <h2
            id="tracking-heading"
            className="flex items-center gap-2 text-lg font-bold text-brand-primary"
          >
            <Package size={19} aria-hidden /> Shipment tracking
          </h2>
          <ol className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
            {shipmentStages.map((item, index) => (
              <li
                key={item}
                aria-current={current === index ? "step" : undefined}
                className={
                  "flex items-center gap-2 rounded-xl border p-2.5 text-sm " +
                  (current === index
                    ? "border-brand-primary bg-brand-primary-light font-bold"
                    : "border-brand-secondary")
                }
              >
                <span
                  className={
                    "grid size-7 shrink-0 place-items-center rounded-full " +
                    (index <= current
                      ? "bg-brand-primary text-white"
                      : "bg-slate-100")
                  }
                  aria-hidden
                >
                  {index < current ? "✓" : index + 1}
                </span>
                <span>
                  {item}
                  {current === index && (
                    <span className="sr-only"> · Current stage</span>
                  )}
                </span>
              </li>
            ))}
          </ol>
          <p className={muted}>
            {shipment.courier && shipment.tracking
              ? shipment.courier + " · " + shipment.tracking
              : "Courier and tracking details will appear when available."}
          </p>
          {shipment.link && (
            <a
              className={secondary}
              href={shipment.link}
              target="_blank"
              rel="noopener noreferrer"
            >
              Open courier website <ExternalLink size={15} aria-hidden />
            </a>
          )}
        </section>
      )}
      <section
        className={panel + " flex flex-wrap items-center justify-between gap-2"}
      >
        <div>
          <h2 className="font-bold text-brand-primary">Order assistance</h2>
          <p className={muted}>{siteConfig.contact.email}</p>
        </div>
        <a className={secondary} href={orderSupport(order.reference)}>
          <Mail size={16} aria-hidden /> Email order support
        </a>
      </section>
      {notice && (
        <p className={muted} role="status">
          {notice}
        </p>
      )}
    </div>
  );
}
