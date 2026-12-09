import { workspaceIds, type WorkspaceId } from "@/data/workspaces";

const sessionKey = "stembotica-demo-account";
export const demoPassword = "STEM-demo-2026";

export function readDemoRole() {
  const role = sessionStorage.getItem(sessionKey);
  return workspaceIds.find(id => id === role);
}

export function setDemoRole(role: WorkspaceId) {
  sessionStorage.setItem(sessionKey, role);
}

export function clearDemoRole() {
  sessionStorage.removeItem(sessionKey);
}
