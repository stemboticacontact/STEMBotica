"use client";
import { useCatalogueReturn } from "@/components/ui/useCatalogueReturn";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Search, SlidersHorizontal } from "lucide-react";
import { guides, matchingCourses } from "@/data/catalogue";
import { release } from "@/data/release";
import { categories, stockLabels } from "@/lib/kitDisplay";
import { siteStyles } from "@/lib/siteStyles";
import { KitBundleCard } from "./KitBundleCard";

const unique = (items: string[]) => Array.from(new Set(items));
const topics = unique(guides.flatMap(categories));
const types = unique(guides.map((k) => k.productType));
const priced = release.pricing && guides.some((k) => k.publishedPrice != null);
const options: Record<string, string[]> = {
  type: types,
  technology: unique(guides.flatMap((k) => k.technologies ?? [])),
  difficulty: unique(guides.flatMap((k) => (k.level ? [k.level] : []))),
  course: unique(guides.flatMap((k) => matchingCourses(k.id).map((c) => c.title))),
  availability: unique(guides.map((k) => stockLabels[k.stockStatus])),
};
const labels: Record<string, string> = {
  type: "Kit type",
  technology: "Technology",
  difficulty: "Difficulty",
  course: "Compatible course",
  availability: "Availability",
};
const filters = Object.entries(options).filter(([, values]) => values.length > 1);
const control = "min-h-11 rounded-xl border border-[#cedbd3] bg-white px-3 text-sm text-brand-primary";

export function Guides() {
  const params = useSearchParams();
  const query = new URLSearchParams();
  for (const key of ["q", "category", ...Object.keys(options), "max", "sort"]) {
    const value = params.get(key);
    if (value) query.set(key, value);
  }
  return <GuideList query={query.toString()} />;
}
export function GuideList({ query }: { query: string }) {
  const { open, setOpen, remember } = useCatalogueReturn("kits", query);
  const params = new URLSearchParams(query);
  const value = (key: string) => params.get(key) ?? "";
  const legacy = value("category");
  const category = topics.includes(legacy) ? legacy : "";
  const selected = (key: string) =>
    key === "type" && types.some((t) => t === legacy)
      ? legacy
      : options[key].includes(value(key))
        ? value(key)
        : "";
  const limit = priced && value("max") && Number(value("max")) >= 0 ? value("max") : "";
  const sort = value("sort") === "name" ? "name" : "";
  const count = filters.filter(([key]) => selected(key)).length + Number(!!limit);
  function update(key?: string, v?: string) {
    const url = new URL(location.href);
    if (!key) url.search = "";
    else {
      if (key === "type" && types.some((t) => t === legacy)) url.searchParams.delete("category");
      if (v) url.searchParams.set(key, v);
      else url.searchParams.delete(key);
    }
    window.history.replaceState(null, "", url);
  }
  const results = guides.filter((k) => {
    const courses = matchingCourses(k.id).map((c) => c.title);
    const fields = [
      k.name,
      k.description,
      ...categories(k),
      k.project,
      k.productType,
      k.level,
      ...(k.technologies ?? []),
      ...k.contents,
      ...courses,
    ]
      .join(" ")
      .toLowerCase();
    return (
      value("q")
        .toLowerCase()
        .trim()
        .split(/\s+/)
        .every((word) => fields.includes(word)) &&
      (!category || categories(k).includes(category)) &&
      (!selected("type") || selected("type") === k.productType) &&
      (!selected("technology") || k.technologies?.includes(selected("technology"))) &&
      (!selected("difficulty") || selected("difficulty") === k.level) &&
      (!selected("course") || courses.includes(selected("course"))) &&
      (!selected("availability") || stockLabels[k.stockStatus] === selected("availability")) &&
      (!limit || (k.publishedPrice != null && k.publishedPrice <= Number(limit)))
    );
  });
  if (sort) results.sort((a, b) => a.name.localeCompare(b.name, "en"));
  return (
    <div className="text-brand-primary">
      <div className="mb-5 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h1 className={siteStyles.pageTitle}>Explore Our STEM Kits</h1>
          <p className={siteStyles.intro + " text-slate-600"}>
            Build, experiment and bring your ideas to life with hands-on STEM kits.
          </p>
        </div>
        <div className="relative lg:w-72 lg:shrink-0">
          <Search className="pointer-events-none absolute left-4 top-3.5 size-4 text-slate-500" aria-hidden />
          <input
            type="search"
            aria-label="Search kits"
            placeholder="Search kits"
            className={control + " w-full pl-10 text-base lg:text-sm"}
            value={value("q")}
            onChange={(e) => update("q", e.target.value)}
          />
        </div>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        {topics.length > 1 && (
          <div className="flex flex-wrap gap-2">
            {["", ...topics].map((t) => (
              <button
                key={t}
                aria-pressed={category === t}
                onClick={() => update("category", t)}
                className="min-h-11 cursor-pointer rounded-full border border-[#cedbd3] bg-white px-3 text-sm font-medium hover:border-brand-primary aria-pressed:border-brand-primary aria-pressed:bg-brand-primary aria-pressed:text-white"
              >
                {t || "All"}
              </button>
            ))}
          </div>
        )}
        <div className="flex flex-wrap gap-2">
          {(!!filters.length || priced) && (
            <button
              className={
                control +
                " inline-flex cursor-pointer items-center gap-2 font-medium hover:border-brand-primary"
              }
              onClick={() => setOpen(!open)}
              aria-controls="kit-filters"
              aria-expanded={open}
            >
              <SlidersHorizontal size={16} aria-hidden />
              Filters{count > 0 && ` (${count})`}
            </button>
          )}
          {guides.length > 1 && (
            <select
              aria-label="Sort by"
              className={control}
              value={sort}
              onChange={(e) => update("sort", e.target.value)}
            >
              <option value="">Featured</option>
              <option value="name">Name A–Z</option>
            </select>
          )}
        </div>
      </div>
      <div id="kit-filters" hidden={!open}>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {filters.map(([key, items]) => (
            <label className="grid min-w-0 gap-1 text-sm" key={key}>
              {labels[key]}
              <select
                className={control + " min-w-0 w-full"}
                value={selected(key)}
                onChange={(e) => update(key, e.target.value)}
              >
                <option value="">All</option>
                {items.map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
            </label>
          ))}
          {priced && (
            <label className="grid gap-1 text-sm">
              Maximum kit price (₹)
              <input
                type="number"
                min="0"
                className={control}
                value={limit}
                onChange={(e) => update("max", e.target.value)}
              />
            </label>
          )}
        </div>
      </div>
      <div className="my-2 flex min-h-11 flex-wrap items-center justify-between gap-2 text-sm">
        <p role="status">
          {results.length} {results.length === 1 ? "kit" : "kits"}
        </p>
        {results.length > 0 && !!(count || sort || legacy || value("q")) && (
          <button className="min-h-11 cursor-pointer font-semibold underline" onClick={() => update()}>
            Clear Filters
          </button>
        )}
      </div>
      {results.length ? (
        <div
          onClickCapture={remember}
          className={`grid gap-5 ${results.length === 1 ? "" : results.length === 2 ? "mx-auto max-w-4xl sm:grid-cols-2" : "sm:grid-cols-2 lg:grid-cols-3"}`}
        >
          <h2 className="sr-only">Kit results</h2>
          {results.map((k) => (
            <KitBundleCard key={k.id} kit={k} query={query} horizontal={results.length === 1} />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-slate-200 bg-white px-5 py-10 text-center">
          <h2 className="text-lg font-bold">No kits found</h2>
          <p className="mt-2 text-sm text-slate-600">
            Try a shorter search or clear the filters to see all kits.
          </p>
          <button
            className="mt-4 min-h-11 rounded-xl bg-brand-primary px-5 text-sm font-semibold text-white"
            onClick={() => update()}
          >
            Clear Filters
          </button>
        </div>
      )}
      <Link
        href="/for-schools/#school-enquiry"
        className="mt-8 inline-flex min-h-11 items-center font-semibold underline"
      >
        Need bulk kits for a school?
      </Link>
    </div>
  );
}
