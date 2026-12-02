import { NextResponse, type NextRequest } from "next/server";
import { calFetch, eventTypeId, validZone } from "@/lib/cal";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const q = req.nextUrl.searchParams;
  const timeZone = q.get("timeZone") ?? "UTC";
  const id = eventTypeId(q.get("service") ?? "", q.get("member"));
  if (!id) return NextResponse.json({ error: "Online booking is not connected." }, { status: 503 });
  if (!validZone(timeZone)) return NextResponse.json({ error: "Invalid time zone." }, { status: 400 });

  const start = new Date();
  const end = new Date(start.getTime() + 14 * 864e5);
  const params = new URLSearchParams({ eventTypeId: String(id), start: start.toISOString(), end: end.toISOString(), timeZone });

  try {
    const res = await calFetch(`/slots?${params}`, "2024-09-04");
    if (!res.ok) return NextResponse.json({ error: "Availability could not be loaded." }, { status: 502 });
    const body = (await res.json()) as { data: Record<string, { start: string }[]> };
    const slots = Object.fromEntries(Object.entries(body.data).map(([day, list]) => [day, list.map((s) => s.start)]));
    return NextResponse.json({ slots }, { headers: { "Cache-Control": "no-store" } });
  } catch {
    return NextResponse.json({ error: "Availability could not be loaded." }, { status: 502 });
  }
}
