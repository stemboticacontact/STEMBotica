"use client";
import { useRef, useState } from "react";
import Image from "@/components/ui/ProductImage";
import Link from "next/link";
import { formControl } from "@/lib/siteStyles";
import { Modal } from "@/components/ui/Modal";
import { catalogue, guides, matchingCourses, relevance } from "@/data/catalogue";

function results(query: string) {
  const q = query.trim().toLowerCase();
  const courses = catalogue.map((c) => ({
    label: c.title,
    type: "Courses",
    image: c.slug + "-v2.webp",
    href: `/courses/${c.slug}/${q.includes("overview") ? "#overview" : ""}`,
    score: relevance(c, q),
  }));
  const kits = guides.map((k) => {
    const related = matchingCourses(k.id);
    const matches = [
      k.name,
      ...(k.additionalCategories ?? []),
      ...(k.technologies ?? []),
      ...k.contents,
      "hardware kit",
      k.category + " kit",
      k.description,
      k.project,
      k.productType,
      k.outcome,
    ]
      .join(" ")
      .toLowerCase();
    return {
      label: k.name,
      type: "STEM Kits",
      image: k.image,
      href: `/kits/${k.slug}`,
      score: q.split(/\s+/).every((word) => matches.includes(word))
        ? 102
        : !q.includes("overview")
          ? Math.max(0, ...related.map((c) => relevance(c, q))) / 2
          : 0,
    };
  });
  return [...courses, ...kits].filter((r) => r.score).sort((a, b) => b.score - a.score);
}

export function SearchModal({ onClose }: { onClose: () => void }) {
  const [query, setQuery] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const matches = results(query);
  return (
    <Modal label="Search courses and STEM kits" close={onClose}>
      <div
        onKeyDown={(e) => {
          const links = Array.from(list.current!.querySelectorAll("a"));
          if (e.nativeEvent.isComposing) return;
          if (e.target === input.current && e.key === "Enter") {
            e.preventDefault();
            links[0]?.click();
            return;
          }
          if (!["ArrowDown", "ArrowUp"].includes(e.key)) return;
          e.preventDefault();
          const i = links.indexOf(e.target as HTMLAnchorElement);
          if (i < 0 && e.key === "ArrowUp") {
            links.at(-1)?.focus();
            return;
          }
          (links[i + (e.key === "ArrowDown" ? 1 : -1)] ?? input.current)?.focus();
        }}
      >
        <div className="flex gap-2">
          <input
            ref={input}
            className={formControl + " flex-1"}
            aria-label="Search courses and STEM kits"
            value={query}
            placeholder="Try robot car"
            onChange={(e) => setQuery(e.target.value)}
          />
          <button
            aria-label="Clear search"
            className="min-h-11 min-w-11 rounded-xl px-2 text-sm font-semibold text-brand-green hover:bg-brand-primary-light"
            onClick={() => {
              setQuery("");
              input.current?.focus();
            }}
          >
            Clear
          </button>
        </div>
        <div className="my-3 flex flex-wrap gap-2">
          {["Arduino", "robot car", "Python", "IoT"].map((term) => (
            <button
              className="min-h-11 rounded-full bg-brand-primary-light px-3 py-2 text-xs font-semibold"
              key={term}
              onClick={() => {
                setQuery(term);
                input.current?.focus();
              }}
            >
              {term}
            </button>
          ))}
        </div>
        <p role="status" className="text-sm text-slate-600">
          {matches.length
            ? `${matches.length} ${matches.length === 1 ? "result" : "results"}`
            : "No matches. Try a topic above, a kit name or a component such as LED."}
        </p>
        <div ref={list} className="mt-3 max-h-[46dvh] overflow-auto overscroll-contain">
          {["Courses", "STEM Kits"].map((type) => {
            const group = matches.filter((item) => item.type === type);
            return (
              group.length > 0 && (
                <section key={type}>
                  <h2 className="border-b border-slate-200 py-2 text-sm font-bold text-brand-green">
                    {type}
                  </h2>
                  {group.map((item) => (
                    <Link
                      key={item.href}
                      onClick={onClose}
                      href={item.href}
                      className="flex items-center gap-3 rounded-xl p-2 text-sm font-semibold hover:bg-brand-primary-light focus-visible:bg-brand-primary-light focus-visible:outline-offset-[-2px]"
                    >
                      <Image
                        src={(process.env.NEXT_PUBLIC_BASE_PATH ?? "") + "/images/" + item.image}
                        alt=""
                        width={64}
                        height={48}
                        className="h-12 w-16 shrink-0 rounded-lg object-cover"
                      />
                      {item.label}
                    </Link>
                  ))}
                </section>
              )
            );
          })}
        </div>
      </div>
    </Modal>
  );
}
