"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Check, ChevronLeft, LoaderCircle } from "lucide-react";
import type { TeamMember } from "@/config/business";
import type { Service } from "@/config/verticals";

type Slots = Record<string, string[]>;
type Load = "idle" | "loading" | "ready" | "unavailable" | "error";

const zone = () => Intl.DateTimeFormat().resolvedOptions().timeZone;
const dayLabel = (d: string) => new Date(`${d}T12:00:00`).toLocaleDateString(undefined, { weekday: "short", day: "numeric", month: "short" });
const timeLabel = (iso: string) => new Date(iso).toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit" });

function Choice({ selected, onClick, title, note }: { selected: boolean; onClick: () => void; title: string; note?: string }) {
  return (
    <button type="button" aria-pressed={selected} onClick={onClick}
      className={`press flex min-h-16 w-full items-center justify-between gap-4 rounded-2xl border px-5 py-3 text-left ${selected ? "border-accent bg-accent text-on-accent" : "border-line bg-raised hover:border-ink/40"}`}>
      <span><span className="block font-semibold">{title}</span>{note && <span className={`mt-0.5 block text-sm ${selected ? "opacity-85" : "text-muted"}`}>{note}</span>}</span>
      {selected && <Check aria-hidden size={18} strokeWidth={1.6} />}
    </button>
  );
}

export function Booking({ services, team, preview }: { services: Service[]; team: TeamMember[]; preview: boolean }) {
  const steps = useMemo(() => ["Service", ...(team.length ? ["Professional"] : []), "Date and time", "Your details"], [team.length]);
  const reduce = useReducedMotion();
  const [step, setStep] = useState(0);
  const [service, setService] = useState<Service | null>(null);
  const [member, setMember] = useState<TeamMember | null>(null);
  const [slots, setSlots] = useState<Slots>({});
  const [load, setLoad] = useState<Load>("idle");
  const [day, setDay] = useState("");
  const [time, setTime] = useState("");
  const [form, setForm] = useState({ name: "", email: "", phone: "", consent: false });
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [confirmed, setConfirmed] = useState("");
  const current = steps[step];

  useEffect(() => {
    const pick = (slug: string | null) => {
      const found = services.find((s) => s.slug === slug);
      if (found) { setService(found); setStep(team.length ? 1 : steps.indexOf("Date and time")); setTime(""); setDay(""); }
    };
    pick(new URLSearchParams(location.search).get("service"));
    const onChoose = (e: Event) => pick((e as CustomEvent<string>).detail);
    window.addEventListener("choose-service", onChoose);
    return () => window.removeEventListener("choose-service", onChoose);
  }, [services, steps, team.length]);

  const fetchSlots = useCallback(async () => {
    if (!service) return;
    if (preview) { setLoad("unavailable"); return; }
    setLoad("loading");
    try {
      const q = new URLSearchParams({ service: service.slug, timeZone: zone() });
      if (member) q.set("member", member.slug);
      const res = await fetch(`/api/booking/slots?${q}`);
      if (res.status === 503) { setLoad("unavailable"); return; }
      if (!res.ok) throw new Error();
      const data = (await res.json()) as { slots: Slots };
      setSlots(data.slots);
      setDay(Object.keys(data.slots)[0] ?? "");
      setLoad("ready");
    } catch { setLoad("error"); }
  }, [service, member, preview]);

  useEffect(() => { if (current === "Date and time") void fetchSlots(); }, [current, fetchSlots]);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!service || !time) return;
    setSending(true);
    setError("");
    try {
      const res = await fetch("/api/booking/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ service: service.slug, member: member?.slug, start: time, timeZone: zone(), name: form.name, email: form.email, phone: form.phone }),
      });
      const data = (await res.json()) as { reference?: string; error?: string };
      if (!res.ok) throw new Error(data.error);
      setConfirmed(data.reference ?? "confirmed");
    } catch (err) {
      setError(err instanceof Error && err.message ? err.message : "The booking didn't go through. Check your connection and try again.");
    } finally { setSending(false); }
  }

  if (confirmed) {
    return (
      <div role="status" className="rounded-[1.75rem] bg-raised p-7 md:p-10">
        <span className="grid size-12 place-items-center rounded-full bg-accent text-on-accent"><Check aria-hidden size={22} strokeWidth={1.6} /></span>
        <h3 className="display mt-6 text-4xl">Your consultation is booked</h3>
        <p className="mt-4 text-lg leading-relaxed text-muted">{service?.name}{member ? ` with ${member.name}` : ""}, {new Date(time).toLocaleString(undefined, { dateStyle: "full", timeStyle: "short" })}.</p>
        <p className="mt-2 text-muted">We've sent the details to {form.email}. Your reference is {confirmed}.</p>
      </div>
    );
  }

  return (
    <div className="rounded-[1.75rem] bg-raised p-5 md:p-9">
      <ol className="flex gap-1.5" aria-label={`Step ${step + 1} of ${steps.length}: ${current}`}>
        {steps.map((s, i) => <li key={s} className={`h-1 flex-1 rounded-full transition-colors duration-300 ${i <= step ? "bg-accent" : "bg-line"}`}><span className="sr-only">{s}</span></li>)}
      </ol>
      <div className="mt-6 flex min-h-11 items-center justify-between gap-3">
        <h3 className="display text-3xl">{current === "Service" ? "What do you need help with?" : current === "Professional" ? "Who would you like to see?" : current === "Date and time" ? "Choose a time" : "Your details"}</h3>
        {step > 0 && <button type="button" onClick={() => { setStep(step - 1); setError(""); }} className="press inline-flex min-h-11 shrink-0 items-center gap-1 rounded-full px-3 text-sm font-semibold hover:bg-ink/6"><ChevronLeft aria-hidden size={16} strokeWidth={1.5} />Back</button>}
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div key={current} initial={reduce ? { opacity: 0 } : { opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }} className="mt-6">
          {current === "Service" && (
            <div className="grid gap-2.5">
              {services.map((s) => <Choice key={s.slug} title={s.name} note={s.summary} selected={service?.slug === s.slug} onClick={() => { setService(s); setTime(""); setStep(1); }} />)}
            </div>
          )}

          {current === "Professional" && (
            <div className="grid gap-2.5">
              <Choice title="First available" selected={!member} onClick={() => { setMember(null); setStep(2); }} />
              {team.map((m) => <Choice key={m.slug} title={m.name} note={m.role} selected={member?.slug === m.slug} onClick={() => { setMember(m); setTime(""); setStep(2); }} />)}
            </div>
          )}

          {current === "Date and time" && (
            <div aria-live="polite">
              {load === "loading" && <p className="flex items-center gap-2 text-muted"><LoaderCircle aria-hidden className="animate-spin" size={18} strokeWidth={1.5} />Checking live availability</p>}
              {load === "unavailable" && (
                <div className="rounded-2xl border border-dashed border-ink/30 p-5">
                  <p className="font-semibold">Online booking isn't connected yet.</p>
                  <p className="mt-1 leading-relaxed text-muted">Times appear here only when they come from the real calendar. Use the contact details below to arrange your {service?.name.toLowerCase()} appointment.</p>
                  <a href="#contact" className="mt-3 inline-block font-semibold underline underline-offset-4">Go to contact options</a>
                </div>
              )}
              {load === "error" && (
                <div role="alert"><p>Availability couldn't be loaded.</p><button type="button" onClick={() => void fetchSlots()} className="mt-2 min-h-11 font-semibold underline underline-offset-4">Try again</button></div>
              )}
              {load === "ready" && !Object.keys(slots).length && <p className="text-muted">No times are open in the next two weeks. Call or message us and we'll help you find one.</p>}
              {load === "ready" && Object.keys(slots).length > 0 && (
                <>
                  <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-2" role="group" aria-label="Available dates">
                    {Object.keys(slots).map((d) => <button key={d} type="button" aria-pressed={day === d} onClick={() => { setDay(d); setTime(""); }} className={`press min-h-12 shrink-0 rounded-full border px-4 text-sm font-semibold ${day === d ? "border-accent bg-accent text-on-accent" : "border-line"}`}>{dayLabel(d)}</button>)}
                  </div>
                  <div className="mt-4 grid grid-cols-3 gap-2 sm:grid-cols-4" role="group" aria-label="Available times">
                    {(slots[day] ?? []).map((t) => <button key={t} type="button" aria-pressed={time === t} onClick={() => setTime(t)} className={`press min-h-12 rounded-xl border text-sm font-medium ${time === t ? "border-accent bg-accent text-on-accent" : "border-line"}`}>{timeLabel(t)}</button>)}
                  </div>
                  <button type="button" disabled={!time} onClick={() => setStep(step + 1)} className="press mt-6 min-h-13 w-full rounded-full bg-accent font-semibold text-on-accent disabled:opacity-40">Continue</button>
                </>
              )}
            </div>
          )}

          {current === "Your details" && (
            <form onSubmit={submit} className="grid gap-4">
              <p className="text-muted">{service?.name}, {new Date(time).toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" })}</p>
              <label className="grid gap-1.5 text-sm font-medium">Full name<input className="field" required autoComplete="name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></label>
              <label className="grid gap-1.5 text-sm font-medium">Email<input className="field" required type="email" autoComplete="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></label>
              <label className="grid gap-1.5 text-sm font-medium">Phone<input className="field" required type="tel" autoComplete="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} /></label>
              <label className="flex items-start gap-3 text-sm leading-relaxed text-muted"><input type="checkbox" required className="mt-1 size-4 accent-[var(--accent)]" checked={form.consent} onChange={(e) => setForm({ ...form, consent: e.target.checked })} />I agree to my details being used to arrange this appointment.</label>
              {error && <p role="alert" className="font-medium">{error}</p>}
              <button disabled={sending} className="press min-h-13 rounded-full bg-accent font-semibold text-on-accent disabled:opacity-60">{sending ? "Confirming your appointment" : "Confirm appointment"}</button>
            </form>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
