import type { Metadata } from "next";
import Image from "next/image";
import { HeroSection } from "@/components/home/HeroSection";
import { TrustStrip } from "@/components/home/TrustStrip";
import { FeaturedCourses } from "@/components/home/FeaturedCourses";
import { CourseKitExplainer } from "@/components/home/CourseKitExplainer";
import { WhyStembotica } from "@/components/home/WhyStembotica";
import { ParentOutcomes } from "@/components/home/ParentOutcomes";
import { ProjectGallery } from "@/components/home/ProjectGallery";
import { HomeFaqSection } from "@/components/home/HomeFaqSection";
import { FinalCtaSection } from "@/components/home/FinalCtaSection";

export const metadata: Metadata = {
  title: "STEMBotica Learn | Online Robotics, IoT, Arduino, Coding & AI Courses",
  description:
    "Learn Robotics, IoT, Arduino, Python Coding, and AI by building real projects at home. Hardware kits delivered across India.",
};

export default function HomePage() {
  return (
    <div className="relative isolate bg-[#102b23] [clip-path:inset(0)]">
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10">
        <Image
          src={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/hero-workshop-v2.webp`}
          alt=""
          fill
          sizes="100vw"
          priority
          className="object-cover object-[58%_25%] lg:object-[center_34%]"
        />
        <div className="absolute inset-0 bg-[#102b23]/20" />
      </div>
      <HeroSection />
      <div className="home-scroll-content mx-auto grid max-w-7xl gap-5 px-3 pb-8 sm:gap-8 sm:px-6 md:gap-10">
        <TrustStrip />
        <FeaturedCourses />
        <CourseKitExplainer />
        <WhyStembotica />
        <ParentOutcomes />
        <ProjectGallery />
        <HomeFaqSection />
        <FinalCtaSection />
      </div>
    </div>
  );
}
