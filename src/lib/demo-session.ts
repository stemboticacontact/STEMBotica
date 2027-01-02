import { clearSampleCheckoutAccount } from "./checkout-account";
import { workspaceIds, type WorkspaceId } from "@/data/workspaces";

const sessionKey = "stembotica-demo-account";

export function readDemoRole() {
  if (process.env.NEXT_PUBLIC_RELEASE_MODE !== "testing") return undefined;
  let role;
  try {
    role = sessionStorage.getItem(sessionKey);
  } catch {
    return undefined;
  }
  return workspaceIds.find((id) => id === role);
}

export function setDemoRole(role: WorkspaceId) {
  if (process.env.NEXT_PUBLIC_RELEASE_MODE !== "testing") return;
  if (role !== "student") clearSampleCheckoutAccount();
  sessionStorage.setItem(sessionKey, role);
  window.dispatchEvent(new Event("demo-role"));
}

export function clearDemoRole() {
  sessionStorage.removeItem(sessionKey);
  clearSampleCheckoutAccount();
  window.dispatchEvent(new Event("demo-role"));
}
