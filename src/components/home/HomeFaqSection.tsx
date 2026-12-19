"use client";
import { useState } from "react";
import Link from "next/link";
import { freeLesson } from "@/data/catalogue";
import { release } from "@/data/release";
const links: Record<string, string[] | undefined> = {
  "faq-1": ["/#learning-pathways", "Learning Roadmap"],
  "faq-2": ["/courses", "Explore Courses"],
  "faq-3": freeLesson ? [`/courses/${freeLesson.slug}/#free-lesson`, "Try Free Lesson"] : undefined,
  "faq-4": ["/courses", "Check Course Requirements"],
  "faq-5": ["/contact", "Contact Us"],
  "faq-later": ["/contact", "Ask about availability"],
  "faq-kit": ["/kits", "Explore Kits"],
  "faq-7": ["/#certification", "View certificate information"],
  "faq-8": ["/for-schools", "For Schools"],
};
import { homeSection } from "./sectionStyles";
import { homeFaqsData } from "@/data/faqs";
import { Accordion } from "@/components/ui/Accordion";

export function HomeFaqSection() {
  const [expanded, show] = useState(false);
  const items = homeFaqsData.slice(0, expanded ? undefined : 6).map((faq) => {
    const link = links[faq.id];
    return {
      id: faq.id,
      title: faq.question,
      content: (
        <>
          <p>
            {faq.answer}
            {faq.id === "faq-7" &&
              !release.certificates &&
              " Free introductory lessons and homepage challenges do not issue certificates."}
          </p>
          {link && (
            <Link className="mt-2 inline-block font-semibold text-brand-green underline" href={link[0]}>
              {link[1]}
            </Link>
          )}
        </>
      ),
    };
  });

  return (
    <section id="faq" className={`${homeSection.spacing} border-t border-slate-200 bg-slate-50`}>
      <div className={homeSection.container}>
        <div className="text-center">
          <p className={`${homeSection.eyebrow} text-[#183D35]`}>For learners and families</p>
          <h2 className={`mt-1 ${homeSection.heading} text-slate-900`}>Frequently Asked Questions</h2>
        </div>

        <div id="questions" className="mx-auto mt-7 max-w-4xl md:mt-8">
          <Accordion items={items} defaultOpenId={homeFaqsData[0]?.id} />
        </div>
        <button
          aria-expanded={expanded}
          aria-controls="questions"
          onClick={() => show(!expanded)}
          className="mx-auto mt-4 block min-h-11 font-semibold text-brand-green underline"
        >
          {expanded ? "Show Fewer Questions" : "Show More Questions"}
        </button>
      </div>
    </section>
  );
}
