"use client";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { langOf, UI } from "@/lib/i18n";
import { useCallback, useEffect, useRef, useState } from "react";

export type GalleryItem = { img: string; alt: string; title: string; line: string; };

/**
 * Photo gallery: a bento grid of lazy-loaded images that opens into a full-screen viewer
 * (arrows, keyboard and swipe). No pinned scroll or autoplay, so it stays smooth on phones.
 */
export default function Gallery({ items }: { items: GalleryItem[] }) {
  const T = UI[langOf(usePathname())];
  const [at, setAt] = useState<number | null>(null);
  const opener = useRef<HTMLElement | null>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const touch = useRef<number | null>(null);
  const n = items.length;

  const go = useCallback((d: number) => setAt((i) => (i === null ? i : (i + d + n) % n)), [n]);
  const close = useCallback(() => { setAt(null); opener.current?.focus(); }, []);

  useEffect(() => {
    if (at === null) return;
    document.body.style.overflow = "hidden";
    closeBtn.current?.focus();
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      else if (e.key === "ArrowRight") go(1);
      else if (e.key === "ArrowLeft") go(-1);
    };
    document.addEventListener("keydown", key);
    return () => { document.body.style.overflow = ""; document.removeEventListener("keydown", key); };
  }, [at, go, close]);

  const cur = at === null ? null : items[at];
  return (
    <>
      <div className="gal">
        {items.map((it, i) => (
          <button
            key={it.img}
            type="button"
            className="gal-item"
            aria-label={`Open photo: ${it.title}`}
            onClick={(e) => { opener.current = e.currentTarget; setAt(i); }}
          >
            <span className="gal-img"><Image src={`/assets/${it.img}.jpg`} alt={it.alt} fill sizes="(max-width:1000px) 100vw, 48vw" quality={75} /></span>
            <span className="gal-cap"><b>{it.title}</b><i>{it.line}</i></span>
          </button>
        ))}
      </div>

      {cur && (
        <div className="lb" role="dialog" aria-modal="true" aria-label={T.photoViewer} data-lenis-prevent
          onClick={close}
          onTouchStart={(e) => { touch.current = e.touches[0].clientX; }}
          onTouchEnd={(e) => {
            if (touch.current === null) return;
            const dx = e.changedTouches[0].clientX - touch.current;
            touch.current = null;
            if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
          }}>
          <button ref={closeBtn} type="button" className="lb-x" onClick={close}>{T.close}</button>
          <div className="lb-stage" onClick={(e) => e.stopPropagation()}>
            <Image key={cur.img} src={`/assets/${cur.img}.jpg`} alt={cur.alt} fill sizes="100vw" quality={75} priority />
          </div>
          <div className="lb-bar" onClick={(e) => e.stopPropagation()}>
            <button type="button" className="lb-nav" aria-label={T.prevPhoto} onClick={() => go(-1)}>&larr;</button>
            <div className="lb-txt"><b>{cur.title}</b><span>{cur.line}</span><small>{(at ?? 0) + 1} / {n}</small></div>
            <button type="button" className="lb-nav" aria-label={T.nextPhoto} onClick={() => go(1)}>&rarr;</button>
          </div>
        </div>
      )}
    </>
  );
}
