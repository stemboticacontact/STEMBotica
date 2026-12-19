import { siteStyles } from "@/lib/siteStyles";
import type { Metadata } from "next";
import { Suspense } from "react";
import { GuideList, Guides } from "@/components/kits/Guides";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "STEM Kits & Component Guides",
  description: "Explore hardware and component guides for Arduino, robotics and IoT projects.",
};

export default function KitsPage() {
  return (
    <section className={`${siteStyles.spacing} ${siteStyles.container}`}>
      <Breadcrumb items={[{ label: "Kits" }]} />

      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div className="max-w-2xl">
          <h1 className={`${siteStyles.pageTitle} text-slate-900`}>
            STEM Kits &amp; Component Guides
          </h1>
          <p className="mt-2 text-sm text-slate-600 sm:text-base">Explore components for physical projects. You can use compatible parts you own or enquire about a kit separately, even after enrolment.</p>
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
