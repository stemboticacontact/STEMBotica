import type { Metadata } from "next";
import { WorkspaceGate } from "@/components/workspaces/WorkspaceGate";

export const metadata: Metadata = {
  title: "Your Workspace",
  robots: { index: false },
};

export default function DashboardPage() {
  return <WorkspaceGate />;
}
