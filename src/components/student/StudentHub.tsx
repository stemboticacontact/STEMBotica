"use client";
import Link from "next/link";
import { useState, useRef, type ReactNode } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  ArrowRight,
  Award,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  CircleHelp,
  GraduationCap,
  ReceiptText,
  LayoutDashboard,
  LogOut,
  Menu,
  PanelLeft,
  Play,
  School,
  Settings,
  Globe,
  type LucideIcon,
} from "lucide-react";
import { BrandLogo } from "../layout/BrandLogo";
import Image from "../ui/ProductImage";
import { Modal } from "../ui/Modal";
import { identities } from "@/data/courseIdentity";
import { supportLink } from "@/lib/support";
import { clearDemoRole } from "@/lib/demo-session";
import { type Course, type Student, progress } from "./learning";

import { StudentCertificates, type CertificateRecord } from "./StudentCertificates";
import { StudentSettings } from "./StudentSettings";
import { actionStyles } from "@/lib/siteStyles";
import { renewalExpiry } from "./renewal";

import { OrderHistory } from "../orders/OrderHistory";
import { RenewalCheckout } from "../orders/RenewalCheckout";
import type { SampleOrder } from "@/lib/purchase-results";

const tabs = ["All Courses", "In Progress", "Completed", "Expired"];
const panel = "rounded-2xl border border-[#183d35]/10 bg-white shadow-[0_3px_12px_#183d3506]";
const primary =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-5 text-sm font-semibold " + actionStyles.purchase;
const formatDate = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

function Thumbnail({ course }: { course: Course }) {
  return (
    <Image
      src={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/${identities[course.id].slug}-v2.webp`}
      fill
      sizes="(max-width: 767px) 95vw, 420px"
      className="object-cover"
      alt=""
    />
  );
}

function Meter({ course, percent, hero = false }: { course: Course; percent: number; hero?: boolean }) {
  return (
    <div>
      <div
        className={`mb-2 flex justify-between gap-2 text-xs font-medium ${hero ? "text-white" : "text-slate-600"}`}
      >
        <span>
          {course.completed} of {course.lessons} lessons
        </span>
        <span>{percent}%</span>
      </div>
      <div
        className={`h-1.5 overflow-hidden rounded-full ${hero ? "bg-white/20" : "bg-brand-primary-light"}`}
        role="progressbar"
        aria-label={identities[course.id].title}
        aria-valuenow={percent}
      >
        <div
          className={`h-full rounded-full ${hero ? "bg-brand-accent" : "bg-[#277357]"}`}
          style={{ width: percent + "%" }}
        />
      </div>
    </div>
  );
}

function AccessDate({
  course,
  expired,
  reminder,
  urgent,
  featured = false,
}: {
  course: Course;
  expired: boolean;
  reminder: string;
  urgent: boolean;
  featured?: boolean;
}) {
  return (
    <div className={featured ? "text-xs text-[#d0e3da]" : "text-xs text-slate-600"}>
      <p className="flex flex-wrap items-center gap-x-1.5 gap-y-1">
        <CalendarDays size={15} aria-hidden />
        <span>
          {expired ? "Expired" : "Access until"}{" "}
          <time dateTime={course.expires}>{formatDate.format(new Date(course.expires))}</time>
        </span>
      </p>
      {reminder && (
        <p
          className={
            urgent
              ? "mt-2 inline-block rounded-lg bg-[#ffedd5] px-2.5 py-1.5 font-bold text-[#822b0c]"
              : featured
                ? "mt-2 font-medium text-[#ffce91]"
                : "mt-2 font-medium text-[#93400c]"
          }
        >
          {reminder}
        </p>
      )}
    </div>
  );
}

type Item = {
  name: string;
  icon: LucideIcon;
  href?: string;
  action?: () => void;
  current?: boolean;
};
function NavItem({
  item,
  compact = false,
  mobile = false,
  onSelect,
}: {
  item: Item;
  compact?: boolean;
  mobile?: boolean;
  onSelect?: () => void;
}) {
  const Icon = item.icon;
  const style = `flex min-h-12 items-center rounded-xl text-sm font-medium ${mobile ? "flex-col justify-center gap-1 px-1 text-xs" : compact ? "justify-center" : "gap-3 px-3"} ${item.current ? "bg-brand-primary text-white" : "text-brand-primary hover:bg-brand-primary-light"}`;
  const body = (
    <>
      <Icon aria-hidden size={20} className="shrink-0" />
      <span className={compact ? "sr-only" : ""}>{item.name}</span>
    </>
  );
  return item.href ? (
    <Link
      className={style}
      href={item.href}
      onClick={onSelect}
      aria-current={item.current ? "page" : undefined}
      title={item.name}
    >
      {body}
    </Link>
  ) : (
    <button title={item.name} className={style} onClick={item.action}>
      {body}
    </button>
  );
}

export function StudentHub({
  student,
  today,
  preview,
  certificates,
  certificateNameKey,
  orders,
  scenarioName,
}: {
  student: Student;
  today: string;
  preview?: ReactNode;
  certificates: CertificateRecord[];
  certificateNameKey: string;
  orders?: { orders: SampleOrder[]; state: "loading" | "ready" | "error"; refresh: () => void };
  scenarioName: string;
}) {
  const router = useRouter();
  const params = useSearchParams();
  const section = params.get("section");
  const all = section === "My courses";
  const myOrders = section === "My orders" && Boolean(orders);
  const renew = section === "Renew access" && Boolean(orders);
  const service = section === "My certificates" || section === "Account settings" || myOrders || renew;
  const [collapsed, collapse] = useState(false);
  const [menu, setMenu] = useState(false);
  const [filter, setFilter] = useState(0);
  const [dialog, open] = useState<{ title: string; course: Course } | null>(null);
  const tabList = useRef<HTMLDivElement>(null);
  const { courses, school, name } = student;
  const rows = courses.map((course) => ({ course, ...progress(course, today) }));
  const current =
    rows
      .filter((r) => r.status === "In Progress")
      .sort((a, b) => (b.course.lastStudied || "").localeCompare(a.course.lastStudied || ""))[0] ??
    rows.find((row) => row.status === "Not started");
  const starting = current?.status === "Not started";
  const featuredAction = starting ? "Start Learning" : "Resume Learning";
  const shown = all
    ? rows.filter((row) => !filter || row.status === tabs[filter])
    : rows.filter((row) => row.course.id !== current?.course.id).slice(0, 3);
  const home =
    "/dashboard/student/" +
    (params.has("preview") ? "?preview=" + encodeURIComponent(params.get("preview") || "") : "");
  const list = home + (params.has("preview") ? "&" : "?") + "section=My%20courses";
  function courseHref(course: Course) {
    return list + "&learn=" + course.id;
  }
  const sectionHref = (name: string) =>
    home + (params.has("preview") ? "&" : "?") + "section=" + encodeURIComponent(name);
  function signOut() {
    clearDemoRole();
    router.replace("/login");
  }
  const Title = all ? "h2" : "h3";
  const navigation: Item[] = [
    { name: "Dashboard", icon: LayoutDashboard, href: home, current: !all && !service },
    { name: "My Courses", icon: BookOpen, href: list, current: all },
    {
      name: "My Certificates",
      icon: Award,
      href: sectionHref("My certificates"),
      current: section === "My certificates",
    },
    ...(orders ? [{ name: "My Orders", icon: ReceiptText, href: sectionHref("My orders"), current: myOrders }] : []),
    { name: "Help & Support", icon: CircleHelp, href: supportLink("student") },
    {
      name: "Account Settings",
      icon: Settings,
      href: sectionHref("Account settings"),
      current: section === "Account settings",
    },
    { name: "Back to website", icon: Globe, href: "/" },
    {
      name: "Sign out",
      icon: LogOut,
      action: signOut,
    },
  ];
  const stats: [string, number, LucideIcon][] = [
    ["Enrolled Courses", rows.filter((r) => !r.expired).length, BookOpen],
    ["Completed Courses", rows.filter((r) => r.complete).length, CheckCircle2],
    ["Certificates Earned", certificates.filter((record) => record.state === "issued").length, Award],
  ];
  const nav = (items: Item[]) =>
    items.map((item) => <NavItem key={item.name} item={item} compact={collapsed} />);
  return (
    <div className="min-h-dvh text-brand-primary">
      <nav
        aria-label="Learning sidebar"
        className={`fixed inset-y-0 left-0 hidden flex-col gap-6 overflow-y-auto border-r border-brand-primary/10 bg-white p-4 lg:flex ${collapsed ? "w-20" : "w-64"}`}
      >
        <div className="flex min-h-14 items-center justify-between">
          {!collapsed && <BrandLogo />}
          <button
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            aria-expanded={!collapsed}
            className="grid size-11 place-items-center rounded-xl hover:bg-brand-primary-light"
            onClick={() => collapse(!collapsed)}
          >
            <PanelLeft size={19} />
          </button>
        </div>
        <div className="grid gap-2">{nav(navigation.slice(0, -2))}</div>
        <div className="mt-auto grid gap-1 border-t border-brand-primary/10 pt-4">
          {nav(navigation.slice(-2))}
        </div>
      </nav>
      <header className="flex items-center justify-between border-b border-brand-primary/10 bg-white px-4 py-2 lg:hidden">
        <BrandLogo />
        <div
          className="grid size-10 place-items-center rounded-full bg-brand-primary-light font-semibold"
          aria-hidden
        >
          {name[0]}
        </div>
      </header>
      <div className={collapsed ? "lg:ml-20" : "lg:ml-64"}>
        <div className="mx-auto max-w-[1200px] space-y-6 px-4 pb-28 pt-5 sm:px-7 lg:space-y-7 lg:px-9 lg:py-9">
          <header className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h1 className="text-[1.55rem] font-bold tracking-tight sm:text-3xl">
                {service
                  ? section === "My certificates"
                    ? "My Certificates"
                    : myOrders ? "My Orders" : renew ? "Renew course access" : "Account Settings"
                  : all
                    ? "My Courses"
                    : `Welcome${courses.length ? " back" : ""}, ${name}!`}
              </h1>
              {school && (
                <p className="mt-1 flex items-center gap-2 text-sm text-slate-600">
                  <School size={17} aria-hidden />
                  {school}
                </p>
              )}
            </div>
            {preview}
          </header>
          {service ? (
            myOrders && orders ? (
              <OrderHistory {...orders} scenario={scenarioName} reference={params.get("view") ?? undefined} />
            ) : renew ? (
              <RenewalCheckout course={courses.find((item) => item.id === params.get("view"))} today={today} scenario={scenarioName} back={list} />
            ) : section === "My certificates" ? (
              <StudentCertificates
                key={params.get("view")}
                records={certificates}
                school={school}
                selected={params.get("view") ?? undefined}
                nameKey={certificateNameKey}
              />
            ) : (
              <StudentSettings student={student} signOut={signOut} orderHistoryHref={orders ? sectionHref("My orders") : undefined} />
            )
          ) : (
            <>
              {!all && current && (
                <section className="grid overflow-hidden rounded-3xl bg-brand-primary text-white md:grid-cols-[1.2fr_1fr]">
                  <div className="relative aspect-[2.2] md:order-last md:aspect-auto">
                    <Thumbnail course={current.course} />
                  </div>
                  <div className="space-y-5 p-5 sm:p-7 xl:p-9">
                    <div>
                      <h2 className="mb-2 text-xs font-semibold uppercase tracking-[.14em] text-[#ffb575]">
                        {starting ? "Your first lesson" : "Continue Learning"}
                      </h2>
                      <h3 className="text-xl font-semibold leading-tight sm:text-2xl xl:text-[1.8rem]">
                        {identities[current.course.id].title}
                      </h3>
                    </div>
                    <div>
                      <p className="text-sm text-[#d0e3da]">{current.course.module}</p>
                      <p className="mt-1 text-sm font-medium sm:text-base">{current.course.lesson}</p>
                    </div>
                    {!starting && <Meter course={current.course} percent={current.percent} hero />}
                    <AccessDate {...current} featured />
                    <Link className={primary + " w-full sm:w-auto"} href={courseHref(current.course)}>
                      <Play size={16} fill="currentColor" aria-hidden />
                      {featuredAction}
                    </Link>
                  </div>
                </section>
              )}
              {!all && (
                <ul
                  aria-label="Learning summary"
                  className={panel + " grid grid-cols-3 divide-x divide-brand-primary/10 py-4 sm:py-5"}
                >
                  {stats.map(([label, value, Icon]) => (
                    <li
                      key={label}
                      className="flex flex-col items-center justify-center gap-1 px-1 text-center sm:flex-row sm:gap-3 sm:text-left"
                    >
                      <Icon size={22} aria-hidden className="hidden text-[#287454] sm:block" />
                      <div className="flex flex-col-reverse">
                        <span className="text-[11px] leading-4 text-slate-600 sm:text-sm">{label}</span>
                        <span className="text-xl font-semibold sm:text-2xl">{value}</span>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
              {!all && current && !shown.length && (
                <Link
                  className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold hover:underline"
                  href={list}
                >
                  View All Courses <ArrowRight size={16} aria-hidden />
                </Link>
              )}
              {(all || shown.length > 0 || !current) && (
                <section aria-label="Course list">
                  {all ? (
                    <div
                      ref={tabList}
                      role="tablist"
                      aria-label="Course status"
                      className="mb-5 grid grid-cols-2 gap-1 rounded-2xl border border-brand-primary/10 bg-white p-1 sm:inline-flex"
                    >
                      {tabs.map((tab, i) => (
                        <button
                          key={tab}
                          role="tab"
                          id={"filter-" + i}
                          aria-selected={i === filter}
                          aria-controls="courses"
                          tabIndex={i === filter ? 0 : -1}
                          className="min-h-11 rounded-xl px-2 text-sm font-medium hover:bg-brand-primary-light aria-selected:bg-brand-primary aria-selected:text-white sm:px-5"
                          onClick={() => setFilter(i)}
                          onKeyDown={(e) => {
                            const next: Record<string, number> = {
                              ArrowLeft: (i + 3) % 4,
                              ArrowRight: (i + 1) % 4,
                              Home: 0,
                              End: 3,
                            };
                            if (!Object.hasOwn(next, e.key)) return;
                            e.preventDefault();
                            setFilter(next[e.key]);
                            tabList.current?.querySelectorAll("button")[next[e.key]].focus();
                          }}
                        >
                          {tab}
                        </button>
                      ))}
                    </div>
                  ) : (
                    <div className="mb-3 flex items-center justify-between gap-1">
                      <h2 className="text-lg font-semibold sm:text-xl">
                        {school ? "Assigned Courses" : "My Courses"}
                      </h2>
                      {rows.length > 0 && (
                        <Link
                          className="flex min-h-11 items-center gap-1 text-sm font-semibold hover:underline"
                          href={list}
                        >
                          View All <ArrowRight size={16} aria-hidden />
                        </Link>
                      )}
                    </div>
                  )}
                  <div
                    id="courses"
                    role={all ? "tabpanel" : undefined}
                    aria-labelledby={all ? "filter-" + filter : undefined}
                    className={shown.length === 1 ? "" : "grid gap-5 md:grid-cols-2 xl:grid-cols-3"}
                  >
                    {shown.map((row) => {
                      const { course, percent, expired, complete } = row;
                      const action = expired
                        ? school
                          ? "Contact School"
                          : "Renew Access"
                        : complete
                          ? "Review Course"
                          : percent
                            ? "Continue Learning"
                            : "Start Learning";
                      const single = shown.length === 1;
                      return (
                        <article
                          key={course.id}
                          className={
                            panel + " flex overflow-hidden " + (single ? "flex-col md:flex-row" : "flex-col")
                          }
                        >
                          <div className={"relative aspect-[2] " + (single ? "md:aspect-auto md:w-2/5" : "")}>
                            <Thumbnail course={course} />
                          </div>
                          <div className="flex flex-1 flex-col gap-4 p-4 sm:p-5">
                            <Title className="text-base font-semibold leading-snug">
                              {identities[course.id].title}
                            </Title>
                            <div className="mt-auto">
                              <Meter course={course} percent={percent} />
                            </div>
                            {complete && (
                              <p className="flex items-center gap-2 text-sm font-medium">
                                <CheckCircle2 size={16} aria-hidden className="shrink-0" />
                                Congratulations on completing this course!
                              </p>
                            )}
                            <AccessDate {...row} />
                            {complete && course.certificate && (
                              <Link
                                className="flex min-h-11 items-center self-start text-sm font-semibold underline underline-offset-4"
                                href={sectionHref("My certificates") + "&view=" + course.id}
                              >
                                View Certificate
                              </Link>
                            )}
                            {expired ? (
                              <button
                                className="min-h-11 rounded-xl bg-brand-primary-light px-2 text-sm font-semibold hover:bg-[#d7e7d9]"
                                onClick={() => open({ title: action, course })}
                              >
                                {action}
                              </button>
                            ) : (
                              <Link
                                className="flex min-h-11 items-center justify-center rounded-xl bg-brand-primary-light px-2 text-sm font-semibold hover:bg-[#d7e7d9]"
                                href={courseHref(course)}
                              >
                                {action}
                              </Link>
                            )}
                            {all && !expired && (
                              <button
                                className="min-h-11 self-start text-sm font-semibold underline underline-offset-4"
                                onClick={() =>
                                  open({ title: school ? "Contact School" : "Renew Access", course })
                                }
                              >
                                {school ? "Contact School" : "Renew Access"}
                              </button>
                            )}
                          </div>
                        </article>
                      );
                    })}
                    {!shown.length && (
                      <div className={panel + " col-span-full p-8 text-center"}>
                        <GraduationCap className="mx-auto mb-3" aria-hidden size={32} />
                        <p role="status">
                          {!rows.length
                            ? school
                              ? "Courses will appear here when your school assigns them."
                              : "Your courses will appear here after enrolment."
                            : all
                              ? "No courses in this view."
                              : "Your course access has expired."}
                        </p>
                        {!school && !rows.length && (
                          <Link className={primary + " mt-5"} href="/courses">
                            Explore Courses
                          </Link>
                        )}
                        {!all && !!rows.length && (
                          <Link className={primary + " mt-5"} href={list}>
                            View expired courses
                          </Link>
                        )}
                      </div>
                    )}
                  </div>
                </section>
              )}
            </>
          )}
        </div>
      </div>
      <nav
        aria-label="Learning navigation"
        className="fixed inset-x-0 bottom-0 z-20 grid grid-cols-3 border-t border-brand-primary/10 bg-white px-2 pt-2 pb-[max(.5rem,env(safe-area-inset-bottom))] lg:hidden"
      >
        {[...navigation.slice(0, 2), { name: "More", icon: Menu, action: () => setMenu(true) }].map(
          (item) => (
            <NavItem item={item} key={item.name} mobile />
          ),
        )}
      </nav>
      {menu && (
        <Modal label="More options" close={() => setMenu(false)}>
          <nav className="grid" aria-label="More learning options">
            {navigation.slice(2).map((item) => (
              <NavItem key={item.name} item={item} onSelect={() => setMenu(false)} />
            ))}
          </nav>
        </Modal>
      )}
      {dialog && (
        <Modal label={dialog.title} close={() => open(null)}>
          <p className="font-semibold">{identities[dialog.course.id].title}</p>
          <p className="mt-2 text-sm leading-relaxed">
            {dialog.title === "Contact School"
              ? `Contact your coordinator at ${school} about restoring access to this course.`
              : dialog.title === "Renew Access"
                ? `A renewal today would extend access through ${formatDate.format(new Date(renewalExpiry(dialog.course.expires, today)))}. Renewals preserve your progress, assessment results and earned certificates. Renewal and payment require the account service.`
                : "The lesson player is not available in this preview."}
          </p>
          {dialog.title === "Renew Access" && orders && (
            <Link className={primary + " mt-3"} onClick={() => open(null)}
              href={sectionHref("Renew access") + "&view=" + dialog.course.id}>Review renewal checkout</Link>
          )}
          {dialog.title === "Renew Access" && (
            <Link
              className="mt-3 flex min-h-11 items-center text-sm font-semibold underline"
              href={supportLink("student", identities[dialog.course.id].slug, "account")}
            >
              Get renewal assistance
            </Link>
          )}
        </Modal>
      )}
    </div>
  );
}
