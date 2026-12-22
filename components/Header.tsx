"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { pagesFor } from "@/lib/content";
import { href, langOf, otherLang, UI } from "@/lib/i18n";
import Mark from "./Mark";

const TOP = ["index", "mansions", "price", "location", "about", "contact"];
const MORE = ["buy", "faq"];

export default function Header() {
  const path = usePathname();
  const lang = langOf(path);
  const T = UI[lang];
  const PAGES = pagesFor(lang);
  const [solid, setSolid] = useState(false);
  const [hide, setHide] = useState(false);
  const [open, setOpen] = useState(false);
  const [more, setMore] = useState(false);
  const last = useRef(0);
  const openRef = useRef(false);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const openBtn = useRef<HTMLButtonElement>(null);
  openRef.current = open;

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setSolid(y > 60);
      if (y > 400 && y > last.current + 4 && !openRef.current) setHide(true);
      else if (y < last.current - 4) setHide(false);
      last.current = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (open) closeBtn.current?.focus();
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", esc);
    return () => document.removeEventListener("keydown", esc);
  }, [open]);

  useEffect(() => { setOpen(false); setMore(false); }, [path]);
  useEffect(() => {
    if (!more) return;
    const off = (e: MouseEvent) => { if (!(e.target as Element).closest(".more")) setMore(false); };
    document.addEventListener("click", off);
    return () => document.removeEventListener("click", off);
  }, [more]);

  return (
    <>
      <a className="skip" href="#main">{T.skip}</a>
      <header className={`hdr${solid ? " solid" : ""}${hide ? " hide" : ""}`}>
        <div className="wrap">
          <Link className="brand" href={href(lang, "/")} aria-label={T.brandAria}>
            <Mark /><b>{lang === "ar" ? "إعمار هيلز" : "EMAAR HILLS"}</b>
          </Link>
          <nav className="top-nav" aria-label={T.primary}>
            {PAGES.filter((p) => TOP.includes(p.key) && p.key !== "contact").map((p) => (
              <Link key={p.key} href={p.href} aria-current={path === p.href ? "page" : undefined}>{p.short}</Link>
            ))}
            <div className={`more${more ? " open" : ""}`}>
              <button type="button" className="more-b" aria-haspopup="true" aria-expanded={more} onClick={() => setMore((m) => !m)}>{T.more}</button>
              <div className="more-m">
                {PAGES.filter((p) => MORE.includes(p.key)).map((p) => (
                  <Link key={p.key} href={p.href} aria-current={path === p.href ? "page" : undefined}>{p.name}</Link>
                ))}
              </div>
            </div>
            <Link href={href(lang, "/contact")} aria-current={path === href(lang, "/contact") ? "page" : undefined}>{T.contact}</Link>
          </nav>
          <div className="hdr-r">
            <Link className="lang-sw" href={otherLang(path ?? "/")} hrefLang={lang === "ar" ? "en" : "ar"} lang={lang === "ar" ? "en" : "ar"} aria-label={T.switchLabel}>{T.switchTo}</Link>
            <Link className="btn small" href={href(lang, "/contact#register")}>{T.registerInterest}</Link>
            <button ref={openBtn} className="btn-menu" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(true)}>
              <span>{T.menu}</span><span className="ln" />
            </button>
          </div>
        </div>
      </header>
      <nav data-lenis-prevent className={`menu${open ? " open" : ""}`} id="menu" aria-label={T.mainMenu}>
        <button ref={closeBtn} className="menu-x" type="button" onClick={() => { setOpen(false); openBtn.current?.focus(); }}>{T.close}</button>
        <div className="menu-l">
          {PAGES.map((p, i) => (
            <Link key={p.key} href={p.href} aria-current={path === p.href ? "page" : undefined}
>
              <span style={{ transitionDelay: `${0.25 + i * 0.05}s` }}>{p.name}</span>
            </Link>
          ))}
        </div>
      </nav>
    </>
  );
}
