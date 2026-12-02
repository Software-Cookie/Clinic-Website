"use client";

import Link from "next/link";
import { useState } from "react";
import { Plus } from "lucide-react";
import { business } from "@/config/business";
import type { Vertical } from "@/config/verticals";
import { story } from "./three/story";

export function Services({ vertical, base = "" }: { vertical: Vertical; base?: string }) {
  const [open, setOpen] = useState(0);
  const select = (i: number) => {
    setOpen(i);
    story.focus = i;
  };

  return (
    <section id="solution" aria-labelledby="solution-title" className="relative min-h-[100dvh] min-[900px]:px-[clamp(1rem,4.5vw,4.5rem)] min-[900px]:py-40 max-[899px]:pt-[38dvh]">
      <div id="services" className="max-w-[43rem] max-[899px]:max-w-none max-[899px]:rounded-t-[2rem] max-[899px]:bg-bg max-[899px]:px-4 max-[899px]:py-14">
        <h2 id="solution-title" className="display text-[clamp(2.25rem,4.6vw,4.6rem)]">{vertical.solutionTitle}</h2>
        <p className="mt-5 max-w-[34rem] text-lg leading-relaxed text-muted">{vertical.solutionBody}</p>

        <ul className="mt-12 border-t border-line">
          {vertical.services.map((s, i) => {
            const expanded = open === i;
            const price = business.prices[s.slug];
            return (
              <li key={s.slug} className="border-b border-line" onPointerEnter={(e) => e.pointerType === "mouse" && (story.focus = i)}>
                <h3>
                  <button
                    type="button"
                    aria-expanded={expanded}
                    aria-controls={`service-${s.slug}`}
                    onClick={() => select(i)}
                    className="flex min-h-20 w-full items-center justify-between gap-5 py-4 text-left"
                  >
                    <span className={`display text-[clamp(1.5rem,2.5vw,2.35rem)] transition-colors duration-200 ${expanded ? "text-accent" : ""}`}>{s.name}</span>
                    <Plus aria-hidden size={22} strokeWidth={1.2} className={`shrink-0 transition-transform duration-300 ease-out-strong ${expanded ? "rotate-45" : ""}`} />
                  </button>
                </h3>
                <div id={`service-${s.slug}`} className={`grid transition-[grid-template-rows] duration-300 ease-drawer ${expanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                  <div className={`overflow-hidden ${expanded ? "" : "invisible"}`}>
                    <div className="pb-7">
                      <p className="max-w-[36rem] leading-relaxed text-muted">{s.summary} {s.detail}</p>
                      <ul className="mt-4 flex flex-wrap gap-2">
                        {s.includes.map((item) => <li key={item} className="rounded-full bg-ink/6 px-3.5 py-1.5 text-sm">{item}</li>)}
                      </ul>
                      {price && <p className="mt-4 font-semibold">{price}</p>}
                      <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2">
                        <a
                          href={`${base}#book`}
                          onClick={() => window.dispatchEvent(new CustomEvent("choose-service", { detail: s.slug }))}
                          className="press inline-flex min-h-11 items-center rounded-full bg-accent px-5 text-sm font-semibold text-on-accent"
                        >
                          Book consultation
                        </a>
                        {!base && (
                          <Link href={`/services/${s.slug}`} className="inline-flex min-h-11 items-center text-sm font-semibold underline decoration-line underline-offset-4 hover:decoration-ink">
                            Learn more about {s.name.toLowerCase()}
                          </Link>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
