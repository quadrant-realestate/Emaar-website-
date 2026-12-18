import type { MetadataRoute } from "next";
import { PAGES } from "@/lib/content";

const base = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.theemaarhills.com";

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.map((p) => ({ url: base + (p.href === "/" ? "" : p.href), lastModified: new Date("2026-12-17") }));
}
