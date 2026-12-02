import { business } from "@/config/business";
import type { Vertical } from "@/config/verticals";

export function Footer({ vertical }: { vertical: Vertical }) {
  return (
    <footer className="gutter relative flex flex-col justify-between gap-3 border-t border-line bg-raised py-8 pb-28 text-sm text-muted md:flex-row md:pb-8">
      <p>{business.name || vertical.fallbackName}</p>
      <p>© {new Date().getFullYear()}. All rights reserved.</p>
    </footer>
  );
}

export function MobileBar({ base = "" }: { base?: string }) {
  return (
    <div className="fixed inset-x-3 bottom-[calc(0.75rem+env(safe-area-inset-bottom))] z-20 flex gap-2 md:hidden">
      <a href={`${base}#book`} className="press flex min-h-13 flex-1 items-center justify-center rounded-full bg-accent font-semibold text-on-accent shadow-[0_14px_34px_-14px_rgb(10_30_40/0.6)]">Book a consultation</a>
      {business.phone && <a href={`tel:${business.phone}`} className="press grid min-h-13 place-items-center rounded-full bg-raised px-5 font-semibold ring-1 ring-line">Call</a>}
      {business.whatsapp && <a href={`https://wa.me/${business.whatsapp}`} className="press grid min-h-13 place-items-center rounded-full bg-raised px-4 font-semibold ring-1 ring-line">WhatsApp</a>}
    </div>
  );
}
