import { activeVertical } from "@/config/verticals";
import { business } from "@/config/business";
import { Footer, MobileBar } from "./Footer";
import { Navigation } from "./Navigation";

export function SubPage({ children }: { children: React.ReactNode }) {
  return (
    <div data-identity={activeVertical.id} className="identity relative">
      <Navigation name={business.name || activeVertical.fallbackName} base="/" />
      <main id="main" className="gutter min-h-[80dvh] pt-36 pb-28 md:pt-48">{children}</main>
      <Footer vertical={activeVertical} />
      <MobileBar base="/" />
    </div>
  );
}
