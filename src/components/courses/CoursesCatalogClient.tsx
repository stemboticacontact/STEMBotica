"use client";

import { useCatalogueReturn } from "@/components/ui/useCatalogueReturn";
import { Search, SlidersHorizontal } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { relevance, type PublicCourse } from "@/data/catalogue";
import { release } from "@/data/release";
import { siteStyles } from "@/lib/siteStyles";
import { catalogueKeys, filterKeys } from "./catalogueKeys";
import { CatalogueCard, hardwareLabels } from "./CatalogueCard";

const categoryOrder = ["Coding", "Electronics", "Robotics", "AI", "IoT", "STEM Basics"];
const topic = (name: string) => (name === "Arduino" ? "Electronics" : name);
const topics = (c: PublicCourse) => [c.category, ...(c.additionalCategories ?? [])].map(topic);
const control = "min-h-11 rounded-xl border border-[#cedbd3] bg-white px-3 text-sm text-[#183D35]";
const prices = { "under-1000": "Under ₹1,000", "1000-1500": "₹1,000 – ₹1,500", "over-1500": "Over ₹1,500" };

export function CoursesCatalogClient({ courses }: { courses: PublicCourse[] }) {
  const params = useSearchParams();
  return <CatalogueView courses={courses} query={params.toString()} />;
}

export function CatalogueView({ courses, query }: { courses: PublicCourse[]; query: string }) {
  const { open, setOpen, remember } = useCatalogueReturn("courses", query);
  const available = new Set(courses.flatMap(topics));
  const categories = categoryOrder.filter((name) => available.has(name));
  const dated = new Set(courses.map((c) => c.listedOn).filter(Boolean)).size > 1;
  const levels = Array.from(new Set(courses.map((c) => c.level)));
  const hardware = Array.from(new Set(courses.map((c) => c.hardware)));
  const priced = release.pricing && courses.some((c) => c.publishedPrice != null);
  const params = new URLSearchParams(query);
  if (params.get("category") === "Arduino") params.set("category", "Electronics");
  const catalogueQuery = catalogueKeys(params);
  const multiple = courses.length > 1;
  function selected(key: string, options: string[]) {
    const value = params.get(key) ?? "";
    return multiple && options.includes(value) ? value : "";
  }
  const category = selected("category", categories);
  const level = selected("level", levels);
  const kit = selected("hardware", hardware);
  const price = selected("price", priced ? Object.keys(prices) : []);
  const stage = selected(
    "stage",
    courses.flatMap((c) => c.learningStages),
  );
  const sort = selected("sort", [...(dated ? ["newest"] : []), ...(priced ? ["asc", "desc"] : [])]);
  const search = multiple ? (params.get("q") ?? "") : "";
  const count = [level, kit, price].filter(Boolean).length;
  function update(key?: string, value?: string) {
    const url = new URL(window.location.href);
    if (!key) {
      for (const name of filterKeys) url.searchParams.delete(name);
    } else if (value) url.searchParams.set(key, value);
    else url.searchParams.delete(key);
    window.history.replaceState(null, "", url);
  }
  const results = courses.filter((c) => {
    if (category && !topics(c).some((t) => t === category)) return false;
    if (stage && !c.learningStages.includes(stage)) return false;
    if ((level && c.level !== level) || (kit && c.hardware !== kit)) return false;
    if (price) {
      const amount = c.publishedPrice;
      if (amount == null) return false;
      if (
        (price === "under-1000" && amount >= 1000) ||
        (price === "1000-1500" && (amount < 1000 || amount > 1500)) ||
        (price === "over-1500" && amount <= 1500)
      )
        return false;
    }
    return (
      relevance(c, search) ||
      [...topics(c), ...(c.additionalCategories ?? [])].some((t) =>
        t.toLowerCase().includes(search.trim().toLowerCase()),
      )
    );
  });
  if (sort === "newest")
    results.sort((a, b) => b.listedOn.localeCompare(a.listedOn) || a.title.localeCompare(b.title, "en"));
  if (sort === "asc" || sort === "desc")
    results.sort((a, b) => {
      if (a.publishedPrice == null) return b.publishedPrice == null ? 0 : 1;
      if (b.publishedPrice == null) return -1;
      return (a.publishedPrice - b.publishedPrice) * (sort === "asc" ? 1 : -1);
    });
  return (
    <div className="text-[#183D35]">
      <div className="mb-5 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h1 className={siteStyles.pageTitle}>Explore Our Courses</h1>
          <p className={siteStyles.intro + " text-slate-600"}>
            Discover your interests, develop practical skills and build real-world projects.
          </p>
        </div>
        {multiple && (
          <div className="relative lg:w-72 lg:shrink-0">
            <Search aria-hidden className="absolute left-4 top-3.5 size-4 text-slate-500" />
            <input
              type="search"
              aria-label="Search courses"
              placeholder="Search courses"
              value={search}
              onChange={(e) => update("q", e.target.value)}
              className={control + " w-full pl-10 text-base lg:text-sm"}
              id="catalogue-search"
            />
          </div>
        )}
      </div>
      {multiple && (
        <>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-2">
              {categories.length > 1 &&
                ["", ...categories].map((topic) => (
                  <button
                    key={topic}
                    aria-pressed={category === topic}
                    onClick={() => update("category", topic)}
                    className="min-h-11 cursor-pointer rounded-full border border-[#cedbd3] bg-white px-3 text-sm font-medium hover:border-[#183D35] aria-pressed:border-[#183D35] aria-pressed:bg-[#183D35] aria-pressed:text-white"
                  >
                    {topic || "All"}
                  </button>
                ))}
            </div>
            <div className="flex flex-wrap gap-2">
              {(levels.length > 1 || hardware.length > 1 || priced) && (
                <button
                  aria-expanded={open}
                  aria-controls="catalogue-options"
                  onClick={() => setOpen(!open)}
                  className={
                    control +
                    " inline-flex cursor-pointer items-center gap-2 font-medium hover:border-[#183D35]"
                  }
                >
                  <SlidersHorizontal size={16} aria-hidden />
                  Filters{count > 0 && ` (${count})`}
                </button>
              )}
              {(priced || dated) && (
                <select
                  aria-label="Sort by"
                  value={sort}
                  onChange={(e) => update("sort", e.target.value)}
                  className={control}
                >
                  <option value="">Featured</option>
                  {dated && <option value="newest">Newest</option>}
                  {priced && (
                    <>
                      <option value="asc">Price ↑</option>
                      <option value="desc">Price ↓</option>
                    </>
                  )}
                </select>
              )}
            </div>
          </div>
          <div hidden={!open} id="catalogue-options">
            <div className="mt-4 flex flex-wrap gap-3">
              {levels.length > 1 && (
                <label className="grid flex-1 gap-1 text-sm">
                  Difficulty
                  <select className={control} value={level} onChange={(e) => update("level", e.target.value)}>
                    <option value="">All levels</option>
                    {levels.map((l) => (
                      <option key={l}>{l}</option>
                    ))}
                  </select>
                </label>
              )}
              {hardware.length > 1 && (
                <label className="grid flex-1 gap-1 text-sm">
                  Hardware
                  <select
                    className={control}
                    value={kit}
                    onChange={(e) => update("hardware", e.target.value)}
                  >
                    <option value="">All requirements</option>
                    {hardware.map((k) => (
                      <option key={k} value={k}>
                        {hardwareLabels[k]}
                      </option>
                    ))}
                  </select>
                </label>
              )}
              {priced && (
                <label className="grid flex-1 gap-1 text-sm">
                  Course price
                  <select className={control} value={price} onChange={(e) => update("price", e.target.value)}>
                    <option value="">Any price</option>
                    {Object.entries(prices).map(([k, v]) => (
                      <option key={k} value={k}>
                        {v}
                      </option>
                    ))}
                  </select>
                </label>
              )}
            </div>
          </div>
          <div className="my-2 flex min-h-11 flex-wrap items-center justify-between gap-2 text-sm">
            <p role="status">
              {results.length} {results.length === 1 ? "course" : "courses"}
              {stage && ` · ${stage}`}
            </p>
            {results.length > 0 && !!(count || category || search || stage || sort) && (
              <button className="min-h-11 cursor-pointer font-semibold underline" onClick={() => update()}>
                Clear Filters
              </button>
            )}
          </div>
        </>
      )}
      {!results.length ? (
        <div className="rounded-2xl border border-slate-200 bg-white px-5 py-10 text-center">
          <h2 className="text-lg font-bold">No courses found</h2>
          <p className="mt-2 text-sm text-slate-600">
            Try a shorter search or clear the filters to see all courses.
          </p>
          <button
            className="mt-4 min-h-11 rounded-xl bg-brand-primary px-5 text-sm font-semibold text-white"
            onClick={() => update()}
          >
            Clear Filters
          </button>
        </div>
      ) : (
        <div
          onClickCapture={remember}
          className={`grid gap-5 ${results.length === 1 ? "" : results.length === 2 ? "mx-auto max-w-4xl sm:grid-cols-2" : "sm:grid-cols-2 lg:grid-cols-3"}`}
        >
          <h2 className="sr-only">Course results</h2>
          {results.map((c) => (
            <CatalogueCard
              catalogueQuery={catalogueQuery}
              key={c.id}
              course={c}
              horizontal={results.length === 1}
            />
          ))}
        </div>
      )}
    </div>
  );
}
