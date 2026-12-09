"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { readDemoRole } from "@/lib/demo-session";
import { workspaceHref, type WorkspaceId } from "@/data/workspaces";
import { WorkspacePreview } from "./WorkspacePreview";

export function WorkspaceGate({ role }: { role?: WorkspaceId }) {
  const router = useRouter();
  const [showWorkspace, setShowWorkspace] = useState(false);

  useEffect(() => {
    function checkSession() {
      let current;
      try { current = readDemoRole(); } catch { /* Storage is unavailable. */ }
      setShowWorkspace(Boolean(role && current === role));
      if (!current) router.replace("/login");
      else if (current !== role) router.replace(workspaceHref(current));
    }
    checkSession();
    window.addEventListener("pageshow", checkSession);
    return () => window.removeEventListener("pageshow", checkSession);
  }, [role, router]);

  return showWorkspace && role ? <WorkspacePreview role={role} /> : <p role="status" className="mx-auto max-w-5xl px-4 py-12">Opening your workspace…</p>;
}
