import { notFound } from "next/navigation";
import Link from "next/link";
import { guides, matchingCourses } from "@/data/catalogue";
import { Components, KitAction, KitImage } from "@/components/kits/KitBundleCard";
import { siteStyles } from "@/lib/siteStyles";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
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
export default async function KitDetails(props: Params) {
  const kit = await lookup(props);
  const courses = matchingCourses(kit.id);
  return (
    <section className={siteStyles.container + " py-8"}>
      <Breadcrumb items={[{ label: "Kits", href: "/kits" }, { label: kit.name }]} />
      <div className="grid items-start gap-7 md:grid-cols-2">
        <div>
          <KitImage kit={kit} />
          <p className="mt-2 text-sm">Project example · {kit.project}</p>
        </div>
        <div className="space-y-4">
          <p className={siteStyles.eyebrow + " text-brand-green"}>
            {kit.productType} · {kit.category}
          </p>
          <h1 className={siteStyles.pageTitle}>{kit.name}</h1>
          <p>
            {kit.description} {kit.outcome}
          </p>
          <div className={siteStyles.card + " p-4"}>
            <h2 className={siteStyles.cardHeading}>Component guide</h2>
            <Components kit={kit} />
          </div>
          <p>
            <strong>Additional equipment</strong> · {kit.equipment}
          </p>
          {kit.instructions && <p>{kit.instructions}</p>}
          {kit.requiredBaseKitIds.map((id) => (
            <p key={id}>Required separately · {guides.find((k) => k.id === id)?.name}</p>
          ))}
          {kit.purchaseIndependently && (
            <p>No course enrolment is needed for this kit. A kit alone does not enrol you in a course.</p>
          )}
          <p className="text-sm">Contact us to confirm contents, availability and delivery options.</p>
          <KitAction kit={kit} />
          {courses.length > 0 && (
            <div className="border-t border-slate-200 pt-4">
              <h2 className={siteStyles.cardHeading}>Compatible Courses</h2>
              {courses.map((c) => (
                <Link
                  key={c.id}
                  className="block py-2 font-semibold text-brand-green underline"
                  href={`/courses/${c.slug}`}
                >
                  {c.title}
                  {c.recommendedKitIds.includes(kit.id) ? " · Recommended" : ""}
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
