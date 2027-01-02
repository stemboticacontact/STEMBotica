import { workspaceHref, type WorkspaceId } from "@/data/workspaces";

// Only carry catalogue paths and the exact checkout path. No origin, query or account routes.
function intent(path: string) {
  return /^\/(?:checkout|courses(?:\/[a-z0-9-]+)?|kits(?:\/[a-z0-9-]+(?:\/guide)?)?)\/?$/.test(
    path,
  )
    ? path
    : "";
}

export function accountLink(
  route: "/login" | "/register" | "/forgot-password",
  path: string,
) {
  return intent(path) ? `${route}?returnTo=${encodeURIComponent(path)}` : route;
}

// Call only with a role verified by the future account service.
export function accountDestination(role: WorkspaceId, path: string) {
  if (/^\/checkout\/?$/.test(path) && role !== "student")
    return workspaceHref(role);
  return intent(path) || workspaceHref(role);
}
