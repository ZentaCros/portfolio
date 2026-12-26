import type { MetadataRoute } from "next";
import { nav, site } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-25");
  return [
    { url: site.url, lastModified, changeFrequency: "monthly", priority: 1 },
    ...nav.map((item) => ({ url: `${site.url}${item.href}`, lastModified, changeFrequency: "monthly" as const, priority: 0.8 })),
  ];
}
