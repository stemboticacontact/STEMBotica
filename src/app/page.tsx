import { Challenge } from "@/components/home/Challenge";
import { Certification } from "@/components/home/Certification";
import { siteConfig } from "@/data/site";
import type { Metadata } from "next";
import { HeroSection } from "@/components/home/HeroSection";
import { LearningRoadmap } from "@/components/home/LearningRoadmap";
import { FeaturedCourses } from "@/components/home/FeaturedCourses";
import { CourseKitExplainer } from "@/components/home/CourseKitExplainer";
import { ParentOutcomes } from "@/components/home/ParentOutcomes";
import { HomeFaqSection } from "@/components/home/HomeFaqSection";
import { FinalCtaSection } from "@/components/home/FinalCtaSection";

const title = "STEMBotica Learn | Online Coding, Robotics, Electronics & AI Courses";
const description =
  "Explore hands-on online STEM courses in coding, electronics, robotics and AI. Build real projects, practise through interactive challenges and learn at your own pace with STEMBotica.";
const url = siteConfig.subdomainUrl + "/";
export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: url },
  openGraph: {
    title,
    description,
    url,
    type: "website",
    siteName: "STEMBotica Learn",
    locale: "en_IN",
    images: [{ url: url + "images/hero-workshop-v2.webp", alt: "Hands-on STEM workshop" }],
  },
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <LearningRoadmap />
      <FeaturedCourses />
      <CourseKitExplainer />
      <Challenge />
      <ParentOutcomes />
      <Certification />
      <FinalCtaSection />
      <HomeFaqSection />
    </>
  );
}
