import { siteStyles } from "@/lib/siteStyles";
import type { Metadata } from "next";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { CartClient } from "@/components/commerce/CartClient";

export const metadata: Metadata = {
  robots: {index:false},
  title: "Your Cart",
  description: "Review selected STEMBotica courses and hardware kit bundles (UI demo).",
};

export default function CartPage() {
  return (
    <section className={`${siteStyles.spacing} ${siteStyles.container}`}>
      <Breadcrumb items={[{ label: "Cart" }]} />
      <h1 className={`${siteStyles.pageTitle} mb-6 text-slate-900`}>
        Your Cart (UI Preview)
      </h1>
      <CartClient />
    </section>
  );
}
