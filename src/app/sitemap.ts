import type { MetadataRoute } from "next";
import { business, siteUrl } from "@/config/business";
import { activeVertical } from "@/config/verticals";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteUrl, priority: 1 },
    ...activeVertical.services.map((s) => ({ url: `${siteUrl}/services/${s.slug}`, priority: 0.8 })),
    ...business.team.map((m) => ({ url: `${siteUrl}/team/${m.slug}`, priority: 0.6 })),
  ];
}
