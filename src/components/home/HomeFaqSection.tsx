import Link from "next/link";
import { freeLesson } from "@/data/catalogue";
import { release } from "@/data/release";
const links = [
  ["/#learning-pathways", "Learning Roadmap"],
  ["/courses", "Explore Courses"],
  freeLesson ? [`/courses/${freeLesson.slug}/#free-lesson`, "Try Free Lesson"] : null,
  ["/kits", "Explore Kits"],
  ["/contact", "Contact Us"],
  null,
  ["/#certification", "View certificate information"],
  ["/for-schools", "For Schools"],
];
import { homeSection } from "./sectionStyles";
import { homeFaqsData } from "@/data/faqs";
import { Accordion } from "@/components/ui/Accordion";

export function HomeFaqSection() {
  const items = homeFaqsData.map((faq, i) => ({
    id: faq.id,
    title: faq.question,
    content: (
      <>
        <p>
          {faq.answer}
          {i === 6 &&
            !release.certificates &&
            " Free introductory lessons and homepage challenges do not issue certificates."}
        </p>
        {links[i] && (
          <Link className="mt-2 inline-block font-semibold text-brand-green underline" href={links[i][0]}>
            {links[i][1]}
          </Link>
        )}
      </>
    ),
  }));

  return (
    <section id="faq" className={`${homeSection.spacing} border-t border-slate-200 bg-slate-50`}>
      <div className={homeSection.container}>
        <div className="text-center">
          <p className={`${homeSection.eyebrow} text-[#183D35]`}>For learners and families</p>
          <h2 className={`mt-1 ${homeSection.heading} text-slate-900`}>Frequently Asked Questions</h2>
        </div>

        <div className="mx-auto mt-7 max-w-4xl md:mt-8">
          <Accordion items={items} defaultOpenId={homeFaqsData[0]?.id} />
        </div>
      </div>
    </section>
  );
}
