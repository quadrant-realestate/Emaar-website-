"use client";
import Image from "next/image";
import { useEffect, useState } from "react";

/**
 * Hero slideshow. Only the first photo loads up front (priority); later slides mount just before they are
 * shown, so the page does not download every slide at once. Photos are resized per device by next/image.
 */
export default function HeroSlides({ images }: { images: string[] }) {
  const [cur, setCur] = useState(0);
  const [reached, setReached] = useState(0);
  useEffect(() => {
    if (images.length < 2) return;
    const t = setInterval(() => setCur((c) => (c + 1) % images.length), 6000);
    return () => clearInterval(t);
  }, [images.length]);
  // mount the next slide a few seconds ahead, never at page load
  useEffect(() => {
    const t = setTimeout(() => setReached((r) => Math.max(r, cur + 1)), 3500);
    return () => clearTimeout(t);
  }, [cur]);
  return (
    <div className="slides">
      {images.map((n, i) =>
        i <= reached || i === 0 ? (
          <div key={n} className={`slide${i === cur ? " on" : ""}`}>
            <Image src={`/hero/${n}.webp`} alt="" fill sizes="100vw" quality={75} priority={i === 0} loading={i === 0 ? undefined : "lazy"} />
          </div>
        ) : null
      )}
    </div>
  );
}
