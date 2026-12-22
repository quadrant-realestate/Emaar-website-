import type { MetadataRoute } from "next";
import { PAGES, PAGES_AR } from "@/lib/content";

const base = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.theemaarhills.com";
const url = (h: string) => base + (h === "/" ? "" : h);

// Every page in English and Arabic, each pointing at its other-language twin for search engines
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-23");
  return PAGES.flatMap((p, i) => {
    const ar = PAGES_AR[i];
    const languages = { en: url(p.href), ar: url(ar.href) };
    return [
      { url: url(p.href), lastModified, alternates: { languages } },
      { url: url(ar.href), lastModified, alternates: { languages } },
    ];
  });
}
