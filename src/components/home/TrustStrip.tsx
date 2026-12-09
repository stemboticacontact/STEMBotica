import Link from "next/link";
import { ArrowRight, Lightbulb, Cpu, Rocket } from "lucide-react";
const pathways = [
 {title:"Junior Innovators", range:"Class 4–6", desc:"Explore circuits, colour, and beginner coding.", icon:Lightbulb},
 {title:"Tech Explorers", range:"Class 6–9", desc:"Build with Arduino, sensors, and robotics.", icon:Cpu},
 {title:"Future Engineers", range:"Class 8–12", desc:"Discover IoT, Python, and introductory AI.", icon:Rocket},
];
export function TrustStrip() {
 return <section id="learning-pathways" className="scroll-mt-24 bg-white py-12 md:py-16"><div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><p className="text-xs font-bold uppercase tracking-widest text-[#C44D08]">Find your starting point</p><h2 className="mt-2 text-2xl font-bold text-[#183D35] sm:text-3xl">A learning path for every young innovator</h2><div className="mt-6 grid gap-4 md:grid-cols-3">{pathways.map(({title,range,desc,icon:Icon},i)=><Link key={range} href={`/courses?class=${encodeURIComponent(range.replace("–", "-"))}`} className="group rounded-2xl border border-[#A8C6B0]/70 bg-[#F7F5EF] p-6 transition hover:border-[#183D35] hover:shadow-md"><div className="flex items-center justify-between"><span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#183D35] text-white"><Icon className="h-6 w-6"/></span><span className="text-sm font-semibold text-[#C44D08]">0{i+1} / {range}</span></div><h3 className="mt-5 text-lg font-bold text-[#183D35]">{title}</h3><p className="mt-2 text-sm text-slate-600">{desc}</p><span className="mt-5 flex items-center gap-2 text-sm font-semibold text-[#183D35]">Explore courses <ArrowRight className="h-4 w-4"/></span></Link>)}</div></div></section>;
}
