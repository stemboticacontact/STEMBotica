import { restoreCart } from "./preview-cart";
import { enrolledSlugs } from "./products";
import type { CartItem } from "@/context/AppContext";

export interface PreviewOrder {
  id: string;
  total: number;
  payment?: "simulation";
  fulfilment?: "simulated" | "none";
  items: CartItem[];
  assignments: Record<string, string[]>;
}

const key = "stembotica-preview-orders-v1";

export function readOrders(): PreviewOrder[] {
  const value = JSON.parse(localStorage.getItem(key) || "[]");
  return Array.isArray(value)
    ? value.map((order) => ({
        ...order,
        items: order.items.flatMap((line: CartItem) =>
          (line.purchaseMode as string) === "course-kit" ? restoreCart([line]) : [line],
        ),
      }))
    : [];
}

export function saveOrder(order: PreviewOrder) {
  const orders = readOrders().filter((previous) => previous.id !== order.id);
  localStorage.setItem(key, JSON.stringify([...orders, order]));
}

export function previewEnrolments(orders: PreviewOrder[]) {
  const slugs = enrolledSlugs(orders.flatMap((o) => o.items));
  for (const o of orders)
    for (const line of o.items) if (line.seats && o.assignments[line.id]?.length) slugs.add(line.slug);
  return slugs;
}
