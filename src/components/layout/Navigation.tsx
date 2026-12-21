"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { accountLink } from "@/lib/account-links";
import { usePathname } from "next/navigation";
import { ChevronDown } from "lucide-react";
import { siteConfig } from "@/data/site";
import { en } from "@/data/locales/en";
import { activeNow, announcements } from "@/data/release";
import { catalogue, kitFilters } from "@/data/catalogue";
import { workspaceHref, type WorkspaceId } from "@/data/workspaces";
import { useSandbox } from "@/lib/useSandbox";

const topics: Record<string, string> = {
  Arduino: "Electronics",
  Coding: "Python Programming",
  AI: "Artificial Intelligence",
  IoT: "Internet of Things",
};
const unique = (values: string[]) => Array.from(new Set(values));
const groups: Record<string, Record<string, string[][]>> = {
  courses: {
    ...(catalogue.length >= 3
      ? {
          "Learn by Topic": unique(catalogue.map((c) => c.category)).map((t) => [
            topics[t] ?? t,
            `/courses/?category=${encodeURIComponent(t === "Arduino" ? "Electronics" : t)}`,
          ]),
          "Learn by Experience": unique(catalogue.map((c) => c.level)).map((l) => [
            l,
            `/courses/?level=${l}`,
          ]),
        }
      : {}),
    Explore: [
      ["All Courses", "/courses"],
      ["Try a STEM Challenge", "/#challenge"],
      ["Learning Roadmap", "/#learning-pathways"],
    ],
  },
  kits: {
    "Component guides": kitFilters
      .filter(Boolean)
      .map((category) => [category, `/kits/?category=${encodeURIComponent(category)}`]),
    Explore: [
      ["All Kits", "/kits"],
      ["Flexible Learning", "/#hardware-steps"],
    ],
  },
};
export function Navigation({ close }: { close?: () => void }) {
  const [open, setOpen] = useState("");
  const ref = useRef<HTMLElement>(null);
  const pathname = usePathname();
  useEffect(() => {
    function outside(e: Event) {
      if (!ref.current?.contains(e.target as Node)) setOpen("");
    }
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, []);
  const dismiss = () => {
    setOpen("");
    close?.();
  };
  return (
    <nav
      aria-label="Primary navigation"
      ref={ref}
      className={close ? "grid" : "hidden lg:flex items-center gap-1"}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen("");
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape" && open) {
          e.preventDefault();
          ref.current?.querySelector<HTMLButtonElement>("[aria-expanded=true]")?.focus();
          setOpen("");
        }
      }}
    >
      {siteConfig.navLinks.map(({ key, href }) => {
        const active = pathname === href || pathname.startsWith(href + "/");
        const style = `flex min-h-11 ${close ? "w-full" : "whitespace-nowrap"} items-center justify-between gap-1 rounded-xl px-2 xl:px-3 text-sm font-medium hover:bg-slate-100 ${active ? "bg-brand-primary-light text-brand-primary" : "text-slate-700"}`;
        if (!groups[key])
          return (
            <Link
              key={key}
              href={href}
              aria-current={active ? "page" : undefined}
              className={style}
              onClick={dismiss}
            >
              {en.nav[key]}
            </Link>
          );
        return (
          <div
            key={key}
            className="relative"
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget) && open === key) setOpen("");
            }}
          >
            <button
              aria-expanded={open === key}
              className={style}
              onClick={() => setOpen(open === key ? "" : key)}
            >
              {en.nav[key]}
              <ChevronDown size={14} />
            </button>
            {open === key && (
              <div
                className={`grid gap-3 rounded-xl bg-white p-3 text-sm ${close ? "bg-slate-50" : "absolute -left-24 top-full max-h-[75vh] grid-flow-col auto-cols-[11rem] overflow-y-auto border border-slate-200 shadow-lg"}`}
              >
                {Object.entries(groups[key]).map(([heading, links]) => (
                  <div key={heading}>
                    <p className="p-2 text-xs font-bold uppercase text-brand-green">{heading}</p>
                    {links.map(([label, url]) => (
                      <Link
                        key={url}
                        href={url}
                        onClick={dismiss}
                        className="flex min-h-11 items-center rounded-lg px-2 py-2.5 hover:bg-brand-primary-light"
                      >
                        {label}
                      </Link>
                    ))}
                  </div>
                ))}
              </div>
            )}
          </div>
        );
      })}
    </nav>
  );
}

const accountLabels: Record<WorkspaceId, string> = {
  student: "My Learning",
  parent: "My Children",
  trainer: "My Classes",
  "school-admin": "School Dashboard",
  "platform-admin": "Admin Dashboard",
  "super-admin": "Platform Management",
};
export function Account({ close }: { close?: () => void }) {
  const { role } = useSandbox();
  const login = accountLink("/login", usePathname());
  const actions =
    role === "student"
      ? ["My courses", "Lessons", "Achievements"]
      : role === "parent"
        ? ["Learners", "Progress", "Orders"]
        : role === "trainer"
          ? ["Classes", "Attendance"]
          : [];
  const [expanded, expand] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const style = `${close ? "flex" : "hidden sm:flex"} min-h-11 items-center justify-center rounded-xl bg-brand-primary px-3 text-sm font-semibold text-white hover:bg-brand-primary-dark`;
  if (role && actions.length)
    return (
      <div
        className={close ? "relative" : "relative hidden sm:block"}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) expand(false);
        }}
        onKeyDown={(e) => {
          if (e.key === "Escape" && expanded) {
            e.preventDefault();
            expand(false);
            trigger.current?.focus();
          }
        }}
      >
        <button
          ref={trigger}
          aria-expanded={expanded}
          className={style + " w-full gap-1"}
          onClick={() => expand(!expanded)}
        >
          {accountLabels[role]} <ChevronDown size={14} />
        </button>
        {expanded && (
          <div
            className={
              close
                ? "grid"
                : "absolute right-0 grid w-56 rounded-xl border border-slate-200 bg-white p-2 shadow-lg"
            }
          >
            {["Overview", ...actions].map((name) => (
              <Link
                key={name}
                className="rounded-lg p-3 text-sm font-medium hover:bg-brand-primary-light"
                onClick={() => {
                  expand(false);
                  close?.();
                }}
                href={workspaceHref(role) + "/?section=" + encodeURIComponent(name)}
              >
                {{
                  Lessons: "Continue Learning",
                  Progress: "Learning Progress",
                  Orders: "My Orders",
                  Learners: "My Children",
                }[name] ?? name}
              </Link>
            ))}
          </div>
        )}
      </div>
    );
  return (
    <Link className={style} href={role ? workspaceHref(role) : login} onClick={close}>
      {role ? accountLabels[role] : en.nav.login}
    </Link>
  );
}

export function Announcement() {
  const [item, setItem] = useState<(typeof announcements)[number]>();
  useEffect(() => setItem(announcements.find((a) => a.enabled && activeNow(a))), []);
  if (!item) return null;
  return (
    <aside className="bg-brand-primary-light p-2 text-center text-sm text-brand-primary">
      <strong>{item.title}</strong> {item.description}{" "}
      {item.link && (
        <Link className="underline" href={item.link.href}>
          {item.link.label}
        </Link>
      )}
      {item.dismissible && (
        <button className="ml-3 underline" onClick={() => setItem(undefined)}>
          Dismiss
        </button>
      )}
    </aside>
  );
}
