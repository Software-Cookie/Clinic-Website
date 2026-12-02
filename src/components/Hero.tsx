import { MagneticLink } from "./motion/MagneticLink";
import { business } from "@/config/business";
import type { Vertical } from "@/config/verticals";

const lines = ["EXPERTISE", "YOU CAN TRUST.", "SERVICE", "YOU DESERVE."];

export function Hero({ vertical }: { vertical: Vertical }) {
  const proof = [
    ...business.stats.slice(0, 2).map((s) => `${s.value.toLocaleString()}${s.suffix ?? ""} ${s.label}`),
    ...business.credentials.slice(0, 2),
  ];
  return (
    <section id="hero" aria-label={vertical.sceneAlt} className="gutter relative flex min-h-[100dvh] flex-col justify-end pt-[38dvh] pb-24 md:justify-center md:pt-28 md:pb-16">
      <h1 className="display text-[9.1vw] md:text-[clamp(3.1rem,5.9vw,6.6rem)]">
        {lines.map((line, i) => (
          <span key={line} className="line-mask">
            <span className="line-rise" style={{ "--i": i } as React.CSSProperties}>{line}</span>
          </span>
        ))}
      </h1>
      <div className="fade-late mt-7 max-w-[34rem]">
        <p className="text-lg leading-relaxed text-muted">
          Professional solutions, personalized attention, and a commitment to delivering exceptional results.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
          {/* On phones the sticky bar already carries this action. */}
          <MagneticLink href="#book" className="max-md:hidden">BOOK A CONSULTATION</MagneticLink>
          <MagneticLink href="#services" variant="ghost">EXPLORE OUR SERVICES</MagneticLink>
        </div>
        {proof.length > 0 && (
          <ul className="mt-8 flex flex-wrap gap-x-7 gap-y-2 text-sm text-muted">
            {proof.map((item) => <li key={item}>{item}</li>)}
          </ul>
        )}
      </div>
    </section>
  );
}
