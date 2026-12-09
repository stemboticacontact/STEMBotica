"use client";

import Image from "next/image";
import { ArrowRight, CheckCircle2, PackageCheck } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { useApp } from "@/context/AppContext";

const learningFeatures = [
  "English + Hindi explanations",
  "Low-voltage, solderless kits",
  "Virtual circuit practice",
  "Completion certificate preview",
];

export function HeroSection() {
  const { t, language } = useApp();

  return (
    <section className="relative isolate overflow-hidden bg-[#102b23] text-white">
      <Image
        src={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/hero-workshop-v2.webp`}
        alt=""
        fill
        sizes="100vw"
        priority
        className="object-cover object-[58%_25%] lg:object-[center_34%]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(180deg,rgba(12,33,27,0.04)_0%,rgba(12,33,27,0.24)_20%,rgba(12,33,27,0.9)_40%,#102b23_83%)] lg:bg-[linear-gradient(90deg,#102b23_4%,rgba(16,43,35,0.97)_24%,rgba(16,43,35,0.86)_41%,rgba(16,43,35,0.36)_65%,rgba(16,43,35,0.08)_100%)]"
      />

      <div className="relative mx-auto flex min-h-[34rem] max-w-7xl items-end px-5 pb-9 pt-48 sm:min-h-[38rem] sm:px-8 sm:pt-56 lg:min-h-[39rem] lg:items-center lg:py-16">
        <div className="max-w-[34rem]">
          <div className="flex flex-wrap gap-2 text-xs font-semibold text-[#ebf5ed] sm:text-sm">
            <span className="rounded-full border border-white/30 bg-[#102b23]/70 px-3 py-1.5">Classes 4–12</span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-[#102b23]/70 px-3 py-1.5">
              <PackageCheck className="size-4" aria-hidden="true" /> Optional hands-on kits
            </span>
          </div>

          <h1 className="mt-4 text-[clamp(2rem,5.2vw,4.15rem)] font-extrabold leading-[1.08] tracking-tight sm:mt-5">
            {language === "hi" ? "सीखें, बनाएँ और नए विचार खोजें।" : (
              <>Young minds.<br />Real projects.<br /><span className="text-[#ffc293]">Endless possibilities.</span></>
            )}
          </h1>
          <p className="mt-4 max-w-lg text-sm leading-relaxed text-[#edf5ef] sm:mt-5 sm:text-base lg:text-lg">
            Discover robotics, coding, IoT and AI through hands-on projects, guided lessons and optional hardware kits — at your own pace.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button href="/courses" size="lg" className="focus-visible:outline-white">
              {t.common.exploreCourses}<ArrowRight className="size-4" aria-hidden="true" />
            </Button>
            <Button href="#learning-pathways" variant="ghost" size="lg" className="border border-white/60 bg-white !text-brand-primary hover:bg-[#ebf5ed] focus-visible:outline-white">
              Find your learning path
            </Button>
          </div>

          <ul className="mt-6 grid gap-x-4 gap-y-2 text-xs text-[#edf5ef] sm:grid-cols-2 sm:text-sm">
            {learningFeatures.map(feature => (
              <li key={feature} className="flex items-center gap-2">
                <CheckCircle2 className="size-4 shrink-0 text-[#aad8b6]" aria-hidden="true" />
                {feature}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
