import { Quote } from "lucide-react";
import { testimonialsData } from "@/data/testimonials";
import { Badge } from "@/components/ui/Badge";

export function TestimonialsSection() {
  return (
    <section className="py-12 md:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#F2541B]">
              Community Feedback (Placeholder Data)
            </p>
            <h2 className="mt-1 font-heading text-2xl font-bold text-slate-900 sm:text-3xl">
              What Parents, Students &amp; Teachers Say
            </h2>
          </div>
          <Badge variant="neutral">Sample Placeholder Testimonials</Badge>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {testimonialsData.map((item) => (
            <figure
              key={item.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs"
            >
              <div>
                <Quote className="h-7 w-7 text-[#38B6E8]" aria-hidden="true" />
                <blockquote className="mt-3 text-sm leading-relaxed text-slate-700">
                  {item.quote}
                </blockquote>
              </div>
              <figcaption className="mt-5 border-t border-slate-100 pt-4">
                <p className="font-heading text-sm font-bold text-slate-900">{item.name}</p>
                <p className="text-xs text-slate-500">
                  {item.role} • {item.city}
                </p>
                <span className="mt-2 inline-block rounded-full bg-[#EBF5FA] px-2.5 py-0.5 text-[11px] font-medium text-[#08547A]">
                  {item.courseTag}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
