import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function FinalCtaSection() {
  return (
    <section className="home-panel-dark py-5 sm:py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-[#183D35] px-6 py-10 text-white shadow-md sm:px-10 sm:py-14 lg:flex lg:items-center lg:justify-between lg:gap-8">
          <div className="max-w-2xl">
            <h2 className="font-heading text-2xl font-bold sm:text-3xl">
              Ready to Start Your Child&apos;s First Robotics or Coding Project?
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-200 sm:text-base">
              Pick a beginner-friendly course with doorstep kit delivery, or enquire about a partner
              school batch code for discounted student access.
            </p>
          </div>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row lg:mt-0 lg:shrink-0">
            <Button href="/courses" variant="primary" size="lg">
              <span>Explore Courses</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
            <Button
              href="/for-schools"
              variant="outline"
              size="lg"
              className="border-white/40 bg-white/10 text-white hover:bg-white hover:text-[#183D35]"
            >
              Request School Batch
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
