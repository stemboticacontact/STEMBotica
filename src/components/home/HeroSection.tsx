"use client";
import Image from "next/image";
import { ArrowRight, CheckCircle2, PackageCheck } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { useApp } from "@/context/AppContext";

export function HeroSection() {
 const { t, language } = useApp();
 return (
  <section className="overflow-hidden border-b border-[#A8C6B0]/50 bg-[#F7F5EF]">
   <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-10 sm:px-6 md:py-16 lg:grid-cols-2 lg:gap-14 lg:px-8 lg:py-20">
    <div>
     <div className="flex flex-wrap gap-2"><Badge variant="primary">Classes 4–12</Badge><Badge variant="green"><PackageCheck className="h-4 w-4"/> Optional hands-on kits</Badge></div>
     <h1 className="mt-5 font-heading text-4xl font-extrabold leading-[1.12] tracking-tight text-[#183D35] sm:text-5xl xl:text-6xl">{language === "hi" ? "सीखें, बनाएँ और नए विचार खोजें।" : <>Young minds.<br/>Real projects.<br/><span className="text-[#C44D08]">Endless possibilities.</span></>}</h1>
     <p className="mt-5 max-w-xl text-base leading-relaxed text-[#30343B] sm:text-lg">Discover robotics, coding, IoT and AI through hands-on projects, guided lessons and optional hardware kits — at your own pace.</p>
     <div className="mt-7 flex flex-col gap-3 sm:flex-row"><Button href="/courses" variant="primary" size="lg">{t.common.exploreCourses}<ArrowRight className="h-4 w-4"/></Button><Button href="#learning-pathways" variant="outline" size="lg">Find your learning path</Button></div>
     <ul className="mt-7 grid gap-3 text-sm text-[#183D35] sm:grid-cols-2">
       {["English + Hindi explanations","Low-voltage, solderless kits","Virtual circuit practice","Completion certificate concept"].map(item=><li key={item} className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 shrink-0"/>{item}</li>)}
     </ul>
    </div>
    <figure className="relative overflow-hidden rounded-[2rem] bg-[#183D35] shadow-xl">
     <Image src={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/hero-workshop-v2.webp`} alt="Illustrative scene of learners building a small robot in a STEM workshop" width={1200} height={900} priority className="aspect-[4/3] w-full object-cover"/>
     <figcaption className="flex flex-wrap items-center justify-between gap-2 px-5 py-4 text-sm text-white"><strong>From ideas to inventions.</strong><span className="text-xs text-[#DDEBE0]">AI-generated concept image</span></figcaption>
    </figure>
   </div>
  </section>
 );
}
