import { Suspense } from "react";
import { siteStyles } from "@/lib/siteStyles";
import { GuideList, Guides } from "@/components/kits/Guides";
import { Breadcrumb } from "@/components/ui/Breadcrumb";

export const metadata = {
  title: "Explore Our STEM Kits",
  description: "Build, experiment and bring your ideas to life with hands-on STEM kits.",
};
export default function KitsPage() {
  return (
    <section className={siteStyles.container + " pt-6 pb-12"}>
      <Breadcrumb items={[{ label: "Kits" }]} />
      <Suspense fallback={<GuideList query="" />}>
        <Guides />
      </Suspense>
    </section>
  );
}
