"use client";
import { useEffect, useState } from "react";
import { readDemoRole } from "./demo-session";
import { release } from "@/data/release";
import type { WorkspaceId } from "@/data/workspaces";

export function useSandbox() {
  const [role, setRole] = useState<WorkspaceId>();
  useEffect(() => {
    function sync() {
      if (release.allowSandbox) setRole(readDemoRole());
    }
    sync();
    window.addEventListener("demo-role", sync);
    return () => window.removeEventListener("demo-role", sync);
  }, []);
  return { role, testing: release.mode === "testing" || Boolean(role) };
}
