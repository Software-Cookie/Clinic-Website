import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MagneticLink } from "@/components/motion/MagneticLink";
import { SubPage } from "@/components/SubPage";
import { business } from "@/config/business";
import { activeVertical } from "@/config/verticals";

type Props = { params: Promise<{ slug: string }> };
const find = (slug: string) => activeVertical.services.find((s) => s.slug === slug);

export const dynamicParams = false;
export const generateStaticParams = () => activeVertical.services.map((s) => ({ slug: s.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const service = find((await params).slug);
  if (!service) return {};
  const city = business.address.city ? ` in ${business.address.city}` : "";
  return { title: `${service.name}${city}`, description: `${service.summary} ${service.detail}`, alternates: { canonical: `/services/${service.slug}` } };
}

export default async function ServicePage({ params }: Props) {
  const service = find((await params).slug);
  if (!service) notFound();
  const price = business.prices[service.slug];
  return (
    <SubPage>
      <h1 className="display max-w-[14ch] text-[clamp(2.75rem,7vw,6.5rem)]">{service.name}</h1>
      <p className="prose-width mt-8 text-xl leading-relaxed text-muted">{service.summary} {service.detail}</p>
      <h2 className="display mt-16 text-3xl">What's included</h2>
      <ul className="mt-5 grid max-w-xl gap-3 text-lg">
        {service.includes.map((item) => <li key={item} className="border-b border-line pb-3">{item}</li>)}
      </ul>
      {price && <p className="mt-8 text-xl font-semibold">{price}</p>}
      <MagneticLink href={`/?service=${service.slug}#book`} className="mt-10">BOOK A CONSULTATION</MagneticLink>
    </SubPage>
  );
}
