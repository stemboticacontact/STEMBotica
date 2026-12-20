"use client";
import { useRef, useState } from "react";
import Link from "next/link";
import { Modal } from "@/components/ui/Modal";
import { catalogue, guides, matchingCourses, relevance } from "@/data/catalogue";

function results(query: string) {
  const q = query.trim().toLowerCase();
  const courses = catalogue.map((c) => ({
    label: c.title,
    type: "Course · "+c.hardwareRequirement,
    href: `/courses/${c.slug}/${q.includes("overview") ? "#overview" : ""}`,
    score: relevance(c, q),
  }));
  const kits = guides.map((k) => {
    const related = matchingCourses(k.id);
    const matches = [k.name, ...(k.additionalCategories??[]), ...(k.technologies??[]), ...k.contents, "hardware kit", k.category+" kit", k.description,k.project,k.productType,k.outcome].some((s) =>
      s.toLowerCase().includes(q),
    );
    return {
      label: k.name,
      type: "STEM Kit",
      href: `/kits/${k.slug}`,
      score: matches ? 102 : !q.includes("overview") ? Math.max(0,...related.map(c=>relevance(c,q)))/2 : 0,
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
    <Modal label="Search courses and kits" close={onClose}>
      <div
        onKeyDown={(e) => {
          const links = Array.from(list.current!.querySelectorAll("a"));
          if (e.target === input.current && e.key === "Enter") links[0]?.click();
          if (!["ArrowDown", "ArrowUp"].includes(e.key)) return;
          e.preventDefault();
          const i = links.indexOf(e.target as HTMLAnchorElement);
          (links[i + (e.key === "ArrowDown" ? 1 : -1)] ?? input.current)?.focus();
        }}
      >
        <div className="flex gap-2">
          <input
            ref={input}
            className="min-w-0 flex-1 rounded-xl border border-slate-400 p-3"
            aria-label="Search"
            value={query}
            placeholder="Try robot car"
            onChange={(e) => setQuery(e.target.value)}
          />
          <button
            className="text-sm font-semibold text-brand-green"
            onClick={() => {
              setQuery("");
              input.current?.focus();
            }}
          >
            Clear
          </button>
        </div>
        <div className="my-3 flex flex-wrap gap-2">
          {["robot car", "automatic light", "make a game"].map((term) => (
            <button
              className="rounded-full bg-brand-primary-light px-3 py-2 text-xs font-semibold"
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
          {matches.length ? `${matches.length} results` : "No results. Try another topic or component."}
        </p>
        <div ref={list} className="divide-y divide-slate-200">
          {matches.map((item) => (
            <Link
              key={item.href}
              onClick={onClose}
              href={item.href}
              className="block rounded-lg p-3 text-sm font-semibold hover:bg-slate-50"
            >
              <span className="block text-xs text-brand-green">{item.type}</span>
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </Modal>
  );
}
