import type { Metadata } from "next";
import { Building2, Compass, MapPin, Target, Users } from "lucide-react";
import { siteConfig } from "@/data/site";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "About STEMBotica",
  description:
    "Learn about STEMBotica — a STEM and robotics education initiative based in Muradnagar, Ghaziabad, affiliated with KIET Group of Institutions.",
};

const teamPlaceholders = [
  {
    name: "[Founder / Lead Mentor Name]",
    role: "Program Director & Robotics Lead",
    bio: "[Add real content here] — Leads curriculum design and school lab partnerships.",
  },
  {
    name: "[Embedded & IoT Trainer Name]",
    role: "Arduino & IoT Curriculum Mentor",
    bio: "[Add real content here] — Designs safe 5V kits and Tinkercad simulation labs.",
  },
  {
    name: "[Coding & AI Trainer Name]",
    role: "Python & AI Educator",
    bio: "[Add real content here] — Mentors Class 4–12 students in Python and beginner ML.",
  },
];

export default function AboutPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumb items={[{ label: "About" }]} />

      <div className="rounded-3xl border border-slate-200 bg-gradient-to-br from-[#EBF5FA] via-white to-[#FFF1EC]/40 p-6 sm:p-10">
        <p className="text-xs font-bold uppercase tracking-wider text-[#08547A]">
          About STEMBotica
        </p>
        <h1 className="mt-2 font-heading text-3xl font-bold text-slate-900 sm:text-4xl">
          Making Hands-On STEM &amp; Robotics Accessible for Every School Student
        </h1>
        <p className="mt-4 max-w-3xl text-sm leading-relaxed text-slate-700 sm:text-base">
          Based in Muradnagar, Ghaziabad (Uttar Pradesh) and affiliated with{" "}
          <strong>KIET Group of Institutions</strong>, STEMBotica bridges the gap between textbook
          theory and real-world engineering for Class 4 to 12 students.{" "}
          <span className="font-medium text-slate-500">
            [Add real founding story and milestone details here.]
          </span>
        </p>
      </div>

      {/* Mission & KIET Affiliation */}
      <div className="mt-10 grid gap-6 md:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <Target className="h-7 w-7 text-[#F2541B]" aria-hidden="true" />
          <h2 className="mt-3 font-heading text-lg font-bold text-slate-900">Our Mission</h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Help young learners across India build working electronics, robots, and software projects
            at home — with safe kits, clear bilingual guidance, and affordable pricing.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <Building2 className="h-7 w-7 text-[#08547A]" aria-hidden="true" />
          <h2 className="mt-3 font-heading text-lg font-bold text-slate-900">
            KIET Group Affiliation
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            {siteConfig.affiliation}.{" "}
            <span className="text-slate-500">
              [Add approved affiliation statement / incubation details here.]
            </span>
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <Compass className="h-7 w-7 text-[#167F2E]" aria-hidden="true" />
          <h2 className="mt-3 font-heading text-lg font-bold text-slate-900">
            Where We Operate
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Headquartered in Muradnagar, Ghaziabad (Delhi-NCR), serving partner schools across
            NCR, UP &amp; Uttarakhand and shipping kits across India.
          </p>
        </div>
      </div>

      {/* Team Placeholders */}
      <div className="mt-12">
        <div className="flex items-center gap-2">
          <Users className="h-5 w-5 text-[#08547A]" aria-hidden="true" />
          <h2 className="font-heading text-2xl font-bold text-slate-900">
            Our Team (Placeholders)
          </h2>
        </div>
        <p className="mt-1 text-sm text-slate-600">
          Replace these placeholder cards with verified team photos and bios before launch.
        </p>

        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {teamPlaceholders.map((member) => (
            <div
              key={member.role}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs"
            >
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-slate-50 text-xs font-semibold text-slate-400">
                Photo
              </div>
              <h3 className="mt-4 font-heading text-base font-bold text-slate-900">
                {member.name}
              </h3>
              <p className="text-xs font-semibold text-[#08547A]">{member.role}</p>
              <p className="mt-2 text-sm text-slate-600">{member.bio}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Location Box */}
      <div className="mt-12 rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-8 lg:flex lg:items-center lg:justify-between lg:gap-8">
        <div className="flex items-start gap-3">
          <MapPin className="mt-1 h-6 w-6 shrink-0 text-[#F2541B]" aria-hidden="true" />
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
