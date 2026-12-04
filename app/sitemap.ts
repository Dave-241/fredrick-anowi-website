import type { MetadataRoute } from "next";
import { PUBS, SITE, THESES, pubPath } from "@/lib/content";
export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/about", "/research", "/publications", "/mentoring", "/contact", ...THESES.map((t) => `/mentoring/${t.slug}`)];
  const now = new Date();
  return [
    ...pages.map((p) => ({ url: `${SITE}${p}`, lastModified: now, changeFrequency: "monthly" as const, priority: p ? 0.7 : 1 })),
    ...PUBS.map((p) => ({ url: `${SITE}${pubPath(p)}`, lastModified: now, changeFrequency: "yearly" as const, priority: 0.5 })),
  ];
}
