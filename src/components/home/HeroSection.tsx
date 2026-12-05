"use client";

import Image from "next/image";
import { ArrowRight, CheckCircle2, Cpu, PackageCheck, PlayCircle, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { useApp } from "@/context/AppContext";

export function HeroSection() {
  const { t } = useApp();

  return (
    <section className="relative overflow-hidden border-b border-slate-200 bg-gradient-to-b from-[#EBF5FA] via-white to-white">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 md:py-16 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-20">
        {/* Left Copy */}
        <div className="lg:col-span-7">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="primary">Class 4 to 12 • Age 9–17</Badge>
            <Badge variant="green">
              <PackageCheck className="h-3.5 w-3.5" aria-hidden="true" />
              Optional Kit Delivered Home
            </Badge>
          </div>

          <h1 className="mt-5 font-heading text-3xl font-bold leading-tight tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
            Learn <span className="text-[#08547A]">Robotics &amp; IoT</span> by Building{" "}
            <span className="text-[#F2541B]">Real Projects</span>
          </h1>

          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
            Self-paced, project-based online courses in Robotics, Arduino, IoT, Python Coding, and AI.
            Pair any hardware course with a safe, solderless STEMBotica kit delivered to your home —
            and start immediately with Tinkercad simulations.
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <Button href="/courses" variant="primary" size="lg">
              <span>{t.common.exploreCourses}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
            <Button href="/for-schools" variant="outline" size="lg">
              {t.common.forSchools}
            </Button>
          </div>

          <ul className="mt-7 grid gap-2.5 text-sm text-slate-700 sm:grid-cols-2">
            <li className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-[#167F2E]" aria-hidden="true" />
              <span>English + Hindi explanations</span>
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-[#167F2E]" aria-hidden="true" />
              <span>Safe 5V kits, zero soldering</span>
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-[#167F2E]" aria-hidden="true" />
              <span>Tinkercad virtual labs from Day 1</span>
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-[#167F2E]" aria-hidden="true" />
              <span>Completion certificate included</span>
            </li>
          </ul>
        </div>

        {/* Right Hero Illustration Placeholder */}
        <div className="lg:col-span-5">
          <div className="relative rounded-3xl border border-slate-200 bg-white p-5 shadow-md sm:p-6">
            <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-4">
              <div className="flex items-center gap-2.5">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EBF5FA]">
                  <Image
                    src="/images/stembotica-logo.png"
                    alt="STEMBotica Hero Illustration"
                    width={32}
                    height={40}
                    className="h-8 w-auto object-contain"
                  />
                </div>
                <div>
                  <p className="font-heading text-sm font-bold text-[#08547A]">
                    Hands-On Project Lab
                  </p>
                  <p className="text-xs text-slate-500">
                    Hero Illustration Placeholder [Swap photo]
                  </p>
                </div>
              </div>
              <span className="inline-flex items-center gap-1 rounded-full bg-[#FFF1EC] px-2.5 py-1 text-xs font-semibold text-[#F2541B]">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                Course + Kit
              </span>
            </div>

            <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              <div className="rounded-2xl bg-[#EBF5FA] p-4">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#08547A] text-white">
                  <PlayCircle className="h-5 w-5" aria-hidden="true" />
                </div>
                <p className="mt-3 font-heading text-sm font-bold text-slate-900">
                  1. Guided Video + Sim
                </p>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">
                  Build virtually in Tinkercad while your box is on the way.
                </p>
              </div>

              <div className="rounded-2xl bg-[#EAF7ED] p-4">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#167F2E] text-white">
                  <Cpu className="h-5 w-5" aria-hidden="true" />
                </div>
                <p className="mt-3 font-heading text-sm font-bold text-slate-900">
                  2. Real Hardware Kit
                </p>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">
                  Arduino, sensors, LEDs &amp; rover parts pre-tested in our lab.
                </p>
              </div>
            </div>

            <div className="mt-4 rounded-2xl border border-dashed border-[#38B6E8] bg-[#E6F7FD]/60 p-4 text-center">
              <p className="text-xs font-semibold text-[#08547A]">
                [Hero Photo Placeholder: Student building Smart Street Light or 2WD Robot]
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
