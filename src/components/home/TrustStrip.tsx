import { Building2, ShieldCheck } from "lucide-react";
import { partnerSchoolsData } from "@/data/schools";

export function TrustStrip() {
  return (
    <section
      aria-label="Trusted schools and affiliation"
      className="border-b border-slate-200 bg-slate-50 py-8"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-4 text-center md:flex-row md:text-left">
          <div className="flex items-center gap-2.5 text-sm font-semibold text-slate-800">
            <ShieldCheck className="h-5 w-5 shrink-0 text-[#167F2E]" aria-hidden="true" />
            <span>
              Trusted by students in partner schools across NCR, UP and Uttarakhand
            </span>
          </div>
          <span className="inline-flex items-center gap-2 rounded-full border border-[#BBDFF0] bg-[#EBF5FA] px-3.5 py-1.5 text-xs font-semibold text-[#08547A]">
            <Building2 className="h-4 w-4 shrink-0" aria-hidden="true" />
            Affiliated with KIET Group of Institutions, Muradnagar (Ghaziabad)
          </span>
        </div>

        {/* Partner School Logo Placeholders */}
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {partnerSchoolsData.map((school) => (
            <div
              key={school.id}
              className="flex min-h-14 flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-white px-3 py-2 text-center"
            >
              <span className="text-xs font-semibold text-slate-700">{school.label}</span>
              <span className="text-[11px] text-slate-400">{school.region}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
