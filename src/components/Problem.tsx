"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { Vertical } from "@/config/verticals";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function Problem({ vertical }: { vertical: Vertical }) {
  const pin = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(min-width: 900px) and (prefers-reduced-motion: no-preference)", () => {
      const items = gsap.utils.toArray<HTMLElement>("[data-problem]");
      const bar = pin.current?.querySelector("[data-bar]");
      gsap.set(items.slice(1), { autoAlpha: 0, yPercent: 16 });
      const tl = gsap.timeline({
        defaults: { ease: "power2.inOut", duration: 1 },
        scrollTrigger: { trigger: pin.current, pin: true, start: "top top", end: `+=${items.length * 85}%`, scrub: 0.5, anticipatePin: 1 },
      });
      items.slice(1).forEach((item, i) => {
        tl.to(items[i], { autoAlpha: 0, yPercent: -16 }, i + 0.6).to(item, { autoAlpha: 1, yPercent: 0 }, i + 0.85);
      });
      if (bar) tl.fromTo(bar, { scaleY: 1 / items.length }, { scaleY: 1, ease: "none", duration: tl.duration() }, 0);
    });
    return () => mm.revert();
  }, { scope: pin });

  return (
    <section id="problem" aria-labelledby="problem-title">
      <div ref={pin} className="gutter relative flex min-h-[100dvh] flex-col justify-center py-24 max-[899px]:mt-[38dvh] max-[899px]:min-h-0 max-[899px]:rounded-t-[2rem] max-[899px]:bg-bg max-[899px]:py-14">
        <h2 id="problem-title" className="display max-w-[15ch] text-[clamp(2.25rem,4.6vw,4.6rem)]">{vertical.problemTitle}</h2>
        <div className="mt-12 flex gap-6 md:mt-16">
          <span aria-hidden className="relative hidden w-px bg-line min-[900px]:block">
            <span data-bar className="absolute inset-0 origin-top bg-accent" />
          </span>
          <ol className="grid max-w-[33rem] gap-10 min-[900px]:gap-0">
            {vertical.problems.map((p) => (
              <li key={p.title} data-problem className="min-[900px]:col-start-1 min-[900px]:row-start-1">
                <h3 className="display text-[clamp(1.6rem,2.5vw,2.4rem)]">{p.title}</h3>
                <p className="mt-3 text-lg leading-relaxed text-muted">{p.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
