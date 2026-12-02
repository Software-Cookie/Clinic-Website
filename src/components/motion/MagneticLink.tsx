"use client";

import Link from "next/link";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const MotionLink = motion.create(Link);

type Props = { href: string; children: React.ReactNode; variant?: "solid" | "ghost"; className?: string };

export function MagneticLink({ href, children, variant = "solid", className = "" }: Props) {
  const reduce = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 220, damping: 20, mass: 0.4 });
  const y = useSpring(my, { stiffness: 220, damping: 20, mass: 0.4 });

  const style =
    variant === "solid"
      ? "bg-accent text-on-accent"
      : "bg-transparent text-ink ring-1 ring-inset ring-line hover:ring-ink/40";
  const well = variant === "solid" ? "bg-on-accent/15" : "bg-ink/8";

  return (
    <MotionLink
      href={href}
      style={reduce ? undefined : { x, y }}
      onPointerMove={(e) => {
        if (reduce || e.pointerType !== "mouse") return;
        const r = e.currentTarget.getBoundingClientRect();
        mx.set((e.clientX - r.left - r.width / 2) * 0.16);
        my.set((e.clientY - r.top - r.height / 2) * 0.28);
      }}
      onPointerLeave={() => {
        mx.set(0);
        my.set(0);
      }}
      whileTap={reduce ? undefined : { scale: 0.97 }}
      className={`group inline-flex min-h-13 items-center justify-between gap-4 rounded-full py-1.5 pr-1.5 pl-6 text-sm font-semibold tracking-wide ${style} ${className}`}
    >
      {children}
      <span className={`grid size-10 shrink-0 place-items-center rounded-full transition-transform duration-200 ease-out-strong group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${well}`}>
        <ArrowUpRight aria-hidden size={18} strokeWidth={1.4} />
      </span>
    </MotionLink>
  );
}
