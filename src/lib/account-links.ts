import { workspaceHref, type WorkspaceId } from "@/data/workspaces";

// Only carry public catalogue paths. Never forward an origin, query or account route.
function intent(path: string) {
  return /^\/(?:courses(?:\/[a-z0-9-]+)?|kits(?:\/[a-z0-9-]+(?:\/guide)?)?)\/?$/.test(path) ? path : "";
}

export function accountLink(route: "/login" | "/register" | "/forgot-password", path: string) {
  return intent(path) ? `${route}?returnTo=${encodeURIComponent(path)}` : route;
}

// Call only with a role verified by the future account service.
export function accountDestination(role: WorkspaceId, path: string) {
  return intent(path) || workspaceHref(role);
}
