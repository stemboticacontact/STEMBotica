"use client";

import { siteStyles } from "@/lib/siteStyles";
import { Assessment } from "./Assessment";
import { PracticalLesson } from "./PracticalLesson";
import React, { useState } from "react";
import Link from "next/link";
import { catalogue, guides } from "@/data/catalogue";
import { courseLine, kitLine } from "@/lib/preview-cart";
import { Recommendations } from "@/components/kits/KitBundleCard";
import { useRouter } from "next/navigation";
import { Award, CheckCircle2, Clock, FolderKanban, PackageCheck, ShoppingCart, Tag } from "lucide-react";
import { coursesData } from "@/data/courses";
import type { PublicCourse } from "@/data/catalogue";
import { formatINR } from "@/lib/format";
import { useApp } from "@/context/AppContext";
import { Badge } from "@/components/ui/Badge";
import { Accordion } from "@/components/ui/Accordion";
import { CurriculumAccordion } from "./CurriculumAccordion";

import { CourseCard } from "./CourseCard";

export function CourseDetailClient({
  slug,
  relatedCourses,
}: {
  slug: string;
  relatedCourses: PublicCourse[];
}) {
  const course = coursesData.find((c) => c.slug === slug)!;
  const router = useRouter();
  const { addToCart, applyCouponCode } = useApp();

  const info = catalogue.find((c) => c.slug === slug)!;
  const [selected, select] = useState<string[]>([]);
  const kits = guides.filter(
    (k) => [...info.compatibleKitIds, ...info.expansionKitIds].includes(k.id) && kitLine(k, true),
  );
  const chosen = kits.filter((k) => selected.includes(k.id));
  const [couponInput, setCouponInput] = useState("");
  const [couponFeedback, setCouponFeedback] = useState<{
    valid: boolean;
    message: string;
    percent: number;
  } | null>(null);

  const basePrice = course.priceCourseOnly + chosen.reduce((sum, k) => sum + kitLine(k, true)!.unitPrice, 0);

  const discountAmount = couponFeedback?.valid ? Math.round((basePrice * couponFeedback.percent) / 100) : 0;
  const finalPrice = Math.max(0, basePrice - discountAmount);

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    const res = applyCouponCode(couponInput);
    setCouponFeedback(res);
  };

  const handleAddToCart = (goToCart: boolean) => {
    addToCart(courseLine(slug)!);
    for (const kit of chosen) addToCart(kitLine(kit, true)!);
    if (goToCart) {
      router.push("/cart");
    }
  };

  return (
    <div className="pb-24 lg:pb-12">
      {/* Top Hero Header */}
      <section className="border-b border-slate-200 bg-gradient-to-b from-[#EAF0E9] to-white py-8 sm:py-12">
        <div className={`${siteStyles.container} grid gap-8 lg:grid-cols-12`}>
          <div className="lg:col-span-8">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="primary">{course.category}</Badge>
              <Badge variant="secondary">{course.level}</Badge>
              {info.hasKit && (
                <Badge variant="green">
                  <PackageCheck className="h-3.5 w-3.5" aria-hidden="true" />
                  {info.hardwareRequirement}
                </Badge>
              )}
            </div>

            <h1 className={`${siteStyles.pageTitle} mt-4 text-slate-900`}>{course.title}</h1>

            <p className="mt-3 text-base leading-relaxed text-slate-600">{course.fullSummary}</p>

            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-slate-700 sm:text-sm">
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-[#183D35]" aria-hidden="true" />
                {course.duration.split(" (")[0]}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <FolderKanban className="h-4 w-4 text-[#C44D08]" aria-hidden="true" />
                {course.projectCount} Hands-On Projects
              </span>
            </div>

            <figure className="mt-7 overflow-hidden rounded-2xl border border-[#A8C6B0] bg-[#183D35]">
              <video
                controls
                playsInline
                preload="none"
                aria-label={course.title + " free introduction"}
                className="aspect-video w-full"
                poster={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/${course.slug}-v2.webp`}
                src={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/videos/${course.slug}.mp4`}
              />
              <figcaption className="p-4 text-sm text-white">
                Free course introduction · Project and module overview
              </figcaption>
            </figure>
            <PracticalLesson course={info} track />
          </div>

          {/* Sticky Desktop Purchase Card */}
          <aside className="min-w-0 lg:col-span-4">
            <div className={`${siteStyles.card} ${siteStyles.cardPadding} lg:sticky lg:top-24`}>
              <div className="flex items-baseline justify-between gap-2">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Sample total
                  </p>
                  <div className="mt-1 flex items-baseline gap-2">
                    <span className="font-heading text-3xl font-bold text-[#183D35]">
                      {formatINR(finalPrice)}
                    </span>
                    {discountAmount > 0 && (
                      <span className="text-sm text-slate-400 line-through">{formatINR(basePrice)}</span>
                    )}
                  </div>
                </div>
                <span className="rounded-lg bg-slate-100 px-2 py-1 text-[11px] font-medium text-slate-500">
                  Preview only
                </span>
              </div>

              <div className="mt-4 space-y-3 text-sm">
                <strong>Course Access · {formatINR(course.priceCourseOnly)}</strong>
                <p>
                  Includes every available tutorial, resource and assessment. Kit purchases do not change your
                  access.
                </p>
                <p>
                  {info.hardwareExplanation}{" "}
                  {info.hardware !== "none" && "You may use your own compatible hardware."}
                </p>
                {kits.map((k) => (
                  <div key={k.id} className="rounded-xl border border-brand-secondary p-3">
                    <label className="flex items-start gap-2 font-medium">
                      <input
                        className="mt-1 size-4 shrink-0"
                        type="checkbox"
                        checked={selected.includes(k.id)}
                        onChange={(e) =>
                          select(
                            e.target.checked ? [...selected, k.id] : selected.filter((id) => id !== k.id),
                          )
                        }
                      />
                      Add {k.name}{" "}
                      {k.requiredBaseKitIds.map(
                        (id) => " (requires " + guides.find((g) => g.id === id)?.name + ")",
                      )}{" "}
                      · {formatINR(kitLine(k, true)!.unitPrice)}
                    </label>
                    <Link className="mt-2 block underline" href={`/kits/${k.slug}`}>
                      View Kit Details
                    </Link>
                    <details className="mt-2">
                      <summary className="cursor-pointer">View Component List</summary>
                      {k.contents.join(" · ")}
                    </details>
                  </div>
                ))}
                {info.hasKit && !kits.length && (
                  <Link className="block underline" href="/contact">
                    Enquire about compatible parts
                  </Link>
                )}
                <p role="status">
                  Course {formatINR(course.priceCourseOnly)} · Kits{" "}
                  {formatINR(basePrice - course.priceCourseOnly)} · Total {formatINR(finalPrice)}
                </p>
              </div>

              {/* Action Buttons */}
              <div className="mt-5 space-y-2.5">
                <button
                  type="button"
                  onClick={() => handleAddToCart(true)}
                  className="flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#B84B0B] px-5 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#C44D08] cursor-pointer"
                >
                  Review preview cart
                </button>
                <button
                  type="button"
                  onClick={() => handleAddToCart(false)}
                  className="flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-[#183D35] bg-white px-5 py-2.5 text-sm font-semibold text-[#183D35] transition-colors hover:bg-[#EAF0E9] cursor-pointer"
                >
                  <ShoppingCart className="h-4 w-4" aria-hidden="true" />
                  Add to Cart
                </button>
              </div>

              {/* Coupon / School Batch Code Box (UI Only) */}
              <form onSubmit={handleApplyCoupon} className="mt-5 border-t border-slate-100 pt-4">
                <label
                  htmlFor="detail-coupon"
                  className="flex items-center gap-1.5 text-xs font-semibold text-slate-700"
                >
                  <Tag className="h-3.5 w-3.5 text-[#183D35]" aria-hidden="true" />
                  Coupon or School Batch Code (UI Demo)
                </label>
                <div className="mt-2 flex gap-2">
                  <input
                    id="detail-coupon"
                    type="text"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value)}
                    placeholder="Try SCHOOL20 or STEM10"
                    className="min-h-10 min-w-0 flex-1 rounded-xl border border-slate-300 px-3 text-sm uppercase placeholder:normal-case focus:border-[#183D35] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="min-h-10 rounded-xl bg-slate-900 px-3.5 text-xs font-semibold text-white hover:bg-slate-800 cursor-pointer"
                  >
                    Apply
                  </button>
                </div>
                {couponFeedback && (
                  <p
                    role="status"
                    className={`mt-2 rounded-lg px-2.5 py-1.5 text-xs font-medium ${
                      couponFeedback.valid ? "bg-[#EAF3E9] text-[#246447]" : "bg-red-50 text-red-700"
                    }`}
                  >
                    {couponFeedback.message}
                  </p>
                )}
              </form>

              <ul className="mt-5 space-y-2 border-t border-slate-100 pt-4 text-xs text-slate-600">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#246447]" aria-hidden="true" />
                  <span>Preview course · enrollment not live</span>
                </li>
                <li className="flex items-center gap-2">
                  <Award className="h-4 w-4 shrink-0 text-[#183D35]" aria-hidden="true" />
                  <span>Preview certificate after required work and 70% on the final</span>
                </li>
              </ul>
            </div>
          </aside>
        </div>
      </section>

      {/* Main Course Body */}
      <section className={`${siteStyles.spacing} ${siteStyles.container}`}>
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="space-y-7 md:space-y-8 lg:col-span-12">
            {/* What you will build */}
            <div className={`${siteStyles.card} ${siteStyles.cardPadding}`}>
              <h2 className={`${siteStyles.cardHeading} text-slate-900`}>What You Will Build</h2>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {course.projectsBuilt.map((proj) => (
                  <div
                    key={proj}
                    className="flex items-start gap-2.5 rounded-xl bg-[#EAF0E9]/70 p-3.5 text-sm font-medium text-slate-800"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#C44D08]" aria-hidden="true" />
                    <span>{proj}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* What you will learn */}
            <div className={`${siteStyles.card} ${siteStyles.cardPadding}`}>
              <h2 className={`${siteStyles.cardHeading} text-slate-900`}>What You Will Learn</h2>
              <ul className="mt-4 space-y-2.5">
                {course.learningOutcomes.map((outcome) => (
                  <li key={outcome} className="flex items-start gap-2.5 text-sm text-slate-700 sm:text-base">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#246447]" aria-hidden="true" />
                    <span>{outcome}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Syllabus */}
            <div>
              <h2 className={`${siteStyles.cardHeading} mb-4 text-slate-900`}>
                Sample Curriculum &amp; Lessons
              </h2>
              <CurriculumAccordion course={course} />
            </div>

            <Recommendations course={info} />
            {/* Requirements & Who this is for */}
            <div className="grid gap-6 sm:grid-cols-2">
              <div className={`${siteStyles.card} ${siteStyles.cardPadding}`}>
                <h2 className={`${siteStyles.cardHeading} text-slate-900`}>Requirements</h2>
                <ul className="mt-3 space-y-2 text-sm text-slate-600">
                  {course.requirements.map((req) => (
                    <li key={req} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#183D35]" />
                      <span>{req}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className={`${siteStyles.card} ${siteStyles.cardPadding}`}>
                <h2 className={`${siteStyles.cardHeading} text-slate-900`}>Who This Course Is For</h2>
                <ul className="mt-3 space-y-2 text-sm text-slate-600">
                  {course.whoIsThisFor.map((who) => (
                    <li key={who} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B84B0B]" />
                      <span>{who}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Certificate Preview */}
            <div>
              <h2 className={`${siteStyles.cardHeading} mb-4 text-slate-900`}>Certificate of Completion</h2>
              <Assessment slug={course.slug} title={course.title} />
            </div>

            {/* Course FAQs */}
            {course.faqs.length > 0 && (
              <div>
                <h2 className={`${siteStyles.cardHeading} mb-4 text-slate-900`}>Course FAQs</h2>
                <Accordion
                  items={course.faqs.map((f, idx) => ({
                    id: `${course.id}-faq-${idx}`,
                    title: f.question,
                    content: <p>{f.answer}</p>,
                  }))}
                />
              </div>
            )}
          </div>
        </div>

        {/* Related Courses */}
        {relatedCourses.length > 0 && (
          <div className="mt-14 border-t border-slate-200 pt-10">
            <h2 className={`${siteStyles.cardHeading} text-slate-900`}>Related Courses</h2>
            <div className={`${siteStyles.grid} sm:grid-cols-2 lg:grid-cols-3`}>
              {relatedCourses.map((rel) => (
                <CourseCard key={rel.id} course={rel} />
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Mobile Sticky Bottom Bar */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-slate-200 bg-white/95 px-4 py-3 shadow-lg backdrop-blur-sm lg:hidden">
        <div className="mx-auto flex max-w-xl items-center justify-between gap-3">
          <div>
            <p className="text-[11px] font-medium text-slate-500">Sample total</p>
            <p className="font-heading text-lg font-bold text-[#183D35]">{formatINR(finalPrice)}</p>
          </div>
          <button
            type="button"
            onClick={() => handleAddToCart(true)}
            className="min-h-11 flex-1 max-w-52 rounded-xl bg-[#B84B0B] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#C44D08] cursor-pointer"
          >
            Review preview cart
          </button>
        </div>
      </div>
    </div>
  );
}
