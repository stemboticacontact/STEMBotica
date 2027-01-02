import type { CheckoutQuote, QuoteLine } from "./checkout-rules";

export const paymentStates = [
  "Successful",
  "Pending",
  "Failed",
  "Cancelled",
] as const;
export type PaymentState = (typeof paymentStates)[number];
export const shipmentStages = [
  "Order Confirmed",
  "Processing",
  "Shipped",
  "Out for Delivery",
  "Delivered",
] as const;

export type OrderLine = {
  id: string;
  title: string;
  kind: "course" | "kit" | "renewal";
  quantity: number;
  unitPrice: number;
};
export type Shipment = {
  stage: (typeof shipmentStages)[number];
  courier?: string;
  tracking?: string;
  link?: string;
};
export type Renewal = {
  scenario: string;
  courseId: string;
  previous: string;
  projected: string;
};
export type SampleOrder = {
  reference: string;
  date: string;
  payment: PaymentState;
  lines: OrderLine[];
  subtotal: number;
  discount: number;
  shipping: number;
  tax: number;
  total: number;
  shipment?: Shipment;
  renewal?: Renewal;
};

export function orderKind(order: SampleOrder) {
  if (order.renewal) return "Course renewal";
  const course = order.lines.some((line) => line.kind === "course");
  const kit = order.lines.some((line) => line.kind === "kit");
  return course && kit
    ? "Course and kit"
    : course
      ? "Digital course"
      : "STEM kit";
}

export function orderShipment(order: SampleOrder) {
  return order.payment === "Successful" &&
    order.lines.some((line) => line.kind === "kit")
    ? order.shipment
    : undefined;
}

export function checkedOrder(
  reference: string,
  state: PaymentState,
  date: string,
  lines: QuoteLine[],
  quote: CheckoutQuote,
): SampleOrder | undefined {
  if (
    !lines.length ||
    quote.blocked ||
    quote.changed.length ||
    quote.shipping == null
  )
    return;
  return {
    reference,
    date,
    payment: state,
    lines: lines.map(({ item, unitPrice }) => ({
      id: item.id,
      title: item.title,
      kind: item.itemType,
      quantity: item.quantity,
      unitPrice,
    })),
    subtotal: quote.subtotal,
    discount: quote.bundle + quote.coupon.amount,
    shipping: quote.shipping,
    tax: quote.tax,
    total: quote.payable,
    shipment:
      state === "Successful" &&
      lines.some(({ item }) => item.itemType === "kit")
        ? { stage: "Order Confirmed" }
        : undefined,
  };
}

export function renewalOrder(
  reference: string,
  state: PaymentState,
  date: string,
  input: {
    scenario: string;
    courseId: string;
    title: string;
    expires: string;
    projected: string;
    price: number;
    taxPercent: number;
  },
): SampleOrder {
  const tax = Math.round((input.price * input.taxPercent) / 100);
  return {
    reference,
    date,
    payment: state,
    subtotal: input.price,
    tax,
    total: input.price + tax,
    discount: 0,
    shipping: 0,
    lines: [
      {
        id: input.courseId,
        title: input.title,
        kind: "renewal",
        quantity: 1,
        unitPrice: input.price,
      },
    ],
    renewal: {
      scenario: input.scenario,
      courseId: input.courseId,
      previous: input.expires,
      projected: input.projected,
    },
  };
}
export function renewedExpiry(
  orders: SampleOrder[],
  scenario: string,
  courseId: string,
  current: string,
) {
  return orders.reduce((expiry, order) => {
    if (
      order.payment !== "Successful" ||
      order.renewal?.scenario !== scenario ||
      order.renewal.courseId !== courseId
    )
      return expiry;
    return order.renewal.projected > expiry ? order.renewal.projected : expiry;
  }, current);
}

export function purchasedCourseIds(orders: SampleOrder[]) {
  return [
    ...new Set(
      orders
        .filter((order) => order.payment === "Successful")
        .flatMap((order) =>
          order.lines
            .filter((line) => line.kind === "course")
            .map((line) => line.id),
        ),
    ),
  ];
}
