"use client";
import { usePathname, useRouter } from "next/navigation";
import { href, langOf, UI } from "@/lib/i18n";
import { useEffect, useRef } from "react";

/**
 * A ring that follows the mouse. It grows over photos, and shows "Get started" over the home photo
 * and "View" over gallery photos. Only for devices with a mouse: phones and tablets never see it.
 */
export default function Cursor() {
  const router = useRouter();
  const lang = langOf(usePathname());
  const T = UI[lang];
  const box = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = box.current;
    if (!el || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    let x = 0, y = 0, cx = 0, cy = 0, raf = 0, mode = "";
    const loop = () => {
      cx += (x - cx) * 0.2; cy += (y - cy) * 0.2;
      el.style.transform = `translate3d(${cx}px,${cy}px,0)`;
      raf = requestAnimationFrame(loop);
    };
    const set = (m: string, text = "") => {
      if (m === mode) return;
      mode = m;
      el.dataset.mode = m;
      if (label.current) label.current.textContent = text;
    };
    const over = (t: Element | null) => {
      if (!t) return set("");
      if (t.closest(".gal-item,.gal-img")) return set("photo", T.view);
      if (t.closest("a,button,input,select,textarea,label,summary,.enq,.menu,.hdr")) return set("link");
      if (t.closest(".hero:has(.slides)") && !t.closest(".hero-dots")) return set("photo", T.getStarted);
      if (t.closest(".frame,.tile,.full,.band figure")) return set("photo");
      set("");
    };
    const move = (e: MouseEvent) => {
      if (!el.classList.contains("show")) { cx = x = e.clientX; cy = y = e.clientY; el.classList.add("show"); raf = requestAnimationFrame(loop); }
      x = e.clientX; y = e.clientY;
      over(e.target as Element);
    };
    const leave = () => el.classList.remove("show");
    const click = (e: MouseEvent) => {
      const t = e.target as Element;
      if (mode === "photo" && label.current?.textContent === T.getStarted && !t.closest("a,button,.hero-dots")) router.push(href(lang, "/contact#register"));
    };
    window.addEventListener("mousemove", move, { passive: true });
    document.addEventListener("mouseleave", leave);
    document.addEventListener("click", click);
    return () => { window.removeEventListener("mousemove", move); document.removeEventListener("mouseleave", leave); document.removeEventListener("click", click); cancelAnimationFrame(raf); };
  }, [router]);

  return <div className="cur" ref={box} aria-hidden="true"><i className="cur-r"><span ref={label} /></i></div>;
}
