"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { readDemoRole } from "@/lib/demo-session";
import { workspaceHref, type WorkspaceId } from "@/data/workspaces";
import { WorkspacePreview } from "./WorkspacePreview";

const StudentPreview =
  process.env.NEXT_PUBLIC_RELEASE_MODE === "testing"
    ? dynamic(() => import("../student/StudentPreview"), { ssr: false })
    : null;

const SchoolAdmin =
  process.env.NEXT_PUBLIC_RELEASE_MODE === "testing"
    ? dynamic(() => import("../school-admin/SchoolAdmin"), { ssr: false })
    : null;

const PlatformAdmin =
  process.env.NEXT_PUBLIC_STUDENT_PREVIEW === "true"
    ? dynamic(() => import("../platform-admin/PlatformAdmin"), { ssr: false })
    : null;

export function WorkspaceGate({ role }: { role?: WorkspaceId }) {
  const router = useRouter();
  const [showWorkspace, setShowWorkspace] = useState(false);

  const administration = role === "platform-admin" || role === "super-admin";
  const direct =
    process.env.NEXT_PUBLIC_STUDENT_PREVIEW === "true" &&
    ((role === "student" && !!StudentPreview) ||
      (role === "school-admin" && !!SchoolAdmin) ||
      (administration && !!PlatformAdmin));
  useEffect(() => {
    if (direct) return;
    function checkSession() {
      let current;
      try {
        current = readDemoRole();
      } catch {
        /* Storage is unavailable. */
      }
      setShowWorkspace(Boolean(role && current === role && !administration));
      if (!current || (administration && current === role))
        router.replace("/login");
      else if (current !== role) router.replace(workspaceHref(current));
    }
    checkSession();
    window.addEventListener("pageshow", checkSession);
    return () => window.removeEventListener("pageshow", checkSession);
  }, [administration, direct, role, router]);

  if (StudentPreview && role === "student" && (direct || showWorkspace))
    return <StudentPreview direct={direct} />;
  if (SchoolAdmin && role === "school-admin" && (direct || showWorkspace))
    return <SchoolAdmin direct={direct} />;
  if (PlatformAdmin && administration && direct)
    return <PlatformAdmin role={role} />;
  return showWorkspace && role ? (
    <WorkspacePreview role={role} />
  ) : (
    <p role="status" className="mx-auto max-w-5xl px-4 py-12">
      Opening your workspace…
    </p>
  );
}
