"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const links = [
  ["Services", "services"],
  ["Our team", "team"],
  ["About", "about"],
  ["Contact", "contact"],
] as const;

export function Navigation({ name, base = "" }: { name: string; base?: string }) {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const sentinel = document.getElementById("nav-sentinel");
    if (!sentinel) return;
    const io = new IntersectionObserver(([e]) => setSolid(!e.isIntersecting));
    io.observe(sentinel);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <div id="nav-sentinel" className="absolute top-0 h-24 w-px" aria-hidden />
      <a href="#main" className="fixed top-2 left-2 z-50 -translate-y-20 rounded-full bg-accent px-5 py-3 text-on-accent focus:translate-y-0">
        Skip to content
      </a>
      <header className="fixed inset-x-0 top-3 z-40 px-3 md:top-5 md:px-6">
        <nav
          aria-label="Main"
          className={`mx-auto flex max-w-[86rem] items-center justify-between rounded-full py-1.5 pr-1.5 pl-5 transition-[background-color,box-shadow,backdrop-filter] duration-300 ${
            solid || open ? "bg-raised/85 shadow-[0_12px_40px_-18px_rgb(10_30_40/0.35)] ring-1 ring-line backdrop-blur-xl" : "bg-transparent"
          }`}
        >
          <Link href={base || "/"} className="display truncate text-xl">{name}</Link>
          <div className="hidden items-center gap-8 md:flex">
            {links.map(([label, id]) => (
              <a key={id} href={`${base}#${id}`} className="text-sm text-muted transition-colors duration-200 hover:text-ink">{label}</a>
            ))}
            <a href={`${base}#book`} className="press rounded-full bg-accent px-5 py-3 text-sm font-semibold text-on-accent">Book a consultation</a>
          </div>
          <button
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen(!open)}
            className="press relative size-11 shrink-0 rounded-full bg-ink/8 md:hidden"
          >
            <span className={`absolute left-3.5 h-px w-4 bg-ink transition-transform duration-200 ${open ? "rotate-45" : "-translate-y-1"}`} />
            <span className={`absolute left-3.5 h-px w-4 bg-ink transition-transform duration-200 ${open ? "-rotate-45" : "translate-y-1"}`} />
          </button>
        </nav>
      </header>
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-30 flex flex-col justify-center gap-2 bg-bg/96 px-6 backdrop-blur-xl md:hidden"
          >
            {[...links, ["Book a consultation", "book"] as const].map(([label, id], i) => (
              <motion.a
                key={id}
                href={`${base}#${id}`}
                onClick={() => setOpen(false)}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.04 + i * 0.045, duration: 0.35, ease: [0.23, 1, 0.32, 1] }}
                className="display py-2 text-[2.6rem]"
              >
                {label}
              </motion.a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
