import type { Metadata } from "next";
import { HeroSection } from "@/components/home/HeroSection";
import { LearningRoadmap } from "@/components/home/LearningRoadmap";
import { FeaturedCourses } from "@/components/home/FeaturedCourses";
import { CourseKitExplainer } from "@/components/home/CourseKitExplainer";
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
    <>
      <HeroSection />
      <LearningRoadmap />
      <CourseKitExplainer />
      <FeaturedCourses />
      <ParentOutcomes />
      <ProjectGallery />
      <HomeFaqSection />
      <FinalCtaSection />
    </>
  );
}
