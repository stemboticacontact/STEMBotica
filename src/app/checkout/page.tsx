import { siteStyles } from "@/lib/siteStyles";
import type { Metadata } from "next";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { CheckoutClient } from "@/components/commerce/CheckoutClient";

export const metadata: Metadata = {
  robots: {index:false},
  title: "Checkout",
  description: "STEMBotica Checkout UI layout (frontend prototype only, no real payments).",
};

export default function CheckoutPage() {
  return (
    <section className={`${siteStyles.spacing} ${siteStyles.container}`}>
      <Breadcrumb items={[{ label: "Cart", href: "/cart" }, { label: "Checkout" }]} />
      <h1 className={`${siteStyles.pageTitle} mb-6 text-slate-900`}>
        Checkout (UI Preview)
      </h1>
      <CheckoutClient />
    </section>
  );
}
