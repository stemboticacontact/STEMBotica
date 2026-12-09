import { homeFaqsData } from "@/data/faqs";
import { Accordion } from "@/components/ui/Accordion";

export function HomeFaqSection() {
  const items = homeFaqsData.map((faq) => ({
    id: faq.id,
    title: faq.question,
    content: <p>{faq.answer}</p>,
  }));

  return (
    <section className="border-t border-slate-200 bg-slate-50 py-12 md:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-bold uppercase tracking-wider text-[#183D35]">
            Questions Parents Ask
          </p>
          <h2 className="mt-1 font-heading text-2xl font-bold text-slate-900 sm:text-3xl">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="mt-8">
          <Accordion items={items} defaultOpenId={homeFaqsData[0]?.id} />
        </div>
      </div>
    </section>
  );
}
