"use client";
import { useSandbox } from "@/lib/useSandbox";
import { siteStyles } from "@/lib/siteStyles";
import Link from "next/link";
import { useState } from "react";
import { catalogue } from "@/data/catalogue";
import { coursesData as allCourses } from "@/data/courses";
import { useApp } from "@/context/AppContext";
import { formatINR } from "@/lib/format";

export function SchoolPackage() {
  const {testing}=useSandbox();
  return testing && catalogue.length ? <Preview/> : null;
}
function Preview(){
  const coursesData=allCourses.filter(course=>catalogue.some(c=>c.id===course.id));
  const { addToCart } = useApp();
  const [slug,setSlug] = useState(coursesData[0].slug);
  const [seats,setSeats] = useState(25);
  const course = coursesData.find(c => c.slug === slug)!;
  return <form className={`${siteStyles.card} ${siteStyles.cardPadding} my-8 space-y-4`} onSubmit={event => {
    event.preventDefault();
    addToCart({id:`school-${slug}-${seats}`, slug, itemType:"course", purchaseMode:"school-package", title:`${course.title} · ${seats} school seats`, seats, unitPrice:seats * course.priceCourseOnly});
  }}><h2 className={siteStyles.cardHeading}>School course package</h2><p>Choose one course and a place for each student. Preview pricing uses the individual course rate per seat.</p>
    <label className="block">Course <select className="block max-w-full rounded border p-2" value={slug} onChange={e=>setSlug(e.target.value)}>{coursesData.map(c=><option key={c.slug} value={c.slug}>{c.title}</option>)}</select></label>
    <label className="block">Student seats <input className="w-24 rounded border p-2" type="number" required min="1" max="1000" value={seats || ""} onChange={e=>setSeats(Number(e.target.value))}/></label>
    <button className="rounded-lg bg-brand-primary px-4 py-2 text-white">Add package · {formatINR(seats * course.priceCourseOnly)}</button> <Link href="/cart" className="underline">View cart</Link>
  </form>;
}
