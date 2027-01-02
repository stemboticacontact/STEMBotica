import { Suspense } from "react";
import { notFound } from "next/navigation";
import Image from "next/image";
import {supportLink} from "@/lib/support";
import Link from "next/link";
import QRCode from "qrcode";
import { ArrowRight, ChevronDown } from "lucide-react";
import { guides, matchingCourses } from "@/data/catalogue";
import { siteConfig } from "@/data/site";
import { kitGuides } from "@/data/kitGuides";
import { siteStyles } from "@/lib/siteStyles";
import { categories } from "@/lib/kitDisplay";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Components, Dependencies, KitBundleCard } from "@/components/kits/KitBundleCard";
import { BundlePicker, Gallery, KitTrail, PurchasePanel } from "@/components/kits/KitControls";

type Params = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return guides.map(({ slug }) => ({ slug }));
}
async function lookup({ params }: Params) {
  const { slug } = await params;
  const kit = guides.find((k) => k.slug === slug);
  if (!kit) notFound();
  return kit;
}
export async function generateMetadata(props: Params) {
  const kit = await lookup(props);
  return { title: kit.name, description: kit.description };
}
const heading = siteStyles.heading + " mb-4";
const box = siteStyles.card + " p-5 sm:p-6";
export default async function KitDetails(props: Params) {
  const kit = await lookup(props);
  const courses = matchingCourses(kit.id);
  const related = guides.filter((k) => kit.relatedKitIds.includes(k.id) && k.stockStatus !== "discontinued");
  const path = `/kits/${kit.slug}/guide/`;
  const qr = await QRCode.toDataURL(siteConfig.subdomainUrl + path, {
    margin: 4,
    scale: 7,
    errorCorrectionLevel: "M",
    color: { dark: "#183D35", light: "#ffffff" },
  });
  const info = kitGuides[kit.id];
  const faq = [
    ...(kit.faq ?? []),
    [
      "Does the kit include course access?",
      "No. A kit provides physical components. Course enrolment is separate and digital access is independent of delivery.",
    ],
    ...(courses.length
      ? [
          [
            "Can I use components I already own?",
            "Yes. Check that your parts match the specifications for your project. Buying a kit is optional.",
          ],
        ]
      : []),
    ...(kit.stockStatus !== "discontinued"
      ? [
          [
            "Can I request multiple kits?",
            "Use Request a Quote and include the number of kits and any classroom or gifting requirements.",
          ],
        ]
      : []),
  ];
  return (
    <div className={siteStyles.container + " pt-6 pb-12 text-brand-primary"}>
      <Suspense fallback={<Breadcrumb items={[{ label: "Kits", href: "/kits/" }, { label: kit.name }]} />}>
        <KitTrail name={kit.name} />
      </Suspense>
      <div className="grid items-start gap-6 md:grid-cols-2 lg:gap-12">
        <Gallery kit={kit} />
        <div className="min-w-0 space-y-4 lg:pt-3">
          <p className={siteStyles.eyebrow + " text-[#a3420b]"}>
            {[kit.productType, ...categories(kit), kit.level].filter(Boolean).join(" · ")}
          </p>
          <h1 className={siteStyles.pageTitle}>{kit.name}</h1>
          <p className="max-w-xl leading-relaxed text-slate-600">{kit.description}</p>
          <Dependencies kit={kit} />
          <div className={box}>
            <PurchasePanel kit={kit} />
            <p className="mt-4 text-sm text-slate-600">
              {kit.purchaseIndependently ? "No course enrolment required. " : ""}Kit purchases do not unlock
              course content.
            </p>
          </div>
          <BundlePicker kit={kit} />
          <Link className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold underline underline-offset-4" href={path}>
            Open kit guide <ArrowRight size={16} aria-hidden />
          </Link>
        </div>
      </div>
      <div className="mt-8 grid items-start gap-7 lg:grid-cols-[1.4fr_1fr] lg:gap-10">
        <div className="space-y-7">
          <section className="rounded-2xl bg-brand-primary-light p-5 sm:p-6">
            <h2 className={heading}>What You Can Build</h2>
            <h3 className="font-bold">{kit.project}</h3>
            <p className="mt-2">{kit.outcome}</p>
          </section>
          {!!kit.contents.length && (
            <section className={box}>
              <h2 className={heading}>What&apos;s Included</h2>
              <Components kit={kit} />
              <p className="mt-4 text-sm text-slate-600">
                Confirm the exact contents and quantities with STEMBotica before ordering.
              </p>
            </section>
          )}
          {kit.equipment && (
            <section>
              <h2 className={heading}>Additional Equipment</h2>
              <p>{kit.equipment}</p>
              <Dependencies kit={kit} />
            </section>
          )}
          {!!courses.length && (
            <section>
              <h2 className={heading}>Compatible Courses</h2>
              <p className="mb-3 text-sm text-slate-600">
                Use your own compatible components or choose this kit separately.
              </p>
              {courses.map((c) => (
                <Link
                  className="flex min-h-12 items-center justify-between gap-3 border-b border-brand-secondary py-3 font-semibold hover:underline"
                  key={c.id}
                  href={`/courses/${c.slug}/`}
                >
                  {c.title}
                  <ArrowRight size={17} aria-hidden />
                </Link>
              ))}
            </section>
          )}
        </div>
        <div className="space-y-7">
          <section className={box}>
            <h2 className={heading}>Getting Started</h2>
            <p className="text-sm leading-relaxed">
              {kit.instructions ??
                info?.identify ??
                "Check the component list and equipment requirements before assembly."}
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <Image
                src={qr}
                alt={"QR code for " + kit.name + " guide"}
                unoptimized
                width={150}
                height={150}
              />
              <div className="flex-1 basis-36 text-sm">
                <p>Scan for the public guide. No sign-in required.</p>
                <Link
                  className="mt-2 inline-flex min-h-11 items-center rounded-xl bg-brand-primary px-4 font-semibold text-white"
                  href={path}
                >
                  View Guide
                </Link>
                <a
                  download={kit.slug + "-qr.png"}
                  href={qr}
                  className="mt-2 block py-2 font-semibold underline"
                >
                  Download QR code
                </a>
              </div>
            </div>
          </section>
          <section>
            <h2 className={heading}>Delivery and Returns</h2>
            <p>{kit.delivery ?? "Contact us with your PIN code to confirm delivery options."}</p>
            <p className="mt-2">
              {kit.returns ?? "Please confirm the return terms before placing an order."}
            </p>
            <Link href={supportLink("kit",kit.slug)} className="inline-block py-3 font-semibold underline">
              Contact STEMBotica
            </Link>
          </section>
          <section>
            <h2 className={heading}>Frequently Asked Questions</h2>
            {faq.map(([q, a]) => (
              <details key={q} className="group border-b border-brand-secondary">
                <summary className="flex min-h-12 cursor-pointer items-center justify-between gap-3 py-3 font-semibold">
                  {q}
                  <ChevronDown size={16} aria-hidden className="shrink-0 group-open:rotate-180" />
                </summary>
                <p className="pb-4 text-sm leading-relaxed text-slate-600">{a}</p>
              </details>
            ))}
          </section>
        </div>
      </div>
      {!!related.length && (
        <section className="mt-10 border-t border-brand-secondary pt-8">
          <h2 className={heading}>Related Kits</h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((k) => (
              <KitBundleCard key={k.id} kit={k} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
