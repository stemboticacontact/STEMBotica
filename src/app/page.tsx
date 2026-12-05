import type { Metadata } from "next";
import { HeroSection } from "@/components/home/HeroSection";
import { TrustStrip } from "@/components/home/TrustStrip";
import { FeaturedCourses } from "@/components/home/FeaturedCourses";
import { CourseKitExplainer } from "@/components/home/CourseKitExplainer";
import { WhyStembotica } from "@/components/home/WhyStembotica";
import { ParentOutcomes } from "@/components/home/ParentOutcomes";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { HomeFaqSection } from "@/components/home/HomeFaqSection";
import { FinalCtaSection } from "@/components/home/FinalCtaSection";

export const metadata: Metadata = {
  title: "STEMBotica Learn | Online Robotics, IoT, Arduino, Coding & AI Courses",
  description:
    "Learn Robotics, IoT, Arduino, Python Coding, and AI by building real projects at home. Optional hardware kits delivered across India for Class 4–12 students.",
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TrustStrip />
      <FeaturedCourses />
      <CourseKitExplainer />
      <WhyStembotica />
      <ParentOutcomes />
      <TestimonialsSection />
      <HomeFaqSection />
      <FinalCtaSection />
    </>
  );
}
