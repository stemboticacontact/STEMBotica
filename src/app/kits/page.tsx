import { siteStyles } from "@/lib/siteStyles";
import type { Metadata } from "next";
import { Suspense } from "react";
import { GuideList, Guides } from "@/components/kits/Guides";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Hardware Kits & Course Bundles",
  description: "Explore hardware and component guides for Arduino, robotics and IoT projects.",
};

export default function KitsPage() {
  return (
    <section className={`${siteStyles.spacing} ${siteStyles.container}`}>
      <Breadcrumb items={[{ label: "Kits & Bundles" }]} />

      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div className="max-w-2xl">
          <h1 className={`${siteStyles.pageTitle} text-slate-900`}>
            Hands-On Hardware Kits &amp; Course Bundles
          </h1>
          <p className="mt-2 text-sm text-slate-600 sm:text-base">
            Compare component guides for your project. Use compatible parts you already own or contact us
            about standalone kits and Course + Kit options.
          </p>
        </div>
        <Button href="/for-schools" variant="outline">
          Need Bulk Kits for a School?
        </Button>
      </div>

      <Suspense fallback={<GuideList />}>
        <Guides />
      </Suspense>
    </section>
  );
}
