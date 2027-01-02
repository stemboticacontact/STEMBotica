import Image from "@/components/ui/ProductImage";
import Link from "next/link";
import { CalendarDays, ChartNoAxesColumn, Check, ChevronDown, LockKeyhole, Play } from "lucide-react";
import { catalogue, guides, type PublicCourse } from "@/data/catalogue";
import { outlines } from "@/data/courseOutlines";
import { homeFaqsData } from "@/data/faqs";
import { release } from "@/data/release";
import { mayOrder } from "@/lib/products";
import { formatINR } from "@/lib/format";
import { siteStyles } from "@/lib/siteStyles";
import { Certificate } from "../home/Certification";
import { CatalogueCard, hardwareLabels, hardwareIcons } from "./CatalogueCard";
import { BundlePicker } from "@/components/kits/KitControls";
import { Dependencies } from "@/components/kits/KitBundleCard";
import { CourseAccess, KitPurchase } from "./CourseAccess";

const base = process.env.NEXT_PUBLIC_BASE_PATH || "";
const heading = "mb-4 font-heading text-xl font-bold leading-tight text-brand-primary sm:text-2xl";
const panel = siteStyles.card + " overflow-hidden";
const summary =
  "flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 px-4 py-3 font-semibold sm:px-5";
const arrow = <ChevronDown size={18} aria-hidden className="shrink-0 group-open:rotate-180" />;

export function Introduction({ course: c }: { course: PublicCourse }) {
  const info = outlines[c.id];
  const full = c.fullCourse;
  const months = c.accessMonths ?? 12;
  const kits =
    c.hardware === "none"
      ? []
      : guides.filter((k) => [...c.compatibleKitIds, ...c.expansionKitIds].includes(k.id));
  const related = (info?.related ?? []).flatMap((id) =>
    catalogue.filter((item) => item.id === id && item.id !== c.id),
  );
  const Hardware = hardwareIcons[c.hardware];
  const faq = [...(info?.faq ?? [])];
  if (c.hardware !== "none")
    faq.push([
      "Do I need to buy the recommended kit?",
      "No. Use your own compatible parts. Enrolment covers all available virtual and hardware tutorials, whichever components you use.",
    ]);
  faq.push([
    "How long will I have access?",
    `You’ll have access for ${months} ${months === 1 ? "month" : "months"} from enrolment.`,
  ]);
  const language = homeFaqsData.find((f) => f.id === "faq-6");
  if (language) faq.push([language.question, language.answer]);
  const tools = [
    ["Prerequisites", c.prerequisites],
    ["Device", c.deviceRequirements + " for the overview. Use a computer for programming."],
    ["Software", info?.software],
    ["Simulation", info?.simulation],
    ["Hardware", c.hardwareExplanation],
  ];
  return (
    <div className={siteStyles.container + " pb-12 text-brand-primary"}>
      <div className="flex flex-col gap-6 lg:grid lg:grid-cols-[minmax(0,1.6fr)_minmax(22rem,1fr)] lg:grid-rows-[auto_1fr] lg:gap-x-10 lg:gap-y-8 xl:gap-x-14">
        <header className="pt-2 lg:pt-4">
          <p className={siteStyles.eyebrow + " text-[#a3420b]"}>
            {c.category === "Arduino" ? "Electronics" : c.category}
          </p>
          <h1 className="mt-2 font-heading text-3xl font-bold leading-tight text-balance sm:text-4xl xl:text-[2.65rem]">
            {c.title}
          </h1>
          <p className="mt-3 max-w-xl leading-relaxed text-slate-600 sm:text-lg">{c.shortDescription}</p>
          <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-3 border-t border-brand-primary/15 pt-4 text-sm font-medium">
            <li className="flex items-center gap-2">
              <ChartNoAxesColumn size={18} aria-hidden />
              {c.level}
            </li>
            <li className="flex items-center gap-2">
              <Hardware size={18} aria-hidden />
              {hardwareLabels[c.hardware]}
            </li>
            <li className="flex items-center gap-2">
              <CalendarDays size={18} aria-hidden />
              Access validity: {months} {months===1?"month":"months"}
            </li>
            {full?.duration && <li>Learning time: {full.duration}</li>}
            {full?.lessonCount != null && <li>{full.lessonCount} lessons</li>}
            {full?.projectCount != null && <li>{full.projectCount} projects</li>}
            {release.certificates && full?.certificateEligible != null && (
              <li>{full.certificateEligible ? "Certificate available" : "No certificate"}</li>
            )}
          </ul>
        </header>
        <CourseAccess slug={c.slug} id={c.id} price={c.publishedPrice}>
          <div id="overview" className="bg-brand-primary text-white">
            <h2 className="flex items-center gap-2 px-5 py-3 text-base font-semibold">
              <Play size={15} aria-hidden />
              Course Overview
            </h2>
            <video
              controls
              playsInline
              preload="metadata"
              aria-label={c.title + " course overview"}
              className="aspect-video w-full bg-black object-cover"
              poster={`${base}/images/${c.slug}-v2.webp`}
              src={`${base}/videos/${c.slug}.mp4`}
            />
          </div>
        </CourseAccess>
        <div className="min-w-0 space-y-8 text-sm leading-relaxed sm:space-y-10 sm:text-base lg:col-start-1 lg:row-start-2">
          {!!info?.outcomes.length && (
            <section className="rounded-2xl bg-[#e7efe5] p-5 sm:p-6">
              <h2 className={heading}>What You&apos;ll Learn</h2>
              <ul className="space-y-3">
                {info.outcomes.map((line) => (
                  <li className="flex items-start gap-3" key={line}>
                    <Check
                      size={18}
                      strokeWidth={2.5}
                      aria-hidden
                      className="mt-1 shrink-0 text-brand-green"
                    />
                    {line}
                  </li>
                ))}
              </ul>
            </section>
          )}
          {!!info?.projects.length && (
            <section>
              <h2 className={heading}>Projects You&apos;ll Build</h2>
              <div className="grid gap-4">
                {info.projects.map((project) => (
                  <article key={project.title} className={panel + " grid sm:grid-cols-[40%_1fr]"}>
                    <Image
                      src={base + "/images/" + (project.image ?? c.slug + "-v2.webp")}
                      alt={c.thumbnailLabel}
                      width={800}
                      height={500}
                      className="h-full w-full object-cover"
                    />
                    <div className="self-center p-5">
                      <h3 className="text-lg font-semibold">{project.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600">{project.description}</p>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          )}
          {!!info?.modules.length && (
            <section id="curriculum">
              <h2 className={heading}>Course Curriculum</h2>
              <p className="mb-4 text-sm text-slate-600">
                {!full?.lessonCount && "Selected lessons from the course overview. "}Enrolment is required to
                access lessons and resources.
              </p>
              <div className={panel + " divide-y divide-slate-200"}>
                {info.modules.map((m, i) => (
                  <details key={m.title} className="group">
                    <summary className={summary}>
                      <span className="flex gap-3">
                        <span className="text-[#aa460e]">{String(i + 1).padStart(2, "0")}</span>
                        {m.title}
                      </span>
                      {arrow}
                    </summary>
                    <ul className="space-y-3 bg-[#f5f8f5] p-4 text-sm">
                      {m.lessons.map((l) => (
                        <li key={l.title} className="flex items-start gap-3">
                          <LockKeyhole size={16} className="mt-1 shrink-0" aria-hidden />
                          <div>
                            <span className="sr-only">Enrolment required. </span>
                            {l.title}
                            <p className="text-xs text-slate-600">
                              {[l.type, l.duration].filter(Boolean).join(" · ")}
                            </p>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </details>
                ))}
              </div>
            </section>
          )}
          <section>
            <h2 className={heading}>Tools and Requirements</h2>
            <dl className="space-y-3">
              {tools.map(
                ([label, value]) =>
                  value && (
                    <div key={label} className="grid gap-1 sm:grid-cols-[9rem_1fr]">
                      <dt className="font-semibold">{label}</dt>
                      <dd className="text-slate-600">{value}</dd>
                    </div>
                  ),
              )}
            </dl>
            {!!c.requiredComponents.length && (
              <details className="group mt-4 rounded-xl border border-brand-secondary">
                <summary className={summary}>Components for the physical build{arrow}</summary>
                <ul className="list-disc space-y-1 px-9 pb-4 text-sm">
                  {c.requiredComponents.map((part) => (
                    <li key={part}>{part}</li>
                  ))}
                </ul>
              </details>
            )}
          </section>
          {!!kits.length && (
            <section>
              <h2 className={heading}>
                {kits.length === 1 && c.recommendedKitIds.includes(kits[0].id)
                  ? "Recommended Course Kit"
                  : "Compatible Kits"}
              </h2>
              <p className="mb-4 text-slate-600">
                Use compatible parts you already own or choose a kit separately. Both learning methods are
                included wherever available.
              </p>
              {kits.map((k) => (
                <article key={k.id} className={panel + " grid gap-4 p-4 sm:grid-cols-[35%_1fr] sm:p-5"}>
                  <Image
                    src={base + "/images/" + k.image}
                    alt={k.project + " project illustration"}
                    width={800}
                    height={500}
                    className="w-full rounded-xl"
                  />
                  <div>
                    <h3 className="font-bold">{k.name}</h3>
                    {release.pricing && k.publishedPrice != null && <p>{formatINR(k.publishedPrice)}</p>}
                    <p className="my-3 text-sm">{k.description}</p>
                    <Dependencies kit={k} />
                    <BundlePicker kit={k} courseId={c.id} />
                    <div className="flex flex-wrap gap-2">
                      <Link
                        className="inline-flex min-h-11 items-center rounded-xl bg-brand-primary px-5 text-sm font-semibold text-white hover:bg-brand-primary-dark"
                        href={`/kits/${k.slug}/`}
                      >
                        View Kit
                      </Link>
                      {mayOrder(k, false) && <KitPurchase id={k.id} price={k.publishedPrice} />}
                    </div>
                  </div>
                </article>
              ))}
            </section>
          )}
          {release.certificates && full?.certificateEligible && full.certificateRequirements && (
            <section>
              <h2 className={heading}>Certificate of Completion</h2>
              <p className="mb-4">{full.certificateRequirements}</p>
              <Certificate course={c.title} />
            </section>
          )}
          <section>
            <h2 className={heading}>Frequently Asked Questions</h2>
            <div className={panel + " divide-y divide-slate-200"}>
              {faq.map(([q, a]) => (
                <details key={q} className="group">
                  <summary className={summary}>
                    {q}
                    {arrow}
                  </summary>
                  <p className="px-5 pb-5 text-slate-600">{a}</p>
                </details>
              ))}
            </div>
          </section>
        </div>
      </div>
      {!!related.length && (
        <section className="mt-10 border-t border-brand-secondary pt-8">
          <h2 className={heading}>Related Courses</h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <CatalogueCard key={item.id} course={item} horizontal={false} catalogueQuery="" />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
