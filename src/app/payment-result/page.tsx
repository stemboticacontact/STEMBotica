import type { Metadata } from "next";
import { PaymentResultClient } from "@/components/orders/PaymentResultClient";

export const metadata: Metadata = { title: "Payment result", robots: { index: false, follow: false } };

export default function PaymentResultPage() {
  return <section className="mx-auto max-w-5xl space-y-5 px-4 py-8 sm:px-6 sm:py-12">
    <PaymentResultClient />
  </section>;
}
