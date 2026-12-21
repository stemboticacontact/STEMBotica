import Image from "@/components/ui/ProductImage";
import Link from "next/link";
import type { ReactNode } from "react";
import { LinkIndicator } from "@/components/ui/LinkIndicator";
import { CircuitBoard, Component, Laptop, Play } from "lucide-react";
import type { PublicCourse } from "@/data/catalogue";
import { release } from "@/data/release";
import { formatINR } from "@/lib/format";
import { hardwareLabels } from "@/lib/products";
import { siteStyles } from "@/lib/siteStyles";

export { hardwareLabels };

export const hardwareIcons = { none: Laptop, optional: Component, required: CircuitBoard };

type Props = {
  catalogueQuery: string;
  course: PublicCourse;
  horizontal: boolean;
  wishlistAction?: ReactNode;
  continueAction?: ReactNode;
};

export function CatalogueCard({ course, catalogueQuery, horizontal, wishlistAction, continueAction }: Props) {
  const HardwareIcon = hardwareIcons[course.hardware];
  const href = `/courses/${course.slug}/${catalogueQuery}`;
  const details = course.fullCourse;
  const count = details?.projectCount;
  const meta = [
    course.level,
    details?.duration && "Learning time: "+details.duration,
    count != null && `${count} ${count === 1 ? "project" : "projects"}`,
  ].filter(Boolean);
  const action =
    "flex min-h-11 items-center justify-center gap-1 whitespace-nowrap rounded-xl px-1 text-center text-xs min-[420px]:text-sm sm:text-xs md:text-sm lg:text-xs xl:text-sm font-semibold transition-colors";
  return (
    <article
      className={`${siteStyles.card} flex flex-col overflow-hidden text-[#183D35] transition-shadow hover:shadow-md ${horizontal ? "md:grid md:grid-cols-2 md:items-center" : ""}`}
    >
      <Link href={href} className="group block overflow-hidden bg-[#EAF0E9]" aria-label={course.title}>
        <Image
          src={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/${course.slug}-v2.webp`}
          width={800}
          height={500}
          alt={course.thumbnailLabel}
          className="aspect-[16/10] w-full object-cover motion-safe:transition-transform motion-safe:duration-300 motion-safe:ease-out motion-safe:group-hover:scale-[1.03]"
        />
      </Link>
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div className="flex items-center justify-between text-xs font-semibold text-[#526658]">
          {meta.join(" · ")}
          {wishlistAction}
        </div>
        <h3
          className={`mt-2 font-heading font-bold leading-snug ${horizontal ? "text-xl lg:text-2xl" : "text-lg"}`}
        >
          <Link className="hover:underline" href={href}>
            {course.title}
          </Link>
        </h3>
        <p className={siteStyles.cardBody}>{course.shortDescription}</p>
        <div className="mt-auto pt-5">
          <div className="space-y-1 border-t border-slate-100 pt-3 text-sm">
            <p className="flex items-center gap-2">
              <HardwareIcon size={16} strokeWidth={1.7} aria-hidden />
              {hardwareLabels[course.hardware]}
            </p>
            {release.certificates && details?.certificateEligible != null && (
              <p>{details.certificateEligible ? "Certificate available" : "No certificate"}</p>
            )}
            {release.pricing && course.publishedPrice != null && (
              <p className="font-semibold">Course {formatINR(course.publishedPrice)}</p>
            )}
          </div>
          <div className="mt-4 grid grid-cols-[1.2fr_1fr] gap-2">
            <Link
              href={href + "#overview"}
              className={action + " text-brand-green border border-[#aec5ba] hover:bg-[#EAF0E9]"}
            >
              <Play size={14} aria-hidden /> Course Overview
            </Link>
            {continueAction ?? (
              <Link href={href} className={action + " bg-[#ff7b21] text-[#182c26] hover:bg-[#ff923f]"}>
                View Course <LinkIndicator />
              </Link>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
