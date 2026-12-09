import type { CartItem } from "@/context/AppContext";

export interface PreviewOrder {
  id: string;
  total: number;
  items: CartItem[];
  assignments: Record<string, string[]>;
}

const key = "stembotica-preview-orders-v1";

export function readOrders(): PreviewOrder[] {
  const value = JSON.parse(localStorage.getItem(key) || "[]");
  return Array.isArray(value) ? value : [];
}

export function saveOrder(order: PreviewOrder) {
  const orders = readOrders().filter(previous => previous.id !== order.id);
  localStorage.setItem(key, JSON.stringify([...orders, order]));
}
