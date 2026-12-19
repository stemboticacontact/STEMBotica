"use client";

import { siteStyles } from "@/lib/siteStyles";
import React, { useEffect, useMemo, useState } from "react";
import { RotateCcw, Search, SlidersHorizontal } from "lucide-react";
import type { CourseCategory, CourseLevel } from "@/data/courses";
import { useSearchParams } from "next/navigation";
import { recommended,relevance, type PublicCourse } from "@/data/catalogue";
import { release } from "@/data/release";
import { CourseCard } from "./CourseCard";

const CATEGORIES: ("All" | CourseCategory)[] = [
  "All",
  "Robotics",
  "IoT",
  "Arduino",
  "Coding",
  "AI",
  "STEM Basics",
];

const LEVELS: ("All" | CourseLevel)[] = ["All", "Beginner", "Intermediate", "Advanced"];


type KitFilter = "all" | "none" | "optional" | "required";
type PriceFilter = "all" | "under-1000" | "1000-1500" | "kit-under-3000";
type SortOption = "featured" | "price-asc" | "price-desc" | "projects-desc";

export function CoursesCatalogClient({
  courses,
  initialQuery = "",
}: {
  courses: PublicCourse[];
  initialQuery?: string;
}) {
  const [search, setSearch] = useState(initialQuery);
  const [category, setCategory] = useState<"All" | CourseCategory>("All");
  const [level, setLevel] = useState<"All" | CourseLevel>("All");
  const [kitFilter, setKitFilter] = useState<KitFilter>("all");
  const [priceFilter, setPriceFilter] = useState<PriceFilter>("all");
  const [sortBy, setSortBy] = useState<SortOption>("featured");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const params = useSearchParams();
  const [stage,setStage] = useState("");
  useEffect(() => {
    setLevel(LEVELS.find(l=>l===params.get("level"))??"All");
    setKitFilter("all");
    setStage(params.get("stage")??"");
    setSearch(params.get("q") ?? initialQuery);
    setCategory(CATEGORIES.find(item => item === params.get("category")) ?? "All");
  }, [initialQuery, params]);

  const resetFilters = () => {
    setStage("");
    setSearch("");
    setCategory("All");
    setLevel("All");
    setKitFilter("all");
    setPriceFilter("all");
    setSortBy("featured");
  };

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();

    const list = courses.filter((c) => {
      if (stage && !c.learningStages.includes(stage)) return false;
      if (!relevance(c,q)) return false;
      if (category !== "All" && c.category !== category) return false;
      if (level !== "All" && c.level !== level) return false;

      if (kitFilter !== "all" && kitFilter !== c.hardware) return false;

      if (priceFilter === "under-1000" && (c.publishedPrice ?? Infinity) >= 1000) return false;
      if (
        priceFilter === "1000-1500" &&
        ((c.publishedPrice ?? Infinity) < 1000 || (c.publishedPrice ?? Infinity) > 1500)
      ) {
        return false;
      }
      if (
        priceFilter === "kit-under-3000" &&
        !recommended(c).some(k=>k.publishedPrice!=null && c.publishedPrice!=null && k.publishedPrice+c.publishedPrice<3000)
      ) {
        return false;
      }

      return true;
    });

    const sorted = [...list];
    if (sortBy === "price-asc") {
      sorted.sort((a, b) => (a.publishedPrice ?? Infinity) - (b.publishedPrice ?? Infinity));
    } else if (sortBy === "price-desc") {
      sorted.sort((a, b) => (b.publishedPrice ?? Infinity) - (a.publishedPrice ?? Infinity));
    } else if (sortBy === "projects-desc") {
      sorted.sort((a, b) => b.projectCount - a.projectCount);
    }
    return sorted;
  }, [stage, courses, search, category, level, kitFilter, priceFilter, sortBy]);

  const advancedFilterCount = [level !== "All", kitFilter !== "all", priceFilter !== "all"].filter(Boolean).length;
  const hasActiveFilters =
    stage || search.trim() !== "" ||
    category !== "All" ||
    advancedFilterCount > 0;

  return (
    <div className="space-y-6">
      {stage && <p>Learning stage · <strong>{stage}</strong></p>}
      {params.has("free") && <p>Free introductory lessons</p>}
      {/* Search + Category Pills + Sort Bar */}
      <div className={`${siteStyles.card} p-4 sm:p-5`}>
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="relative flex-1">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <label htmlFor="course-search" className="sr-only">
              Search courses
            </label>
            <input
              id="course-search"
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by topic, or project (e.g. Arduino, IoT, Python)..."
              className="min-h-11 w-full rounded-xl border border-slate-300 bg-slate-50 pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#183D35] focus:bg-white"
            />
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setMobileFiltersOpen((prev) => !prev)}
              aria-expanded={mobileFiltersOpen}
              aria-controls="advanced-course-filters"
              className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-slate-300 bg-white px-3.5 text-sm font-medium text-slate-700 hover:bg-slate-50 md:hidden cursor-pointer"
            >
              <SlidersHorizontal className="h-4 w-4 text-[#183D35]" />
              <span>Filters{advancedFilterCount > 0 && ` (${advancedFilterCount})`}</span>
            </button>

            <label htmlFor="course-sort" className="sr-only">
              Sort courses
            </label>
            <select
              id="course-sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="min-h-11 min-w-0 rounded-xl border border-slate-300 bg-white px-3 text-sm font-medium text-slate-700 focus:border-[#183D35]"
            >
              <option value="featured">Sort: Featured</option>
              {release.pricing && <><option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option></>}
              <option value="projects-desc">Most Projects</option>
            </select>
          </div>
        </div>

        {/* Category Pills */}
        <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Filter by category">
          {CATEGORIES.filter(cat=>cat==="All" || courses.some(c=>c.category===cat)).map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                aria-pressed={active}
                className={`min-h-9 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer sm:text-sm ${
                  active
                    ? "bg-[#183D35] text-white"
                    : "bg-slate-100 text-slate-700 hover:bg-[#EAF0E9] hover:text-[#183D35]"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Secondary Filters (always visible on md+, collapsible on mobile) */}
        <div
          id="advanced-course-filters"
          className={`mt-4 grid gap-3 border-t border-slate-100 pt-4 sm:grid-cols-2 lg:grid-cols-3 ${
            mobileFiltersOpen ? "grid" : "hidden md:grid"
          }`}
        >
          <div>
            <label htmlFor="filter-level" className="block text-xs font-semibold text-slate-600">
              Level
            </label>
            <select
              id="filter-level"
              value={level}
              onChange={(e) => setLevel(e.target.value as "All" | CourseLevel)}
              className="mt-1 min-h-10 w-full rounded-xl border border-slate-300 bg-white px-3 text-sm text-slate-800"
            >
              {LEVELS.filter(lvl=>lvl==="All" || courses.some(c=>c.level===lvl)).map((lvl) => (
                <option key={lvl} value={lvl}>
                  {lvl === "All" ? "All Levels" : lvl}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="filter-kit" className="block text-xs font-semibold text-slate-600">
              Project hardware
            </label>
            <select
              id="filter-kit"
              value={kitFilter}
              onChange={(e) => setKitFilter(e.target.value as KitFilter)}
              className="mt-1 min-h-10 w-full rounded-xl border border-slate-300 bg-white px-3 text-sm text-slate-800"
            >
              <option value="all">All requirements</option>
              <option value="optional">Kit Optional</option>
              <option value="required">Hardware Required</option>
              <option value="none">No Kit Required</option>
            </select>
          </div>

          {release.pricing && <div>
            <label htmlFor="filter-price" className="block text-xs font-semibold text-slate-600">
              Price Range
            </label>
            <select
              id="filter-price"
              value={priceFilter}
              onChange={(e) => setPriceFilter(e.target.value as PriceFilter)}
              className="mt-1 min-h-10 w-full rounded-xl border border-slate-300 bg-white px-3 text-sm text-slate-800"
            >
              <option value="all">Any Price</option>
              <option value="under-1000">Course under ₹1,000</option>
              <option value="1000-1500">Course ₹1,000 – ₹1,500</option>
              <option value="kit-under-3000">Course + Kit under ₹3,000</option>
            </select>
          </div>}
        </div>
      </div>

      {/* Results Count & Reset */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-sm text-slate-600">
        <p role="status">
          Showing <span className="font-semibold text-slate-900">{filtered.length}</span> of{" "}
          {courses.length} courses
        </p>
        {hasActiveFilters && (
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex min-h-11 items-center gap-1.5 font-semibold text-[#183D35] hover:text-[#C44D08] cursor-pointer"
          >
            <RotateCcw className="h-4 w-4" />
            Clear all filters
          </button>
        )}
      </div>

      {/* Courses Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-10 text-center">
          <p className="font-heading text-lg font-bold text-slate-900">
            No courses match these filters
          </p>
          <p className="mt-1 text-sm text-slate-600">
            Try resetting a filter or searching for Arduino, Robotics, IoT, Python, or AI.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-4 inline-flex min-h-10 items-center justify-center rounded-xl bg-[#183D35] px-4 py-2 text-sm font-semibold text-white hover:bg-[#102D27] cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      )}
    </div>
  );
}
