"use client";
import Image from "next/image";
import { useEffect, useState } from "react";

export default function HeroSlides({ images }: { images: string[] }) {
  const [cur, setCur] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setCur((c) => (c + 1) % images.length), 6000);
    return () => clearInterval(t);
  }, [images.length]);
  return (
    <div className="slides">
      {images.map((n, i) => (
        <div key={n} className={`slide${i === cur ? " on" : ""}`}>
          <Image src={`/assets/${n}.jpg`} alt="" fill sizes="100vw" priority={i === 0} quality={92} />
        </div>
      ))}
    </div>
  );
}
