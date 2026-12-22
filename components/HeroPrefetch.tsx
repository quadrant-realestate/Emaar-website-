"use client";
import { useEffect } from "react";

// Hero photo of each inner page, so it is already in the browser when the page opens (no dark gap while it loads)
const HERO: Record<string, string> = {
  "/about": "d-sunset-4",
  "/contact": "d-night-reflect",
  "/dubai-mansions": "p-villa-glass-dusk",
  "/faq": "p-golf-aerial",
  "/how-to-buy": "d-pool-house",
  "/location-and-masterplan": "p-skyline-dawn",
  "/price-and-payment-plan": "p-villa-lawn",
};

const got = new Set<string>();
const load = (name?: string) => {
  if (!name || got.has(name)) return;
  got.add(name);
  const i = new Image();
  i.decoding = "async";
  i.src = `/hero/${name}.webp`;
};

/** Warms the inner-page hero photos: all of them once the page is idle (unless data saving is on), and a page's photo at once when its link is touched or hovered. */
export default function HeroPrefetch() {
  useEffect(() => {
    const c = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
    const slow = !!c && (c.saveData || /2g/.test(c.effectiveType ?? ""));
    const at = (e: Event) => {
      const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (a && a.origin === location.origin) load(HERO[a.pathname.replace(/\/$/, "")]);
    };
    document.addEventListener("touchstart", at, { passive: true });
    document.addEventListener("pointerover", at, { passive: true });
    let idle = 0;
    const all = () => Object.values(HERO).forEach((n, k) => { idle = window.setTimeout(() => load(n), k * 400); });
    const start = () => { if (!slow) all(); };
    if (document.readyState === "complete") start(); else window.addEventListener("load", start, { once: true });
    return () => { document.removeEventListener("touchstart", at); document.removeEventListener("pointerover", at); window.removeEventListener("load", start); window.clearTimeout(idle); };
  }, []);
  return null;
}
