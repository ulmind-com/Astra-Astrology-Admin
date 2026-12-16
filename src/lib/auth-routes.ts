import type { UserRole } from "@/types";

/** Canonical landing/home route inside the portal for each role. */
export function homeRouteForRole(role?: UserRole | string | null): string {
  if (role === "astrologer") return "/me";
  if (role === "purohit") return "/purohit-dashboard";
  return "/dashboard";
}
