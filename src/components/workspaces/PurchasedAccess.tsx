"use client";
import { siteStyles } from "@/lib/siteStyles";
import Link from "next/link";
import { useEffect, useState } from "react";
import { readOrders, saveOrder, type PreviewOrder } from "@/lib/preview-orders";

export function PurchasedAccess({ school }: { school: boolean }) {
  const [orders,setOrders] = useState<PreviewOrder[]>([]);
  const [notice,setNotice] = useState("");
  useEffect(() => { try { setOrders(readOrders()); } catch { setNotice("Preview order storage is unavailable."); } }, []);
  const entries = orders.flatMap(order => order.items.filter(item => school ? item.seats : item.purchaseMode !== "kit-only" && (!item.seats || order.assignments[item.id]?.length)).map(item => ({order,item})));
  if (!entries.length && !notice) return null;
  return <section className={`${siteStyles.card} ${siteStyles.cardPadding} mt-5 space-y-3`}><h2 className={siteStyles.cardHeading}>{school ? "School seat allocations" : "Courses from preview orders"}</h2>
    <p className="text-sm">These preview records are saved in this browser.</p>
    {entries.map(({order,item}) => {
      const capacity = (item.seats || 0) * item.quantity;
      const assigned = order.assignments[item.id] || [];
      return <div key={order.id+item.id+item.purchaseMode} className="space-y-2 border-t pt-3"><Link className="font-semibold underline" href={`/courses/${item.slug}`}>{item.title}</Link>
      {school && <><p>{assigned.length} of {capacity} seats assigned</p><p>{assigned.join(", ")}</p>
      {assigned.length < capacity && <form className="flex flex-wrap gap-2" onSubmit={event => {
        event.preventDefault();
        const form = event.currentTarget;
        const alias = String(new FormData(form).get("alias") || "").trim();
        if (!alias) return;
        try {
          const current = readOrders().find(record => record.id === order.id);
          if (!current) return;
          const occupants = current.assignments[item.id] || [];
          if (occupants.length >= capacity || occupants.some(name => name.toLowerCase() === alias.toLowerCase())) {setNotice("Choose an unused learner alias and an available seat.");return;}
          saveOrder({...current, assignments:{...current.assignments,[item.id]:[...occupants,alias]}});
          setOrders(readOrders());setNotice("Preview seat assigned.");form.reset();
        } catch {setNotice("Unable to save this allocation.");}
      }}><label>Learner alias <input name="alias" required maxLength={40} className="rounded border p-2"/></label><button className="rounded bg-brand-primary px-3 text-white">Assign seat</button></form>}</>}
      </div>;
    })}<p role="status">{notice}</p></section>;
}
