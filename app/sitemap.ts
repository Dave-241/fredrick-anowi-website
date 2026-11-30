import type { MetadataRoute } from "next";
const SITE = process.env.NEXT_PUBLIC_SITE_URL || "https://fredrick-anowi-website.vercel.app";
export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/about", "/research", "/publications", "/mentoring", "/contact"].map((p) => ({ url: `${SITE}${p}`, lastModified: new Date(), changeFrequency: "monthly", priority: p ? 0.7 : 1 }));
}
