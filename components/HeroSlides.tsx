"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { langOf, UI } from "@/lib/i18n";

// Where each photo stays in view when it is cropped, for example on a tall phone screen
const FOCUS: Record<string, string> = {
  "h-golf-skyline": "30% 50%",
  "h-aerial-community": "50% 55%",
  "h-boulevard-sunrise": "50% 50%",
  "h-glass-villa": "50% 62%",
  "h-lagoon-homes": "50% 58%",
};

/**
 * Hero slideshow. Only the first photo loads up front (priority); later slides mount just before they are
 * shown, so the page does not download every slide at once. Photos are resized per device by next/image.
 * Advances by itself every 6 seconds; on touch screens a swipe moves to the next or previous slide, and the
 * indicators on the right edge jump to a slide.
 */
export default function HeroSlides({ images }: { images: string[] }) {
  const [cur, setCur] = useState(0);
  const [reached, setReached] = useState(0);
  const [out, setOut] = useState(-1); // slide that is sliding away
  const [dir, setDir] = useState(1); // 1 = new photo comes in from the right, -1 = from the left
  const curRef = useRef(0);
  const root = useRef<HTMLDivElement>(null);
  const n = images.length;
  const T = UI[langOf(usePathname())];

  // move to a slide: the old one slides out while the new one slides in
  const go = (to: number, d: number) => {
    if (to === curRef.current) return;
    setOut(curRef.current); setDir(d); setCur(to); curRef.current = to;
  };

  // every change of slide (automatic, swipe or indicator) restarts the 6 second timer
  useEffect(() => {
    if (n < 2) return;
    const t = setTimeout(() => go((cur + 1) % n, 1), 6000);
    return () => clearTimeout(t);
  }, [cur, n]);

  // mount the next slide a few seconds ahead, never at page load
  useEffect(() => {
    const t = setTimeout(() => setReached((r) => Math.max(r, cur + 1)), 3500);
    return () => clearTimeout(t);
  }, [cur]);

  // swipe left or right on the hero
  useEffect(() => {
    const hero = root.current?.closest(".hero");
    if (!hero || n < 2) return;
    let x0 = 0, y0 = 0;
    const down = (e: Event) => { const t = (e as TouchEvent).touches[0]; x0 = t.clientX; y0 = t.clientY; };
    const up = (e: Event) => {
      const t = (e as TouchEvent).changedTouches[0];
      const dx = t.clientX - x0, dy = t.clientY - y0;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) go((curRef.current + (dx < 0 ? 1 : n - 1)) % n, dx < 0 ? 1 : -1);
    };
    hero.addEventListener("touchstart", down, { passive: true });
    hero.addEventListener("touchend", up, { passive: true });
    return () => { hero.removeEventListener("touchstart", down); hero.removeEventListener("touchend", up); };
  }, [n]);

  return (
    <>
      <div className="slides" ref={root} style={{ "--d": dir } as React.CSSProperties}>
        {images.map((name, i) =>
          i <= reached || i === cur ? (
            <div key={name} className={`slide${i === cur ? " on" : i === out ? " out" : ""}`}>
              <Image src={`/hero/${name}.webp`} alt="" fill sizes="100vw" quality={92} style={{ objectPosition: FOCUS[name] ?? "50% 50%" }} priority={i === 0} loading={i === 0 ? undefined : "lazy"} />
            </div>
          ) : null
        )}
      </div>
      {n > 1 && (
        <div className="hero-dots" role="group" aria-label={T.heroPhotos}>
          {images.map((name, i) => (
            <button key={name} type="button" className={i === cur ? "on" : ""} aria-label={T.showPhoto(i + 1, n)} aria-current={i === cur} onClick={() => go(i, i > cur ? 1 : -1)} />
          ))}
        </div>
      )}
    </>
  );
}
