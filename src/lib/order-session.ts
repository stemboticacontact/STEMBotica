import type { SampleOrder } from "./purchase-results";
import { paymentStates } from "./purchase-results";

const key = "stembotica.preview.purchase-results-v1";
const preview = process.env.NEXT_PUBLIC_STUDENT_PREVIEW === "true";
export const purchaseUpdate = "stembotica-preview-purchases-updated";

export function readSampleOrders(): SampleOrder[] {
  if (!preview) return [];
  const entries: unknown = JSON.parse(sessionStorage.getItem(key) ?? "[]");
  if (
    !Array.isArray(entries) ||
    entries.some(
      (item) =>
        !item ||
        typeof item.reference !== "string" ||
        !paymentStates.includes(item.payment) ||
        !Array.isArray(item.lines),
    )
  )
    throw Error("Preview order data is unavailable.");
  return entries;
}

export function saveSampleOrder(order: SampleOrder) {
  if (!preview) return false;
  try {
    const current = readSampleOrders();
    sessionStorage.setItem(
      key,
      JSON.stringify([
        order,
        ...current.filter((item) => item.reference !== order.reference),
      ]),
    );
    window.dispatchEvent(new Event(purchaseUpdate));
    return true;
  } catch {
    return false;
  }
}

export function sampleReference() {
  return "SB-PREVIEW-" + crypto.randomUUID().slice(0, 8).toUpperCase();
}

export function orderHref(reference?: string, scenario = "personal") {
  return (
    "/dashboard/student/?" +
    new URLSearchParams({
      preview: scenario,
      section: "My orders",
      ...(reference ? { view: reference } : {}),
    })
  );
}
export function paymentResultHref(reference: string) {
  return "/payment-result/?" + new URLSearchParams({ reference });
}
