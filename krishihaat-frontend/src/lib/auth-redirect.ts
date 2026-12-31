import { DASHBOARD_HREF } from "./constants";
import type { Role } from "@/types";

/** Only allow paths inside this site, so a crafted ?next= link cannot send people elsewhere. */
export function safeNextPath(next: string | null | undefined): string | null {
  if (!next || !next.startsWith("/") || next.startsWith("//") || next.includes("\\")) return null;
  return next;
}

const isRole = (value: unknown): value is Role => value === "user" || value === "operator" || value === "admin";

/** The page to open after logging in: where they were headed, otherwise their own dashboard. */
export function postLoginPath(next: string | null, role: unknown): string {
  return safeNextPath(next) ?? DASHBOARD_HREF[isRole(role) ? role : "user"];
}

/** The page to open after registering: always the dashboard for the account type they chose. */
export function postRegisterPath(role: unknown): string {
  return DASHBOARD_HREF[isRole(role) ? role : "user"];
}
