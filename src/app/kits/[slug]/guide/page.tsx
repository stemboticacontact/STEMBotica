import {supportLink} from "@/lib/support";
import Link from "next/link";
import { notFound } from "next/navigation";
import { guides } from "@/data/catalogue";
import { kitGuides } from "@/data/kitGuides";
import { siteStyles } from "@/lib/siteStyles";
import { Components, Dependencies } from "@/components/kits/KitBundleCard";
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
  return { title: (await lookup(props)).name + " Guide" };
}
export default async function Guide(props: Params) {
  const kit = await lookup(props);
  const info = kitGuides[kit.id];
  const path = `/kits/${kit.slug}/`;
  const steps = [
    ["Identify the components", info?.identify],
    ["Assembly checks", info?.assembly ?? kit.instructions],
    ["Software setup", info?.software],
    ["Basic demonstration", info?.demo],
    ["Troubleshooting", info?.troubleshoot],
  ].filter(([, body]) => body);
  return (
    <article className="mx-auto max-w-3xl space-y-6 px-4 pt-6 pb-14 text-brand-primary sm:px-6">
      <Breadcrumb
        items={[{ label: "Kits", href: "/kits/" }, { label: kit.name, href: path }, { label: "Guide" }]}
      />
      <header>
        <p className={siteStyles.eyebrow + " text-[#a3420b]"}>Getting Started</p>
        <h1 className={siteStyles.pageTitle + " mt-2"}>{kit.name} Guide</h1>
        <p className={siteStyles.intro}>
          {kit.project} · {kit.outcome}
        </p>
      </header>
      {info?.safety && (
        <section className="rounded-2xl bg-brand-primary-light p-5">
          <h2 className={siteStyles.cardHeading}>Safety first</h2>
          <p className="mt-2">
            Work with adult supervision and low voltage only. Disconnect all power before changing
            connections. Check the manufacturer’s instructions for your exact board and voltage limits.{" "}
            {info.safety}
          </p>
        </section>
      )}
      <section className={siteStyles.card + " p-5"}>
        <h2 className={siteStyles.cardHeading}>Component checklist</h2>
        <Components kit={kit} />
        <Dependencies kit={kit} />
        {kit.equipment && (
          <p className="mt-4 text-sm">
            <strong>Also needed</strong> · {kit.equipment}
          </p>
        )}
      </section>
      {steps.map(([title, body], i) => (
        <section key={title}>
          <h2 className={siteStyles.cardHeading}>
            <span className="mr-3 text-[#a3420b]">{String(i + 1).padStart(2, "0")}</span>
            {title}
          </h2>
          <p className="mt-2 leading-relaxed text-slate-700">{body}</p>
        </section>
      ))}
      <section className="rounded-2xl bg-brand-primary p-5 text-white">
        <h2 className={siteStyles.cardHeading}>Need help?</h2>
        <p className="mt-2 text-sm">
          If the parts or labels differ, stop before connecting power. Include the kit name and board model
          when you contact us.
        </p>
        <Link
          className="mt-3 inline-flex min-h-11 items-center rounded-xl bg-brand-accent px-4 font-semibold text-slate-950"
          href={supportLink("kit",kit.slug)}
        >
          Contact support
        </Link>
      </section>
      <Link className="inline-block py-2 font-semibold underline" href={path}>
        Back to kit details
      </Link>
    </article>
  );
}
