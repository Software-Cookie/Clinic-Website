import { NextResponse } from "next/server";
import { calFetch, eventTypeId, validZone } from "@/lib/cal";

const fail = (error: string, status: number) => NextResponse.json({ error }, { status });

export async function POST(req: Request) {
  const b = (await req.json().catch(() => null)) as Record<string, unknown> | null;
  if (!b) return fail("The booking request was invalid.", 400);
  const text = (k: string, max: number) => (typeof b[k] === "string" ? (b[k] as string).trim().slice(0, max) : "");
  const [service, member, start, timeZone, name, email, phone] = [
    text("service", 80), text("member", 80), text("start", 40), text("timeZone", 60), text("name", 120), text("email", 200), text("phone", 30),
  ];

  const id = eventTypeId(service, member || null);
  if (!id) return fail("Online booking is not connected.", 503);
  if (!name) return fail("Enter your full name.", 400);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return fail("Enter a valid email address.", 400);
  if (!/^\+?[\d\s()-]{7,20}$/.test(phone)) return fail("Enter your phone number with its country code, for example +91 98765 43210.", 400);
  if (Number.isNaN(Date.parse(start)) || Date.parse(start) < Date.now()) return fail("That time has passed. Choose another.", 400);
  if (!validZone(timeZone)) return fail("Invalid time zone.", 400);

  const normalized = phone.replace(/[\s()-]/g, "");
  try {
    const res = await calFetch("/bookings", "2024-08-13", {
      method: "POST",
      body: JSON.stringify({
        start: new Date(start).toISOString(),
        eventTypeId: id,
        attendee: { name, email, timeZone, phoneNumber: normalized, language: "en" },
      }),
    });
    if (res.status === 400 || res.status === 409) return fail("That time was just taken. Go back and choose another.", 409);
    if (!res.ok) return fail("The booking couldn't be completed. Try again, or call us.", 502);
    const data = (await res.json()) as { data?: { uid?: string } };
    return NextResponse.json({ reference: data.data?.uid ?? "confirmed" });
  } catch {
    return fail("The booking couldn't be completed. Try again, or call us.", 502);
  }
}
