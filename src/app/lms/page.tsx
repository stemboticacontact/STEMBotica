import type { Metadata } from "next";
import { RoboticsLms } from "@/components/workspaces/RoboticsLms";

export const metadata: Metadata = {
  title: "Intro to Robotics · Learning Workspace",
  robots: { index: false },
};

export default function LmsPage() {
  return <RoboticsLms />;
}
