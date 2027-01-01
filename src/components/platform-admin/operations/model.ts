import type { AdminRole } from "../model";

export const capabilities = [
  "Publishing",
  "Pricing",
  "Refunds",
  "Account management",
  "Reporting",
] as const;
export type Capability = (typeof capabilities)[number];
export type Operator = {
  label: string;
  status: "Active" | "Invited" | "Suspended";
  grants: Capability[];
  additionalVerification: boolean;
};
export const defaultOperator: Operator = {
  label: "Sample Platform Operator",
  status: "Active",
  grants: ["Publishing", "Account management", "Reporting"],
  additionalVerification: true,
};

export function permitted(
  role: AdminRole,
  operator: Operator,
  capability: Capability,
) {
  return (
    role === "super-admin" ||
    (operator.status === "Active" && operator.grants.includes(capability))
  );
}

const grantKey = "stembotica.preview.operator";
export function readOperator(empty: boolean): Operator {
  const fallback = {
    ...defaultOperator,
    label: empty ? "" : defaultOperator.label,
  };
  try {
    const stored = JSON.parse(
      sessionStorage.getItem(grantKey + (empty ? ".empty" : "")) ?? "null",
    ) as Operator | null;
    if (
      !stored ||
      !["Active", "Invited", "Suspended"].includes(stored.status) ||
      !Array.isArray(stored.grants) ||
      typeof stored.label !== "string" ||
      typeof stored.additionalVerification !== "boolean"
    )
      return fallback;
    return {
      ...stored,
      grants: capabilities.filter((item) => stored.grants.includes(item)),
    };
  } catch {
    return fallback;
  }
}

export function writeOperator(operator: Operator, empty: boolean) {
  try {
    // Only the simulated role, status and flags transfer between previews. The staff label remains in memory.
    sessionStorage.setItem(
      grantKey + (empty ? ".empty" : ""),
      JSON.stringify({ ...operator, label: defaultOperator.label }),
    );
  } catch {
    /* Local storage can be disabled. */
  }
}

export type AuditAction = {
  id: string;
  actor: string;
  action: string;
  record: string;
  timestamp: string;
  reason?: string;
};
export type LogAction = (
  action: string,
  record: string,
  reason?: string,
) => void;
export const productTypes = [
  "Standalone kit",
  "Course-compatible kit",
  "Course-and-kit bundle",
] as const;
export type Product = {
  sku: string;
  name: string;
  kind: (typeof productTypes)[number];
  images: string[];
  description: string;
  components: { name: string; quantity: number }[];
  price: number;
  stock: number;
  threshold: number;
  state: "Active" | "Draft" | "Archived";
  courses: string[];
  kitSkus: string[];
  updated: string;
  history: { at: string; delta: number; total: number; reason: string }[];
};
export const orderTypes = ["Course", "Kit", "Bundle", "Institutional"] as const;
export const paymentStates = [
  "Pending",
  "Successful",
  "Failed",
  "Refunded",
] as const;
export const shipmentStates = [
  "Awaiting dispatch",
  "Dispatched",
  "Delivered",
] as const;
export type Refund = {
  id: string;
  kind: "Full" | "Partial";
  amount: number;
  date: string;
  reason: string;
};
export type Timeline = { at: string; label: string };
export type Order = {
  id: string;
  date: string;
  kind: (typeof orderTypes)[number];
  customer: string;
  email: string;
  lines: { name: string; units: number; price: number }[];
  discount: number;
  payment: {
    state: (typeof paymentStates)[number];
    reference: string;
    captured: number;
    refunded: number;
    reconciled: boolean;
  };
  courseAccess?: "Awaiting payment" | "Active" | "Under review";
  shipping?: {
    address: string;
    carrier: string;
    tracking: string;
    state: (typeof shipmentStates)[number];
  };
  refunds: Refund[];
  history: Timeline[];
};
export type Offer = {
  id: string;
  type: "Promotion" | "Bundle discount" | "School arrangement";
  code: string;
  target: string;
  percent: number;
  perStudent: number;
  minimumSeats: number;
  packageAmount: number;
  audience: "All customers" | "Personal customers" | "Schools";
  from: string;
  to: string;
  active: boolean;
};
export type Settings = {
  brand: string;
  email: string;
  address: string;
  supportHours: string;
  certificatePrefix: string;
  certificateTitle: string;
  certificateEnabled: boolean;
  courseSales: boolean;
  kitSales: boolean;
  checkout: "Disabled" | "Review only";
  paymentReview: boolean;
  shippingReview: boolean;
};

export function money(value: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
  }).format(value / 100);
}

export function parseMoney(value: string) {
  const parts = /^(\d{1,7})(?:\.(\d{1,2}))?$/.exec(value.trim());
  return parts
    ? Number(parts[1]) * 100 + Number((parts[2] ?? "").padEnd(2, "0"))
    : NaN;
}

export function nonnegative(value: number) {
  return Number.isInteger(value) && value >= 0 && value <= 999999;
}

export function orderTotal(order: Order) {
  return (
    order.lines.reduce((total, item) => total + item.units * item.price, 0) -
    order.discount
  );
}

export function refundable(order: Order) {
  if (order.payment.state !== "Successful") return 0;
  return Math.max(
    0,
    order.payment.captured -
      order.payment.refunded -
      order.refunds.reduce((sum, item) => sum + item.amount, 0),
  );
}

export function requestRefund(order: Order, refund: Refund) {
  const available = refundable(order);
  if (
    !Number.isSafeInteger(refund.amount) ||
    refund.amount < 1 ||
    refund.amount > available ||
    (refund.kind === "Full"
      ? refund.amount !== available
      : refund.amount >= available) ||
    !refund.reason.trim()
  )
    return undefined;
  return {
    ...order,
    refunds: [...order.refunds, refund],
    history: [
      ...order.history,
      {
        at: refund.date,
        label: refund.kind + " refund request · Preview only",
      },
    ],
  };
}

export function adjustStock(
  product: Product,
  delta: number,
  reason: string,
  at: string,
) {
  const total = product.stock + delta;
  if (
    product.state === "Archived" ||
    !nonnegative(total) ||
    !Number.isInteger(delta) ||
    !delta ||
    !reason.trim()
  )
    return;
  return {
    ...product,
    stock: total,
    updated: at.slice(0, 10),
    history: [...product.history, { at, delta, total, reason: reason.trim() }],
  };
}

export function availability(product: Product) {
  if (product.state !== "Active") return product.state;
  return product.stock === 0
    ? "Out of stock"
    : product.stock <= product.threshold
      ? "Low stock"
      : "In stock";
}

export function productQuantity(product: Product, products: Product[]) {
  if (product.kind !== "Course-and-kit bundle") return product.stock;
  return Math.min(
    product.stock,
    ...product.kitSkus.map(
      (sku) =>
        products.find(
          (item) =>
            item.sku === sku &&
            item.state === "Active" &&
            item.kind !== "Course-and-kit bundle",
        )?.stock ?? 0,
    ),
  );
}

export function advanceShipping(
  order: Order,
  carrier: string,
  tracking: string,
  at: string,
): Order | undefined {
  const shipping = order.shipping;
  if (
    !shipping ||
    order.payment.state !== "Successful" ||
    shipping.state === "Delivered" ||
    !carrier.trim() ||
    !tracking.trim()
  )
    return;
  const state =
    shipping.state === "Awaiting dispatch" ? "Dispatched" : "Delivered";
  return {
    ...order,
    shipping: {
      ...shipping,
      state,
      carrier: carrier.trim(),
      tracking: tracking.trim(),
    },
    history: [
      ...order.history,
      { at, label: "Sample kit " + state.toLowerCase() },
    ],
  };
}

export function offerError(item: Offer, all: Offer[]) {
  if (!item.from || !item.to || item.to < item.from)
    return "Choose a valid start and end date.";
  if (!Number.isFinite(item.percent) || item.percent < 0 || item.percent > 100)
    return "Discount must be between 0 and 100%.";
  if (
    item.type === "Promotion" &&
    (!/^[A-Z0-9-]{3,24}$/.test(item.code) ||
      item.percent === 0 ||
      all.some(
        (offer) =>
          offer.id !== item.id &&
          offer.type === "Promotion" &&
          offer.code === item.code,
      ))
  )
    return "Use a unique promotion code and a discount greater than zero.";
  if (item.type === "Bundle discount" && (!item.target || item.percent === 0))
    return "Choose a bundle and set its discount.";
  if (
    item.type === "School arrangement" &&
    (!item.target ||
      !nonnegative(item.minimumSeats) ||
      !Number.isSafeInteger(item.perStudent) ||
      !Number.isSafeInteger(item.packageAmount) ||
      item.perStudent < 0 ||
      item.packageAmount < 0 ||
      (!item.percent && !item.perStudent && !item.packageAmount))
  )
    return "Choose a school and enter a discount, a per-student price or a package amount.";
  return "";
}

export function offerState(item: Offer, today: string) {
  return !item.active
    ? "Disabled"
    : today < item.from
      ? "Scheduled"
      : today > item.to
        ? "Expired"
        : "Active";
}

export function quoteOffer(
  item: Offer,
  input: {
    today: string;
    buyer: "Personal customers" | "Schools";
    target: string;
    subtotal: number;
    seats: number;
  },
) {
  if (
    offerState(item, input.today) !== "Active" ||
    (item.audience !== "All customers" && item.audience !== input.buyer) ||
    (item.target && item.target !== input.target) ||
    (item.type === "School arrangement" && input.seats < item.minimumSeats) ||
    !Number.isSafeInteger(input.subtotal) ||
    input.subtotal < 1 ||
    !Number.isInteger(input.seats) ||
    input.seats < 1
  )
    return;
  const basis =
    item.type === "School arrangement"
      ? item.packageAmount ||
        (item.perStudent ? item.perStudent * input.seats : input.subtotal)
      : input.subtotal;
  return { basis, total: basis - Math.round((basis * item.percent) / 100) };
}
