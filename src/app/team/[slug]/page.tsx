import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { MagneticLink } from "@/components/motion/MagneticLink";
import { SubPage } from "@/components/SubPage";
import { business } from "@/config/business";

type Props = { params: Promise<{ slug: string }> };
const find = (slug: string) => business.team.find((m) => m.slug === slug);

export const dynamicParams = true;
export const generateStaticParams = () => business.team.map((m) => ({ slug: m.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const member = find((await params).slug);
  return member ? { title: `${member.name}, ${member.role}`, description: member.bio } : {};
}

export default async function TeamPage({ params }: Props) {
  const member = find((await params).slug);
  if (!member) notFound();
  return (
    <SubPage>
      <div className="grid gap-12 lg:grid-cols-[0.8fr_1fr] lg:gap-24">
        <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem]">
          <Image src={member.photo} alt={`Portrait of ${member.name}`} fill priority sizes="(min-width:1024px) 40vw, 92vw" className="object-cover" />
        </div>
        <div>
          <h1 className="display text-[clamp(2.75rem,6vw,5.5rem)]">{member.name}</h1>
          <p className="mt-3 text-xl text-muted">{member.role}</p>
          {member.bio && <p className="prose-width mt-8 text-lg leading-relaxed">{member.bio}</p>}
          {member.experience && <p className="mt-6 text-lg">{member.experience}</p>}
          {member.qualifications.length > 0 && <><h2 className="display mt-10 text-3xl">Qualifications</h2><ul className="mt-3 grid gap-1 text-lg text-muted">{member.qualifications.map((q) => <li key={q}>{q}</li>)}</ul></>}
          {member.expertise.length > 0 && <><h2 className="display mt-10 text-3xl">Areas of expertise</h2><ul className="mt-4 flex flex-wrap gap-2">{member.expertise.map((e) => <li key={e} className="rounded-full bg-ink/6 px-4 py-2 text-sm">{e}</li>)}</ul></>}
          <MagneticLink href="/#book" className="mt-10">BOOK A CONSULTATION</MagneticLink>
        </div>
      </div>
    </SubPage>
  );
}
