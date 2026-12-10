import { siteStyles } from "@/lib/siteStyles";
import type { Metadata } from "next";
import { Building2, GraduationCap, Percent, Wrench } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { SchoolPackage } from "@/components/schools/SchoolPackage";
import { BatchCodeVerifier } from "@/components/schools/BatchCodeVerifier";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "For Schools & Robotics Labs",
  description:
    "Partner with STEMBotica for school robotics batches, ATL lab workshops, teacher training, and student batch discount codes across NCR, UP, and Uttarakhand.",
};

const schoolOfferings = [
  {
    title: "School Student Batches",
    description:
      "Enrol an entire class or club with bulk kit pricing, uniform curriculum pacing, and a custom school batch code.",
    icon: GraduationCap,
  },
  {
    title: "STEM & Tinkering Labs",
    description:
      "Support for setting up and running hands-on Robotics, Arduino, IoT, and AI labs aligned with NEP 2020.",
    icon: Wrench,
  },
  {
    title: "Teacher Training & Handbooks",
    description:
      "Guided faculty orientation workshops so school teachers can mentor ATL and computer science projects confidently.",
    icon: Building2,
  },
  {
    title: "Partner School Discounts",
    description:
      "Students from partner schools receive special discount codes for home Course + Kit renewals and summer camps.",
    icon: Percent,
  },
];

export default function ForSchoolsPage() {
  return (
    <section className={`${siteStyles.spacing} ${siteStyles.container}`}>
      <Breadcrumb items={[{ label: "For Schools" }]} />

      <div className="max-w-3xl">
        <p className="text-xs font-bold uppercase tracking-wider text-[#C44D08]">
          School Partnerships • NCR, UP &amp; Uttarakhand
        </p>
        <h1 className={`${siteStyles.pageTitle} mt-1 text-slate-900`}>
          Bring Practical Robotics, IoT &amp; AI to Your School
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
          STEMBotica works with schools across Ghaziabad, NCR, Uttar Pradesh, and Uttarakhand to run
          structured student batches, lab workshops, and teacher upskilling.
        </p>
      </div>

      <div className="mt-5">
        <Button href={siteConfig.contact.whatsappUrl}>Enquire on WhatsApp</Button>
      </div>
      <SchoolPackage />
      {/* 4 Offerings */}
      <div className={`${siteStyles.grid} sm:grid-cols-2 lg:grid-cols-4`}>
        {schoolOfferings.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.title}
              className={`${siteStyles.card} ${siteStyles.cardPadding}`}
            >
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#EAF0E9] text-[#183D35]">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className={`${siteStyles.cardHeading} mt-4 text-slate-900`}>
                {item.title}
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                {item.description}
              </p>
            </div>
          );
        })}
      </div>

      {/* Batch Code + Form */}
      <div className={`${siteStyles.grid} lg:grid-cols-12`}>
        <div className="space-y-6 lg:col-span-5">
          <BatchCodeVerifier />

          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
            <h2 className={`${siteStyles.cardHeading} text-slate-900`}>
              How School Batches Work
            </h2>
            <ol className="mt-3 space-y-2.5 text-sm text-slate-700 list-decimal list-inside">
              <li>Send us a WhatsApp enquiry with your approximate student count.</li>
              <li>Our coordinator shares tailored Course + Kit pricing and a school batch code.</li>
              <li>Kits ship either in bulk to school or directly to students&apos; homes.</li>
              <li>Students access online lessons, Tinkercad labs, and earn certificates.</li>
            </ol>
          </div>
        </div>

        <div id="school-enquiry" className="scroll-mt-24 lg:col-span-7">
          <section className={`${siteStyles.card} ${siteStyles.cardPadding} space-y-3`}>
            <h2 className={siteStyles.cardHeading}>Plan a school batch with us</h2>
            <p className="text-sm text-slate-600">Tell us the topics you’re interested in, approximate seat count, and whether you need kits or live teaching.</p>
            <Button href={siteConfig.contact.whatsappUrl + "?text=" + encodeURIComponent("Hello STEMBotica, I would like to plan a school batch. Topics: ")}>
              Start a school enquiry
            </Button>
          </section>
        </div>
      </div>
    </section>
  );
}
