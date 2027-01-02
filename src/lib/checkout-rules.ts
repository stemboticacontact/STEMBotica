import type { CartItem, Discount } from "./products";

export type Coupon = {
  code: string;
  type: "percent" | "fixed";
  amount: number;
  approved: boolean;
  scope?: "course" | "kit";
  through?: string;
};
export type QuoteLine = {
  item: CartItem;
  unitPrice: number;
  stock: number;
  blocked?: string;
};
export type Delivery = { label: string; paise: number };
export type CheckoutQuote = ReturnType<typeof checkoutQuote>;

export function validPin(pin: string) {
  return /^[1-9][0-9]{5}$/.test(pin);
}

export function couponDiscount(
  lines: QuoteLine[],
  code: string | null,
  coupons: Coupon[],
  today: string,
  bundleUses = new Map<string, number>(),
) {
  const key = code?.trim().toUpperCase() ?? "";
  if (!key) return { amount: 0, message: "Enter a coupon code." };
  const coupon = coupons.find((item) => item.code === key);
  if (!coupon)
    return { amount: 0, message: "This coupon code was not recognised." };
  if (!coupon.approved)
    return { amount: 0, message: "This coupon is inactive." };
  if (coupon.through && today > coupon.through)
    return { amount: 0, message: "This coupon has expired." };
  const eligible = lines
    .filter(
      (line) =>
        !line.blocked && (!coupon.scope || coupon.scope === line.item.itemType),
    )
    .reduce(
      (sum, line) =>
        sum +
        line.unitPrice * line.item.quantity -
        (bundleUses.get(line.item.id) ?? 0),
      0,
    );
  if (!eligible)
    return {
      amount: 0,
      message: "This coupon does not apply to the current items.",
    };
  const amount =
    coupon.type === "percent"
      ? Math.round((eligible * coupon.amount) / 100)
      : coupon.amount;
  return { amount: Math.min(eligible, amount), message: "Coupon applied." };
}

// Cart catalogue inputs are integer rupees. Quotes consistently use integer paise.
export function checkoutQuote(
  lines: QuoteLine[],
  offers: Discount[],
  coupons: Coupon[],
  code: string | null,
  delivery: Delivery | undefined,
  today: string,
  taxPercent: number,
) {
  const inStock = lines.filter((line) => !line.blocked);
  const subtotal = lines.reduce(
    (sum, line) => sum + line.unitPrice * line.item.quantity,
    0,
  );
  const bundleUses = new Map<string, number>();
  for (const offer of offers) {
    const kit = inStock.find(
      (line) =>
        line.item.id === offer.kitId && line.item.purchaseMode === "kit-only",
    );
    if (
      kit &&
      !bundleUses.has(kit.item.id) &&
      inStock.some(
        (line) =>
          line.item.id === offer.courseId &&
          line.item.purchaseMode === "course-only",
      ) &&
      offer.amount > 0 &&
      Number.isSafeInteger(offer.amount) &&
      offer.amount * 100 <= kit.unitPrice
    ) {
      bundleUses.set(kit.item.id, offer.amount * 100);
    }
  }
  const bundle = [...bundleUses.values()].reduce(
    (total, value) => total + value,
    0,
  );
  const coupon = couponDiscount(lines, code, coupons, today, bundleUses);
  const shipping = lines.some((line) => line.item.itemType === "kit")
    ? delivery?.paise
    : 0;
  const taxable =
    Math.max(0, subtotal - bundle - coupon.amount) + (shipping ?? 0);
  const tax = Math.round((taxable * taxPercent) / 100);
  return {
    subtotal,
    bundle,
    coupon,
    shipping,
    tax,
    payable: taxable + tax,
    blocked: lines.some((line) => Boolean(line.blocked)),
    changed: lines.filter(
      (line) => line.item.unitPrice * 100 !== line.unitPrice,
    ),
  };
}

export type CheckoutDetails = {
  billingName: string;
  billingEmail: string;
  billingState: string;
  recipient: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  pin: string;
};

export function checkoutErrors(details: CheckoutDetails, physical: boolean) {
  const result: Partial<Record<keyof CheckoutDetails, string>> = {};
  if (details.billingName.trim().length < 2)
    result.billingName = "Enter a billing name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(details.billingEmail.trim()))
    result.billingEmail = "Enter a valid billing email.";
  if (!details.billingState.trim())
    result.billingState = "Enter a billing state.";
  if (physical) {
    if (details.recipient.trim().length < 2)
      result.recipient = "Enter a recipient name.";
    if (
      !/^[6-9]\d{9}$/.test(
        details.phone.replace(/\s+/g, "").replace(/^\+91/, ""),
      )
    )
      result.phone = "Enter a valid 10-digit Indian mobile number.";
    if (details.address.trim().length < 6)
      result.address = "Enter a complete street address.";
    if (!details.city.trim()) result.city = "Enter the delivery city.";
    if (!details.state.trim()) result.state = "Enter the delivery state.";
    if (!validPin(details.pin)) result.pin = "Enter a six-digit PIN code.";
    else if (details.pin === "999999")
      result.pin = "Delivery is unavailable for this sample PIN code.";
  }
  return result;
}

// Contract for the future server-created hosted session. The server must resolve the
// authenticated learner, reprice IDs, verify stock and validate addresses independently.
export type HostedPaymentIntent = {
  items: { id: string; quantity: number }[];
  coupon?: string;
  shippingMethod?: string;
  billing: Pick<
    CheckoutDetails,
    "billingName" | "billingEmail" | "billingState"
  >;
  delivery?: Omit<
    CheckoutDetails,
    "billingName" | "billingEmail" | "billingState"
  >;
};

export function prepareHostedPayment(
  lines: QuoteLine[],
  quote: CheckoutQuote,
  details: CheckoutDetails,
  personal: boolean,
  coupon: string | null,
  shippingMethod?: string,
): HostedPaymentIntent | undefined {
  const physical = lines.some((line) => line.item.itemType === "kit");
  if (
    !personal ||
    !lines.length ||
    quote.changed.length ||
    quote.blocked ||
    (physical && (quote.shipping == null || !shippingMethod)) ||
    Object.keys(checkoutErrors(details, physical)).length
  )
    return;
  const { billingName, billingEmail, billingState, ...delivery } = details;
  return {
    items: lines.map(({ item }) => ({ id: item.id, quantity: item.quantity })),
    coupon: quote.coupon.amount && coupon ? coupon : undefined,
    shippingMethod: physical ? shippingMethod : undefined,
    billing: {
      billingName: billingName.trim(),
      billingEmail: billingEmail.trim(),
      billingState: billingState.trim(),
    },
    delivery: physical ? delivery : undefined,
  };
}
