"use client";

import React, { useEffect, useMemo, useState } from "react";
import { RotateCcw, Search, SlidersHorizontal } from "lucide-react";
import type { CourseCategory, CourseItem, CourseLevel } from "@/data/courses";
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

const CLASS_RANGES = ["All", "Class 4-6", "Class 6-9", "Class 8-12", "Class 4-12"] as const;

type KitFilter = "all" | "with-kit" | "without-kit";
type PriceFilter = "all" | "under-1000" | "1000-1500" | "kit-under-3000";
type SortOption = "featured" | "price-asc" | "price-desc" | "projects-desc";

export function CoursesCatalogClient({
  courses,
  initialQuery = "",
}: {
  courses: CourseItem[];
  initialQuery?: string;
}) {
  const [search, setSearch] = useState(initialQuery);
  const [category, setCategory] = useState<"All" | CourseCategory>("All");
  const [level, setLevel] = useState<"All" | CourseLevel>("All");
  const [classRange, setClassRange] = useState<string>("All");
  const [kitFilter, setKitFilter] = useState<KitFilter>("all");
  const [priceFilter, setPriceFilter] = useState<PriceFilter>("all");
  const [sortBy, setSortBy] = useState<SortOption>("featured");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setSearch(params.get("q") ?? initialQuery);
    const value = params.get("class");
    if (value && CLASS_RANGES.some(range => range === value)) setClassRange(value);
  }, [initialQuery]);

  const resetFilters = () => {
    setSearch("");
    setCategory("All");
    setLevel("All");
    setClassRange("All");
    setKitFilter("all");
    setPriceFilter("all");
    setSortBy("featured");
  };

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();

    const list = courses.filter((c) => {
      if (q) {
        const matchesQuery =
          c.title.toLowerCase().includes(q) ||
          c.shortDescription.toLowerCase().includes(q) ||
          c.category.toLowerCase().includes(q) ||
          c.classRange.toLowerCase().includes(q);
        if (!matchesQuery) return false;
      }

      if (category !== "All" && c.category !== category) return false;
      if (level !== "All" && c.level !== level) return false;
      if (classRange !== "All" && c.classRange !== classRange) return false;

      if (kitFilter === "with-kit" && !c.hasKit) return false;
      if (kitFilter === "without-kit" && c.hasKit) return false;

      if (priceFilter === "under-1000" && c.priceCourseOnly >= 1000) return false;
      if (
        priceFilter === "1000-1500" &&
        (c.priceCourseOnly < 1000 || c.priceCourseOnly > 1500)
      ) {
        return false;
      }
      if (
        priceFilter === "kit-under-3000" &&
        (c.priceCoursePlusKit === null || c.priceCoursePlusKit >= 3000)
      ) {
        return false;
      }

      return true;
    });

    const sorted = [...list];
    if (sortBy === "price-asc") {
      sorted.sort((a, b) => a.priceCourseOnly - b.priceCourseOnly);
    } else if (sortBy === "price-desc") {
      sorted.sort((a, b) => b.priceCourseOnly - a.priceCourseOnly);
    } else if (sortBy === "projects-desc") {
      sorted.sort((a, b) => b.projectCount - a.projectCount);
    }
    return sorted;
  }, [courses, search, category, level, classRange, kitFilter, priceFilter, sortBy]);

  const hasActiveFilters =
    search.trim() !== "" ||
    category !== "All" ||
    level !== "All" ||
    classRange !== "All" ||
    kitFilter !== "all" ||
    priceFilter !== "all";

  return (
    <div className="space-y-6">
      {/* Search + Category Pills + Sort Bar */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5">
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
              placeholder="Search by topic, project, or class (e.g. Arduino, IoT, Python)..."
              className="min-h-11 w-full rounded-xl border border-slate-300 bg-slate-50 pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#183D35] focus:bg-white focus:outline-none"
            />
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setMobileFiltersOpen((prev) => !prev)}
              aria-expanded={mobileFiltersOpen}
              className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-slate-300 bg-white px-3.5 text-sm font-medium text-slate-700 hover:bg-slate-50 md:hidden cursor-pointer"
            >
              <SlidersHorizontal className="h-4 w-4 text-[#183D35]" />
              <span>Filters</span>
            </button>

            <label htmlFor="course-sort" className="sr-only">
              Sort courses
            </label>
            <select
              id="course-sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="min-h-11 rounded-xl border border-slate-300 bg-white px-3 text-sm font-medium text-slate-700 focus:border-[#183D35] focus:outline-none"
            >
              <option value="featured">Sort: Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="projects-desc">Most Projects</option>
            </select>
          </div>
        </div>

        {/* Category Pills */}
        <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Filter by category">
          {CATEGORIES.map((cat) => {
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
          className={`mt-4 grid gap-3 border-t border-slate-100 pt-4 sm:grid-cols-2 lg:grid-cols-4 ${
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
              {LEVELS.map((lvl) => (
                <option key={lvl} value={lvl}>
                  {lvl === "All" ? "All Levels" : lvl}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="filter-class" className="block text-xs font-semibold text-slate-600">
              Class Range
            </label>
            <select
              id="filter-class"
              value={classRange}
              onChange={(e) => setClassRange(e.target.value)}
              className="mt-1 min-h-10 w-full rounded-xl border border-slate-300 bg-white px-3 text-sm text-slate-800"
            >
              {CLASS_RANGES.map((cls) => (
                <option key={cls} value={cls}>
                  {cls === "All" ? "All Classes (4–12)" : cls}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="filter-kit" className="block text-xs font-semibold text-slate-600">
              Kit Format
            </label>
            <select
              id="filter-kit"
              value={kitFilter}
              onChange={(e) => setKitFilter(e.target.value as KitFilter)}
              className="mt-1 min-h-10 w-full rounded-xl border border-slate-300 bg-white px-3 text-sm text-slate-800"
            >
              <option value="all">With or Without Kit</option>
              <option value="with-kit">With Physical Kit</option>
              <option value="without-kit">Without Kit (Software / Sim)</option>
            </select>
          </div>

          <div>
            <label htmlFor="filter-price" className="block text-xs font-semibold text-slate-600">
              Indicative Price Range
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
          </div>
        </div>
      </div>

      {/* Results Count & Reset */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-sm text-slate-600">
        <p>
          Showing <span className="font-semibold text-slate-900">{filtered.length}</span> of{" "}
          {courses.length} courses
        </p>
        {hasActiveFilters && (
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex items-center gap-1.5 font-semibold text-[#183D35] hover:text-[#C44D08] cursor-pointer"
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
