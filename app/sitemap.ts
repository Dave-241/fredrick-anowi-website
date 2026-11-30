import type { MetadataRoute } from "next";
import { THESES } from "@/lib/content";
const SITE = process.env.NEXT_PUBLIC_SITE_URL || "https://fredrick-anowi-website.vercel.app";
export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/about", "/research", "/publications", "/mentoring", "/contact", ...THESES.map((t) => `/mentoring/${t.slug}`)];
  return pages.map((p) => ({ url: `${SITE}${p}`, lastModified: new Date(), changeFrequency: "monthly", priority: p ? 0.7 : 1 }));
}
