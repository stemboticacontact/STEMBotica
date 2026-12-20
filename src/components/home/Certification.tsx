"use client";
import { useState } from "react";
import { Award, CheckCircle2 } from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { measure } from "@/lib/measure";
import { certification as sample } from "@/data/home";
import { siteConfig } from "@/data/site";
import { release } from "@/data/release";
import { homeSection } from "./sectionStyles";

export function Certificate({ course = sample.course }: { course?: string }) {
  return (
    <div className="relative isolate overflow-hidden rounded-lg bg-[#fffdf6] p-2.5 text-center text-brand-primary shadow-xl @container sm:p-4">
      <div className="border-2 border-brand-primary p-4 outline outline-offset-2 outline-[#c57b37] sm:p-6">
        <div className="flex items-center justify-center gap-2">
          <Image
            src={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/stembotica-logo.png`}
            width={32}
            height={40}
            alt=""
          />
          <div className="font-bold text-lg">
            STEM<span className="ml-0.5 text-[#b84b0b]">Botica</span>
            <p className="text-[11px] font-medium">{siteConfig.brandTagline}</p>
          </div>
        </div>
        <p className="mt-4 text-[clamp(1.1rem,5cqw,2.2rem)] font-bold leading-tight">
          Certificate of Completion
        </p>
        <div className="my-3 flex items-center justify-center gap-3 text-[#ab5a20]">
          <hr className="w-1/5" />
          <Award size={30} />
          <hr className="w-1/5" />
        </div>
        <p className="text-sm">Presented to</p>
        <p className="my-1 font-serif text-[clamp(1.6rem,7cqw,3rem)] italic">{sample.learner}</p>
        <p className="text-sm">for completing</p>
        <p className="mt-1 font-semibold">{course}</p>
        <div className="mt-7 flex flex-wrap items-end justify-between gap-3 text-left text-xs">
          <p>
            <strong className="text-[#984619]">SAMPLE</strong> · {sample.date}
            <br />
            {sample.id}
          </p>
          <p className="border-t border-brand-primary pt-1">Authorised signature</p>
        </div>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 grid -rotate-25 place-items-center text-[16cqw] font-extrabold text-[#8d4107]/15 before:content-[attr(data-mark)]"
          data-mark="SAMPLE"
        />
      </div>
    </div>
  );
}
export function Certification() {
  const [open, setOpen] = useState(false);
  return (
    <section id="certification" className={homeSection.spacing + " bg-[#183D35] text-white"}>
      <div className={homeSection.container + " grid items-center gap-8 lg:grid-cols-2 lg:gap-16"}>
        <div>
          <h2 className={homeSection.heading}>
            Build Skills. Create Projects. <span className="block text-[#ffc293]">Earn Recognition.</span>
          </h2>
          <p className={homeSection.intro}>
            Turn your learning into tangible achievements through practical projects, assessments and a
            STEMBotica course completion certificate on eligible courses.
          </p>
          <ol className="my-6 space-y-3 text-sm font-medium">
            {sample.steps.map((step) => (
              <li className="flex gap-2" key={step}>
                <CheckCircle2 size={18} className="text-[#ffc293]" />
                {step}
              </li>
            ))}
          </ol>
          <p className="mb-5 text-sm text-slate-100">
            {!release.certificates &&
              "This sample is illustrative. Certificates aren’t issued for course overviews or challenges. "}
            Complete all required activities and module checks, then score at least 70% on the final assessment. You can retry. Equivalent virtual and physical practicals count equally. Buying a kit is never a condition.
          </p>
          <Button
            className="focus-visible:outline-white"
            onClick={() => {
              setOpen(true);
              measure("certificate_sample");
            }}
          >
            View Sample Certificate
          </Button>
        </div>
        <div className="mx-auto w-full max-w-lg">
          <Certificate />
        </div>
      </div>
      {open && (
        <Modal label="Sample certificate" style="m-auto max-w-3xl rounded-2xl" close={() => setOpen(false)}>
          <Certificate />
          <p className="mt-4 text-center text-sm">Illustration only · No credential issued</p>
        </Modal>
      )}
    </section>
  );
}
