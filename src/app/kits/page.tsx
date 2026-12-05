import type { Metadata } from "next";
import { kitsData } from "@/data/kits";
import { KitBundleCard } from "@/components/kits/KitBundleCard";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Hardware Kits & Course Bundles",
  description:
    "Pre-tested, kid-safe 5V Arduino, Robotics, and IoT kits delivered home with step-by-step online video courses.",
};

export default function KitsPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumb items={[{ label: "Kits & Bundles" }]} />

      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div className="max-w-2xl">
          <h1 className="font-heading text-3xl font-bold text-slate-900 sm:text-4xl">
            Hands-On Hardware Kits &amp; Course Bundles
          </h1>
          <p className="mt-2 text-sm text-slate-600 sm:text-base">
            Every kit is pre-checked by our lab team and paired with guided online lessons.
            Prices shown are sample placeholder figures for preview.
          </p>
        </div>
        <Button href="/for-schools" variant="outline">
          Need Bulk Kits for a School?
        </Button>
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {kitsData.map((kit) => (
          <KitBundleCard key={kit.id} kit={kit} />
        ))}
      </div>
    </section>
  );
}
