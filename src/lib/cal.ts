import { activeVertical } from "@/config/verticals";
import { business } from "@/config/business";

const API = "https://api.cal.com/v2";

export function eventTypeId(service: string, member?: string | null): number | null {
  if (!process.env.CAL_API_KEY) return null;
  if (!activeVertical.services.some((s) => s.slug === service)) return null;
  if (member && !business.team.some((m) => m.slug === member)) return null;
  try {
    const map = JSON.parse(process.env.CAL_EVENT_TYPES || "{}") as Record<string, number>;
    return (member ? map[`${service}:${member}`] : undefined) ?? map[service] ?? null;
  } catch {
    return null;
  }
}

export function calFetch(path: string, version: string, init?: RequestInit) {
  return fetch(`${API}${path}`, {
    ...init,
    cache: "no-store",
    signal: AbortSignal.timeout(10000),
    headers: {
      Authorization: `Bearer ${process.env.CAL_API_KEY}`,
      "cal-api-version": version,
      "Content-Type": "application/json",
    },
  });
}

export const validZone = (tz: string) => {
  try {
    new Intl.DateTimeFormat("en", { timeZone: tz });
    return true;
  } catch {
    return false;
  }
};
