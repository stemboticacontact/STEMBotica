import type { Metadata } from "next";
import { Building2, Compass, MapPin, Target } from "lucide-react";
import { siteConfig } from "@/data/site";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "About STEMBotica",
  description:
    "Learn about STEMBotica — a STEM and robotics education initiative based in Muradnagar, Ghaziabad.",
};


export default function AboutPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumb items={[{ label: "About" }]} />

      <div className="rounded-3xl border border-slate-200 bg-gradient-to-br from-[#EAF0E9] via-white to-[#FFF1E4]/40 p-6 sm:p-10">
        <p className="text-xs font-bold uppercase tracking-wider text-[#183D35]">
          About STEMBotica
        </p>
        <h1 className="mt-2 font-heading text-3xl font-bold text-slate-900 sm:text-4xl">
          Making Hands-On STEM &amp; Robotics Accessible for Every School Student
        </h1>
        <p className="mt-4 max-w-3xl text-sm leading-relaxed text-slate-700 sm:text-base">
          STEMBotica bridges textbook theory and real-world engineering through age-appropriate, hands-on STEM learning for Classes 4–12.
        </p>
      </div>

      {/* Mission & learning approach */}
      <div className="mt-10 grid gap-6 md:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <Target className="h-7 w-7 text-[#C44D08]" aria-hidden="true" />
          <h2 className="mt-3 font-heading text-lg font-bold text-slate-900">Our Mission</h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Help young learners across India build working electronics, robots, and software projects
            at home — with safe kits, clear bilingual guidance, and affordable pricing.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <Building2 className="h-7 w-7 text-[#183D35]" aria-hidden="true" />
          <h2 className="mt-3 font-heading text-lg font-bold text-slate-900">
            Our Approach
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Observe, imagine, build, test and improve — a practical learning cycle that connects concepts to creations.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <Compass className="h-7 w-7 text-[#246447]" aria-hidden="true" />
          <h2 className="mt-3 font-heading text-lg font-bold text-slate-900">
            Where We Operate
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Headquartered in Muradnagar, Ghaziabad (Delhi-NCR), serving partner schools across
            NCR, UP &amp; Uttarakhand and shipping kits across India.
          </p>
        </div>
      </div>

      {/* Location Box */}
      <div className="mt-12 rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-8 lg:flex lg:items-center lg:justify-between lg:gap-8">
        <div className="flex items-start gap-3">
          <MapPin className="mt-1 h-6 w-6 shrink-0 text-[#C44D08]" aria-hidden="true" />
          <div>
            <h2 className="font-heading text-lg font-bold text-slate-900">
              Visit or Write to Us
            </h2>
            <p className="mt-1 text-sm text-slate-700">
              {siteConfig.location.addressPlaceholder}
            </p>
          </div>
        </div>
        <div className="mt-4 flex shrink-0 gap-3 lg:mt-0">
          <Button href="/contact" variant="secondary">
            Contact Us
          </Button>
          <Button href={siteConfig.mainSiteUrl} variant="outline" external>
            Main Site
          </Button>
        </div>
      </div>
    </section>
  );
}
