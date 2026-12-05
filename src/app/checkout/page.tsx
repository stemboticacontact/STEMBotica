import type { Metadata } from "next";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { CheckoutClient } from "@/components/commerce/CheckoutClient";

export const metadata: Metadata = {
  title: "Checkout",
  description: "STEMBotica Checkout UI layout (frontend prototype only, no real payments).",
};

export default function CheckoutPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumb items={[{ label: "Cart", href: "/cart" }, { label: "Checkout" }]} />
      <h1 className="mb-6 font-heading text-3xl font-bold text-slate-900">
        Checkout (UI Preview)
      </h1>
      <CheckoutClient />
    </section>
  );
}
