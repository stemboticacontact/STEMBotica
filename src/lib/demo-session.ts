import { workspaceIds, type WorkspaceId } from "@/data/workspaces";

const sessionKey = "stembotica-demo-account";
export const demoPassword = "STEM-demo-2026";

export function readDemoRole() {
  let role;
  try { role = sessionStorage.getItem(sessionKey); } catch { return undefined; }
  return workspaceIds.find(id => id === role);
}

export function setDemoRole(role: WorkspaceId) {
  sessionStorage.setItem(sessionKey, role);
  window.dispatchEvent(new Event("demo-role"));
}

export function clearDemoRole() {
  sessionStorage.removeItem(sessionKey);
  window.dispatchEvent(new Event("demo-role"));
}
