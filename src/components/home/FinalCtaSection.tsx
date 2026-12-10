import { homeSection } from "./sectionStyles";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function FinalCtaSection() {
  return (
    <section className={homeSection.spacing}>
      <div className={homeSection.container}>
        <div className="rounded-2xl bg-[#183D35] p-5 text-white shadow-xs sm:p-8 xl:flex xl:items-center xl:justify-between xl:gap-8">
          <div className="max-w-2xl">
            <h2 className={homeSection.heading}>
              Ready to Start Your Child&apos;s First Robotics or Coding Project?
            </h2>
            <p className={`${homeSection.intro} text-slate-200`}>
              Pick a beginner-friendly course with doorstep kit delivery, or enquire about a partner
              school batch code for discounted student access.
            </p>
          </div>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row xl:mt-0 xl:shrink-0">
            <Button href="/courses" variant="primary" className="focus-visible:outline-white">
              <span>Explore Courses</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
            <Button
              href="/for-schools"
              variant="ghost"
              className="border border-white/60 bg-white !text-brand-primary hover:bg-[#ebf5ed] focus-visible:outline-white"
            >
              Request School Batch
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
