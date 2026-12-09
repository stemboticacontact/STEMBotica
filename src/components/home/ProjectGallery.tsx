import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
const projects = [
 {slug:"arduino-basics-smart-street-light", title:"Smart street light", concept:"Sense light. Make an automatic decision."},
 {slug:"intro-to-robotics", title:"Obstacle-avoiding robot", concept:"Measure distance. Navigate independently."},
 {slug:"iot-for-beginners", title:"Connected weather station", concept:"Measure the environment. Visualise live data."},
];
export function ProjectGallery() {
 return <section className="home-panel-dark py-12 text-white md:py-16"><div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><p className="text-xs font-bold uppercase tracking-widest text-[#A8C6B0]">Concepts to creations</p><h2 className="mt-2 text-2xl font-bold sm:text-3xl">Imagine what you could build</h2><p className="mt-2 text-sm text-[#DDEBE0]">Illustrative project concepts — not photographs of student work.</p><div className="mt-7 grid gap-5 sm:grid-cols-3">{projects.map(project=><Link key={project.slug} href={`/courses/${project.slug}`} className="group overflow-hidden rounded-2xl bg-white text-[#183D35]"><Image src={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/${project.slug}-v2.webp`} alt={`Illustration of a ${project.title.toLowerCase()}`} width={600} height={600} className="aspect-[5/4] w-full object-cover"/><div className="p-5"><h3 className="flex items-center justify-between gap-2 text-base font-bold">{project.title}<ArrowUpRight className="h-5 w-5 shrink-0 transition group-hover:translate-x-1"/></h3><p className="mt-2 text-sm text-slate-600">{project.concept}</p></div></Link>)}</div></div></section>;
}
