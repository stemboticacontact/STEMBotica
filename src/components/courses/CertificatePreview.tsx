import { Award, ShieldCheck } from "lucide-react";

export function CertificatePreview({ courseTitle }: { courseTitle: string }) {
  return (
    <div className="rounded-2xl border border-[#A8C6B0] bg-gradient-to-br from-[#EAF0E9] via-white to-[#FFF1E4]/40 p-6 shadow-xs">
      <div className="rounded-xl border-2 border-dashed border-[#183D35]/40 bg-white p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
          <span className="font-heading text-sm font-bold text-[#183D35]">
            STEM<span className="text-[#C44D08]">Botica</span>
          </span>
          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#246447]">
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
            Sample Certificate Preview
          </span>
        </div>

        <div className="py-5 text-center">
          <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-[#FFF1E4] text-[#C44D08]">
            <Award className="h-6 w-6" aria-hidden="true" />
          </div>
          <p className="mt-3 text-[11px] font-semibold uppercase tracking-widest text-slate-400">
            Certificate of Completion
          </p>
          <p className="mt-1 font-heading text-lg font-bold text-slate-900">
            [Student Name]
          </p>
          <p className="mt-1 text-xs text-slate-600">
            has successfully built &amp; completed projects in
          </p>
          <p className="mt-1 font-heading text-sm font-semibold text-[#183D35]">
            {courseTitle}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3 text-[11px] text-slate-500">
          <span>STEMBotica Learning</span>
          <span>ID: SB-SAMPLE-2026</span>
        </div>
      </div>
    </div>
  );
}
