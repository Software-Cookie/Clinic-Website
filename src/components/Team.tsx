import Image from "next/image";
import Link from "next/link";
import { business } from "@/config/business";
import type { Vertical } from "@/config/verticals";
import { SetupNote } from "./SetupNote";

export function Team({ vertical, showSetup }: { vertical: Vertical; showSetup: boolean }) {
  const { team } = business;
  if (!team.length && !showSetup) return null;
  return (
    <section id="team" aria-labelledby="team-title" className="gutter relative bg-raised py-28 md:py-40">
      <h2 id="team-title" className="display max-w-[16ch] text-[clamp(2.25rem,4.6vw,4.6rem)]">The people looking after you</h2>
      {!team.length && (
        <div className="mt-10"><SetupNote show={showSetup}>Add each {vertical.label.toLowerCase()} professional, with a real photo and verified qualifications, to the team list in src/config/business.ts.</SetupNote></div>
      )}
      <ul className="mt-14 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
        {team.map((m) => (
          <li key={m.slug}>
            <Link href={`/team/${m.slug}`} className="group block">
              <span className="relative block aspect-[4/5] overflow-hidden rounded-[1.75rem]">
                <Image src={m.photo} alt={`Portrait of ${m.name}`} fill sizes="(min-width:1024px) 30vw, (min-width:640px) 45vw, 92vw" className="object-cover transition-transform duration-500 ease-out-strong group-hover:scale-[1.03]" />
              </span>
              <span className="display mt-5 block text-3xl">{m.name}</span>
              <span className="mt-1 block text-muted">{m.role}</span>
              {m.qualifications.length > 0 && <span className="mt-1 block text-sm text-muted">{m.qualifications.join(", ")}</span>}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
