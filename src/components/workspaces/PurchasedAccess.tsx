"use client";
import { siteStyles } from "@/lib/siteStyles";
import Link from "next/link";
import { useEffect, useState } from "react";
import { catalogue, guides, type PublicCourse } from "@/data/catalogue";
import { Recommendations } from "@/components/kits/KitBundleCard";
import { useLearning } from "@/lib/useLearning";
import { previewEnrolments, readOrders, saveOrder, type PreviewOrder } from "@/lib/preview-orders";

export function PurchasedAccess({ school }: { school: boolean }) {
  const [orders, setOrders] = useState<PreviewOrder[]>([]);
  const [notice, setNotice] = useState("");
  useEffect(() => {
    try {
      setOrders(readOrders());
    } catch {
      setNotice("Preview order storage is unavailable.");
    }
  }, []);
  if (!school) {
    const enrolled = previewEnrolments(orders);
    const kits = orders.flatMap((o) => o.items.filter((i) => i.itemType === "kit"));
    if (!enrolled.size && !kits.length && !notice) return null;
    return (
      <section className={siteStyles.card + " mt-4 space-y-4 p-5"}>
        <h2 className={siteStyles.cardHeading}>Learning and orders · Browser preview</h2>
        {catalogue
          .filter((c) => enrolled.has(c.slug))
          .map((c) => (
            <Learning key={c.id} course={c} ordered={kits.some((k) => c.compatibleKitIds.includes(k.id))} />
          ))}
        {kits.map((k, i) => (
          <p key={i}>
            {guides.find((g) => g.id === k.id)?.name ?? k.title} × {k.quantity} · Preview order only. No
            shipment.
          </p>
        ))}
        <p role="status">{notice}</p>
      </section>
    );
  }
  const entries = orders.flatMap((order) =>
    order.items
      .filter((item) =>
        school
          ? item.seats
          : item.purchaseMode !== "kit-only" && (!item.seats || order.assignments[item.id]?.length),
      )
      .map((item) => ({ order, item })),
  );
  if (!entries.length && !notice) return null;
  return (
    <section className={`${siteStyles.card} ${siteStyles.cardPadding} mt-5 space-y-3`}>
      <h2 className={siteStyles.cardHeading}>
        {school ? "School seat allocations" : "Courses from preview orders"}
      </h2>
      <p className="text-sm">These preview records are saved in this browser.</p>
      {entries.map(({ order, item }) => {
        const capacity = (item.seats || 0) * item.quantity;
        const assigned = order.assignments[item.id] || [];
        return (
          <div key={order.id + item.id + item.purchaseMode} className="space-y-2 border-t pt-3">
            <Link className="font-semibold underline" href={`/courses/${item.slug}`}>
              {item.title}
            </Link>
            {school && (
              <>
                <p>
                  {assigned.length} of {capacity} seats assigned
                </p>
                <p>{assigned.join(", ")}</p>
                {assigned.length < capacity && (
                  <form
                    className="flex flex-wrap gap-2"
                    onSubmit={(event) => {
                      event.preventDefault();
                      const form = event.currentTarget;
                      const alias = String(new FormData(form).get("alias") || "").trim();
                      if (!alias) return;
                      try {
                        const current = readOrders().find((record) => record.id === order.id);
                        if (!current) return;
                        const occupants = current.assignments[item.id] || [];
                        if (
                          occupants.length >= capacity ||
                          occupants.some((name) => name.toLowerCase() === alias.toLowerCase())
                        ) {
                          setNotice("Choose an unused learner alias and an available seat.");
                          return;
                        }
                        saveOrder({
                          ...current,
                          assignments: { ...current.assignments, [item.id]: [...occupants, alias] },
                        });
                        setOrders(readOrders());
                        setNotice("Preview seat assigned.");
                        form.reset();
                      } catch {
                        setNotice("Unable to save this allocation.");
                      }
                    }}
                  >
                    <label>
                      Learner alias{" "}
                      <input name="alias" required maxLength={40} className="rounded border p-2" />
                    </label>
                    <button className="rounded bg-brand-primary px-3 text-white">Assign seat</button>
                  </form>
                )}
              </>
            )}
          </div>
        );
      })}
      <p role="status">{notice}</p>
    </section>
  );
}

function Learning({ course, ordered }: { course: PublicCourse; ordered: boolean }) {
  const { percent, modules } = useLearning(course.slug);
  return (
    <div className="space-y-2">
      <h3 className="font-semibold">
        {course.title} · {course.hardwareRequirement}
      </h3>
      <p>
        Progress · {percent}% · {modules} module checks completed
      </p>
      <Link
        className="inline-block py-2 font-semibold text-brand-green underline"
        href={`/courses/${course.slug}/?practice=1`}
      >
        Continue Learning
      </Link>
      {course.requiredComponents.length > 0 && (
        <details>
          <summary className="cursor-pointer">Required components for the physical project</summary>
          {course.requiredComponents.join(" · ")}
        </details>
      )}
      {!ordered && <Recommendations course={course} compact />}
    </div>
  );
}
