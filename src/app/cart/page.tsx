import type { Metadata } from "next";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { CartClient } from "@/components/commerce/CartClient";

export const metadata: Metadata = {
  title: "Your Cart",
  description: "Review selected STEMBotica courses and hardware kit bundles (UI demo).",
};

export default function CartPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumb items={[{ label: "Cart" }]} />
      <h1 className="mb-6 font-heading text-3xl font-bold text-slate-900">
        Your Cart (UI Preview)
      </h1>
      <CartClient />
    </section>
  );
}
