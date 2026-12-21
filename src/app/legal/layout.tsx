import Link from "next/link";

export default function Policies({ children }: { children: React.ReactNode }) {
  return (
    <div className="[&_article]:max-w-3xl [&_article]:pt-6 [&_h1]:text-brand-primary [&_h2]:text-brand-primary [&_section]:border-t [&_section]:border-brand-secondary/50 [&_section]:pt-5 [&_section_p]:leading-relaxed">
      {children}
      <nav
        aria-label="Policy navigation"
        className="mx-auto flex max-w-3xl flex-wrap gap-x-6 border-t border-brand-secondary px-4 py-5 text-sm font-semibold text-brand-primary sm:px-6 lg:px-8"
      >
        {Object.entries({
          terms: "Terms & Conditions",
          privacy: "Privacy Policy",
          refund: "Refund & Kit Return Policy",
        }).map(([slug, title]) => (
          <Link
            key={slug}
            href={"/legal/" + slug + "/"}
            className="inline-flex min-h-11 items-center hover:underline"
          >
            {title}
          </Link>
        ))}
      </nav>
    </div>
  );
}
