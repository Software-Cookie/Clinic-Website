import Image from "next/image";
import { business } from "@/config/business";
import type { Vertical } from "@/config/verticals";
import { SetupNote } from "./SetupNote";

export function About({ vertical, showSetup }: { vertical: Vertical; showSetup: boolean }) {
  const { history, mission, vision, values, facilities } = business.story;
  const blocks = [["Our story", history], ["Mission", mission], ["Vision", vision]].filter(([, text]) => text);

  return (
    <section id="about" aria-labelledby="about-title" className="gutter relative bg-raised py-28 md:py-40">
      <div className="grid gap-14 lg:grid-cols-[1.05fr_1fr] lg:gap-24">
        <h2 id="about-title" className="display max-w-[12ch] text-[clamp(2.25rem,4.6vw,4.6rem)]">How we work with you</h2>
        <ol className="grid gap-9">
          {vertical.approach.map((step, i) => (
            <li key={step.title} className="grid grid-cols-[2.5rem_1fr] gap-2">
              <span aria-hidden className="display pt-1 text-2xl text-accent">{i + 1}</span>
              <div><h3 className="display text-3xl">{step.title}</h3><p className="mt-2 text-lg leading-relaxed text-muted">{step.body}</p></div>
            </li>
          ))}
        </ol>
      </div>

      {blocks.length > 0 && (
        <div className="mt-24 grid gap-12 md:grid-cols-3">
          {blocks.map(([title, text]) => <div key={title}><h3 className="display text-3xl">{title}</h3><p className="mt-3 leading-relaxed text-muted">{text}</p></div>)}
        </div>
      )}
      {values.length > 0 && <ul className="mt-12 flex flex-wrap gap-2">{values.map((v) => <li key={v} className="rounded-full bg-ink/6 px-4 py-2 text-sm">{v}</li>)}</ul>}
      {facilities.length > 0 && (
        <ul className="mt-20 grid gap-6 md:grid-cols-[1.4fr_1fr]">
          {facilities.map((f) => (
            <li key={f.title}>
              <span className="relative block aspect-[16/10] overflow-hidden rounded-[1.75rem]"><Image src={f.image} alt={f.alt} fill sizes="(min-width:768px) 55vw, 92vw" className="object-cover" /></span>
              <p className="mt-3 text-muted">{f.title}</p>
            </li>
          ))}
        </ul>
      )}
      {!blocks.length && (
        <div className="mt-16"><SetupNote show={showSetup}>Add your history, mission, vision, values and facility photos in src/config/business.ts.</SetupNote></div>
      )}
    </section>
  );
}
