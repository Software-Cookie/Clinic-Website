import { About } from "./About";
import { Booking } from "./Booking";
import { Contact } from "./Contact";
import { Footer, MobileBar } from "./Footer";
import { Hero } from "./Hero";
import { Navigation } from "./Navigation";
import { Problem } from "./Problem";
import { Services } from "./Services";
import { Team } from "./Team";
import { Testimonials } from "./Testimonials";
import { LazyStage } from "./three/LazyStage";
import { addressLine, business, siteUrl } from "@/config/business";
import type { Vertical } from "@/config/verticals";

function jsonLd(v: Vertical) {
  const data: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": v.schemaType,
    name: business.name || v.fallbackName,
    description: v.description,
    url: siteUrl,
    makesOffer: v.services.map((s) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: s.name, description: s.summary } })),
  };
  if (business.phone) data.telephone = business.phone;
  if (business.email) data.email = business.email;
  if (business.googleBusinessUrl) data.sameAs = [business.googleBusinessUrl];
  if (addressLine) {
    const a = business.address;
    data.address = { "@type": "PostalAddress", streetAddress: a.street, addressLocality: a.city, addressRegion: a.region, postalCode: a.postalCode, addressCountry: a.country };
  }
  if (business.geo) data.geo = { "@type": "GeoCoordinates", latitude: business.geo.lat, longitude: business.geo.lng };
  if (business.hours.length) data.openingHoursSpecification = business.hours.map((h) => ({ "@type": "OpeningHoursSpecification", dayOfWeek: h.schemaDays, opens: h.opens, closes: h.closes }));
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export function Experience({ vertical, preview = false }: { vertical: Vertical; preview?: boolean }) {
  const showSetup = preview || process.env.NODE_ENV !== "production";
  const name = business.name || vertical.fallbackName;
  const base = preview ? `/preview/${vertical.id}` : "";

  return (
    <div data-identity={vertical.id} className="identity relative">
      {!preview && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(vertical) }} />}
      <LazyStage id={vertical.id} />
      <Navigation name={name} base={base} />
      <main id="main" className="relative z-10">
        <div id="story">
          <Hero vertical={vertical} />
          <Problem vertical={vertical} />
          <Services vertical={vertical} base={base} />
        </div>
        <Team vertical={vertical} showSetup={showSetup} />
        <Testimonials showSetup={showSetup} />
        <About vertical={vertical} showSetup={showSetup} />
        <section id="book" aria-labelledby="book-title" className="gutter relative bg-bg py-28 md:py-40">
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">
            <div>
              <h2 id="book-title" className="display max-w-[11ch] text-[clamp(2.25rem,4.6vw,4.6rem)]">Book your consultation</h2>
              <p className="mt-5 max-w-[30rem] text-lg leading-relaxed text-muted">Choose a service and a time that suits you. You'll get a confirmation as soon as it's booked.</p>
            </div>
            <Booking services={vertical.services} team={business.team} preview={preview} />
          </div>
        </section>
        <Contact showSetup={showSetup} preview={preview} />
      </main>
      <div className="relative z-10"><Footer vertical={vertical} /></div>
      <MobileBar base={base} />
    </div>
  );
}
