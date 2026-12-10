import { homeSection } from "./sectionStyles";
import { homeFaqsData } from "@/data/faqs";
import { Accordion } from "@/components/ui/Accordion";

export function HomeFaqSection() {
  const items = homeFaqsData.map((faq) => ({
    id: faq.id,
    title: faq.question,
    content: <p>{faq.answer}</p>,
  }));

  return (
    <section className={`${homeSection.spacing} border-t border-slate-200 bg-slate-50`}>
      <div className={homeSection.container}>
        <div className="text-center">
          <p className={`${homeSection.eyebrow} text-[#183D35]`}>
            Questions Parents Ask
          </p>
          <h2 className={`mt-1 ${homeSection.heading} text-slate-900`}>
            Frequently Asked Questions
          </h2>
        </div>

        <div className="mx-auto mt-7 max-w-4xl md:mt-8">
          <Accordion items={items} defaultOpenId={homeFaqsData[0]?.id} />
        </div>
      </div>
    </section>
  );
}
