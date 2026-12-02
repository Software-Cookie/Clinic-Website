"use client";

import { useState } from "react";

export function ContactForm({ sensitive, preview }: { sensitive: boolean; preview: boolean }) {
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [message, setMessage] = useState("");

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (preview) {
      setState("error");
      setMessage("This is a preview, so messages aren't sent.");
      return;
    }
    setState("sending");
    const form = e.currentTarget;
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) throw new Error(data.error);
      form.reset();
      setState("sent");
    } catch (err) {
      setState("error");
      setMessage(err instanceof Error && err.message ? err.message : "Your message wasn't sent. Check your connection and try again.");
    }
  }

  if (state === "sent") return <p role="status" className="display text-3xl">Message sent. We'll reply as soon as we can.</p>;

  return (
    <form onSubmit={submit} className="grid gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-1.5 text-sm font-medium">Name<input name="name" className="field" required maxLength={120} autoComplete="name" /></label>
        <label className="grid gap-1.5 text-sm font-medium">Phone<input name="phone" className="field" type="tel" maxLength={30} autoComplete="tel" /></label>
      </div>
      <label className="grid gap-1.5 text-sm font-medium">Email<input name="email" className="field" required type="email" maxLength={200} autoComplete="email" /></label>
      <label className="grid gap-1.5 text-sm font-medium">How can we help?<textarea name="message" className="field min-h-32" required maxLength={2000} /></label>
      <input name="company" tabIndex={-1} autoComplete="off" aria-hidden className="absolute -left-[9999px]" />
      {sensitive && <p className="text-sm text-muted">Please don't include confidential details here. We can discuss them when we speak.</p>}
      {state === "error" && <p role="alert" className="font-medium">{message}</p>}
      <button disabled={state === "sending"} className="press min-h-13 rounded-full bg-accent font-semibold text-on-accent disabled:opacity-60">{state === "sending" ? "Sending message" : "Send message"}</button>
    </form>
  );
}
