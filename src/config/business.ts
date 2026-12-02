/**
 * The only file a business needs to edit.
 * Everything here must be real and verifiable. Empty fields are hidden on the
 * live site, so leave a field empty rather than estimating it.
 */

export type TeamMember = {
  slug: string;
  name: string;
  role: string;
  photo: string; // path in /public, e.g. /team/jane-doe.avif
  qualifications: string[];
  experience?: string;
  expertise: string[];
  bio?: string;
};

export type Testimonial = {
  quote: string;
  author: string; // use only with the client's written permission
  source: string; // e.g. "Google review"
  url?: string; // link to the original review
};

export type CaseStudy = { title: string; summary: string; outcome?: string; url?: string };
export type Stat = { value: number; suffix?: string; label: string };
export type Hours = { days: string; opens: string; closes: string; schemaDays: string[] };

export type Business = {
  name: string;
  phone: string; // international format, e.g. +919000000000
  whatsapp: string; // digits only, with country code
  email: string;
  address: { street: string; city: string; region: string; postalCode: string; country: string };
  geo?: { lat: number; lng: number };
  googleBusinessUrl: string;
  hours: Hours[];
  stats: Stat[];
  credentials: string[];
  awards: string[];
  team: TeamMember[];
  testimonials: Testimonial[];
  caseStudies: CaseStudy[];
  prices: Record<string, string>; // service slug to price text
  story: {
    history: string;
    mission: string;
    vision: string;
    values: string[];
    facilities: { title: string; image: string; alt: string }[];
  };
};

export const business: Business = {
  name: "",
  phone: "",
  whatsapp: "",
  email: "",
  address: { street: "", city: "", region: "", postalCode: "", country: "" },
  googleBusinessUrl: "",
  hours: [],
  stats: [],
  credentials: [],
  awards: [],
  team: [],
  testimonials: [],
  caseStudies: [],
  prices: {},
  story: { history: "", mission: "", vision: "", values: [], facilities: [] },
};

export const addressLine = [
  business.address.street,
  business.address.city,
  business.address.region,
  business.address.postalCode,
  business.address.country,
]
  .filter(Boolean)
  .join(", ");

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
