import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { addressLine, business } from "@/config/business";
import { ContactForm } from "./ContactForm";
import { MagneticLink } from "./motion/MagneticLink";
import { SetupNote } from "./SetupNote";

export function Contact({ showSetup, preview }: { showSetup: boolean; preview: boolean }) {
  const { phone, whatsapp, email, hours } = business;
  const q = encodeURIComponent(addressLine);
  const channels = [
    phone && { href: `tel:${phone}`, label: `Call ${phone}`, Icon: Phone },
    whatsapp && { href: `https://wa.me/${whatsapp}`, label: "Message us on WhatsApp", Icon: MessageCircle },
    email && { href: `mailto:${email}`, label: email, Icon: Mail },
    addressLine && { href: `https://www.google.com/maps/dir/?api=1&destination=${q}`, label: "Get directions", Icon: MapPin },
  ].filter(Boolean) as { href: string; label: string; Icon: typeof Phone }[];

  return (
    <section id="contact" aria-labelledby="contact-title" className="gutter relative bg-raised py-28 md:py-40">
      <div className="grid gap-14 lg:grid-cols-2 lg:gap-24">
        <div>
          <h2 id="contact-title" className="display text-[clamp(2.25rem,4.6vw,4.6rem)]">Visit or get in touch</h2>
          {addressLine && <address className="mt-6 text-lg leading-relaxed text-muted not-italic">{addressLine}</address>}
          {channels.length > 0 && (
            <ul className="mt-8 grid gap-1">
              {channels.map(({ href, label, Icon }) => (
                <li key={href}><a href={href} className="inline-flex min-h-11 items-center gap-3 font-medium underline-offset-4 hover:underline"><Icon aria-hidden size={19} strokeWidth={1.3} />{label}</a></li>
              ))}
            </ul>
          )}
          {hours.length > 0 && (
            <dl className="mt-8 grid max-w-sm gap-2">
              {hours.map((h) => <div key={h.days} className="flex justify-between gap-6"><dt className="text-muted">{h.days}</dt><dd>{h.opens} to {h.closes}</dd></div>)}
            </dl>
          )}
          {!channels.length && <div className="mt-8"><SetupNote show={showSetup}>Add your phone, WhatsApp, email, address and opening hours in src/config/business.ts. The map and contact buttons appear automatically.</SetupNote></div>}
        </div>
        <ContactForm sensitive preview={preview} />
      </div>
      {addressLine && (
        <iframe title={`Map showing ${addressLine}`} src={`https://www.google.com/maps?q=${q}&output=embed`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="mt-16 h-[26rem] w-full rounded-[1.75rem] border-0" />
      )}
      <div className="mt-28 md:mt-40">
        <p className="display text-[clamp(2.6rem,8vw,8rem)]">YOUR NEXT STEP STARTS HERE.</p>
        <MagneticLink href="#book" className="mt-9">BOOK YOUR CONSULTATION</MagneticLink>
      </div>
    </section>
  );
}
