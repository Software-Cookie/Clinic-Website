import { NextResponse } from "next/server";

const fail = (error: string, status: number) => NextResponse.json({ error }, { status });

export async function POST(req: Request) {
  const b = (await req.json().catch(() => null)) as Record<string, unknown> | null;
  if (!b) return fail("The message was invalid.", 400);
  const text = (k: string, max: number) => (typeof b[k] === "string" ? (b[k] as string).trim().slice(0, max) : "");

  // Bots fill the hidden field. Report success so they don't retry.
  if (text("company", 100)) return NextResponse.json({ ok: true });

  const lead = { name: text("name", 120), email: text("email", 200), phone: text("phone", 30), message: text("message", 2000) };
  if (!lead.name || !lead.message) return fail("Enter your name and a message.", 400);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(lead.email)) return fail("Enter a valid email address.", 400);

  const url = process.env.LEAD_WEBHOOK_URL;
  if (!url) return fail("The contact form isn't connected yet. Please call or email us.", 503);

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...lead, receivedAt: new Date().toISOString() }),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) throw new Error();
    return NextResponse.json({ ok: true });
  } catch {
    return fail("Your message wasn't sent. Try again, or call us.", 502);
  }
}
