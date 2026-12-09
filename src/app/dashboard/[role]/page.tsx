import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { WorkspacePreview } from "@/components/workspaces/WorkspacePreview";
import { workspaceIds, workspaces, type WorkspaceId } from "@/data/workspaces";

type PageProps = { params: Promise<{ role: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return workspaceIds.map((role) => ({ role }));
}

async function getRole(params: PageProps["params"]) {
  const { role } = await params;
  const id = workspaceIds.find((id) => id === role);
  if (!id) notFound();
  return id;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const id = await getRole(params);
  return { title: `${workspaces[id].title} Workspace Preview`, robots: { index: false } };
}

export default async function RoleWorkspacePage({ params }: PageProps) {
  const id: WorkspaceId = await getRole(params);
  return <WorkspacePreview role={id} />;
}
