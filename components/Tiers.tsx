"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { langOf } from "@/lib/i18n";

const TIERS = {
  en: [
    { t: "1", name: "Mansion I", size: "10,000 sq ft" },
    { t: "2", name: "Mansion II", size: "12,000 sq ft" },
    { t: "3", name: "Mansion III", size: "15,000+ sq ft" },
  ],
  ar: [
    { t: "1", name: "القصر الأول", size: "10,000 قدم مربع" },
    { t: "2", name: "القصر الثاني", size: "12,000 قدم مربع" },
    { t: "3", name: "القصر الثالث", size: "+15,000 قدم مربع" },
  ],
};

// Window of the photo for each tier: same proportions as the squares (327 / 358 / 400 of 400), anchored bottom-left.
const CLIP: Record<string, string> = {
  "1": "inset(18.25% 18.25% 0% 0%)",
  "2": "inset(10.5% 10.5% 0% 0%)",
  "3": "inset(0% 0% 0% 0%)",
};

/**
 * Nested squares show relative built-up area; hover, tap or scroll to move between tiers.
 * With a photo, the picture is revealed through a window that grows with the tier.
 */
export default function Tiers({ sub, children, after, photo }: { sub: React.ReactNode; children?: React.ReactNode; after?: React.ReactNode; photo?: { src: string; alt: string } }) {
  const lang = langOf(usePathname());
  const ar = lang === "ar";
  const [act, setAct] = useState("1");
  // Scroll choreography (see Animations.tsx) advances the highlighted tier via a "tier" event.
  useEffect(() => {
    const on = (e: Event) => setAct(String((e as CustomEvent<number>).detail + 1));
    window.addEventListener("tier", on);
    return () => window.removeEventListener("tier", on);
  }, []);
  const sq = (t: string) => `sq${act === t ? " act" : ""}`;
  return (
    <>
      <div className={`tv${photo ? " has-photo" : ""}`}>
        {photo && (
          <>
            <div className="tv-ghost" aria-hidden="true"><Image src={`/assets/${photo.src}.jpg`} alt="" fill sizes="(max-width:1000px) 100vw, 640px" quality={92} /></div>
            <div className="tv-win" style={{ clipPath: CLIP[act] }}><Image src={`/assets/${photo.src}.jpg`} alt={photo.alt} fill sizes="(max-width:1000px) 100vw, 640px" quality={92} /></div>
          </>
        )}
        <svg viewBox="0 0 400 400" role="img" aria-label={ar ? "ثلاثة مربعات متداخلة تبيّن المساحة المبنية النسبية للفئات 10,000 و12,000 و15,000 قدم مربع" : "Three nested squares showing relative built-up area of the 10,000, 12,000 and 15,000 sq ft tiers"}>
          <rect className={sq("3")} x="0" y="0" width="400" height="400" />
          <rect className={sq("2")} x="0" y="42" width="358" height="358" />
          <rect className={sq("1")} x="0" y="73" width="327" height="327" />
          <text x="12" y="26" opacity=".9">{ar ? "+15,000 قدم مربع" : "15,000+ sq ft"}</text>
          <text x="12" y="66" opacity=".9">12,000</text>
          <text x="12" y="98" opacity=".9">10,000</text>
        </svg>
      </div>
      <div>
        {children}
        <ul className="tiers">
          {TIERS[lang].map((x) => (
            <li key={x.t} className={act === x.t ? "act" : ""} onMouseEnter={() => setAct(x.t)} onClick={() => setAct(x.t)}>
              <div><h3>{x.name}</h3><small>{sub}</small></div><b>{x.size}</b>
            </li>
          ))}
        </ul>
        {after}
      </div>
    </>
  );
}
