import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { homeSection } from "./sectionStyles";

const projects = [
  { slug: "arduino-basics-smart-street-light", title: "Smart street light", concept: "Sense light. Make an automatic decision." },
  { slug: "intro-to-robotics", title: "Obstacle-avoiding robot", concept: "Measure distance. Navigate independently." },
  { slug: "iot-for-beginners", title: "Connected weather station", concept: "Measure the environment. Visualise live data." },
];

export function ProjectGallery() {
  return (
    <section className={`${homeSection.spacing} bg-[#183D35] text-white`}>
      <div className={homeSection.container}>
        <p className={`${homeSection.eyebrow} text-[#A8C6B0]`}>Concepts to creations</p>
        <h2 className={`mt-1 ${homeSection.heading}`}>Imagine what you could build</h2>
        <p className={`${homeSection.intro} text-[#DDEBE0]`}>Illustrative project concepts — not photographs of student work.</p>
        <div className={`${homeSection.grid} md:grid-cols-3`}>
          {projects.map(project => (
            <Link
              key={project.slug}
              href={`/courses/${project.slug}`}
              className={`${homeSection.card} group overflow-hidden text-slate-900 transition-colors hover:border-[#A8C6B0] focus-visible:outline-white`}
            >
              <Image
                src={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/${project.slug}-v2.webp`}
                alt={`Illustration of a ${project.title.toLowerCase()}`}
                width={800}
                height={500}
                className="aspect-[16/10] w-full object-cover"
              />
              <div className={homeSection.cardPadding}>
                <h3 className={`flex items-start justify-between gap-2 ${homeSection.cardHeading}`}>
                  {project.title}
                  <ArrowUpRight className="mt-0.5 size-4 shrink-0 text-brand-primary transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </h3>
                <p className={homeSection.cardBody}>{project.concept}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
