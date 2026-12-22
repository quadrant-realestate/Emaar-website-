"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { PRICE_FROM } from "@/lib/content";
import { href, langOf, UI } from "@/lib/i18n";

/**
 * Enquiry tools on every page: a closing band, a sticky button on phones, and on desktop a small card
 * that follows the visitor once they scroll past the hero. All hidden where the form already is.
 */
export default function CtaBand() {
  const path = usePathname();
  const lang = langOf(path);
  const T = UI[lang];
  const [show, setShow] = useState(false);
  const [closed, setClosed] = useState(false);
  const [onForm, setOnForm] = useState(false);

  useEffect(() => {
    const on = () => setShow(window.scrollY > Math.min(700, window.innerHeight * 0.8));
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  /* Hide the card while a form is on screen so it never covers the fields */
  useEffect(() => {
    const forms = Array.from(document.querySelectorAll(".bro, .reg"));
    if (!forms.length) { setOnForm(false); return; }
    const seen = new Set<Element>();
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting ? seen.add(e.target) : seen.delete(e.target)));
      setOnForm(seen.size > 0);
    });
    forms.forEach((f) => io.observe(f));
    return () => io.disconnect();
  }, [path]);

  const home = href(lang, "/");
  if (path === href(lang, "/contact") || path === href(lang, "/thank-you")) return null;
  return (
    <>
      {path !== home && <section className="cta-band">
        <div className="wrap">
          <div className="kicker">{T.privateEnquiry}</div>
          <h2>{T.ctaTitle}</h2>
          <p className="lead">{T.ctaLead}</p>
          <div className="acts">
            <Link className="btn solid" href={href(lang, "/contact#register")}>{T.requestPriceList}</Link>
            <Link className="btn" href={href(lang, "/dubai-mansions")}>{T.exploreMansions}</Link>
          </div>
        </div>
      </section>}

      <aside className={`enq${show && !closed && !onForm ? " on" : ""}`} aria-label={T.enqAria}>
        <button type="button" className="enq-x" aria-label={T.enqClose} onClick={() => setClosed(true)}>&times;</button>
        <small>{T.enqSmall}</small>
        <b>{PRICE_FROM ? `${lang === "ar" ? "ابتداءً من" : "From"} AED ${PRICE_FROM}` : T.enqPrice}</b>
        <span>{T.enqLine}</span>
        <Link className="btn solid" href={href(lang, "/contact#register")}>{T.enquire}</Link>
      </aside>

      <Link className={`sticky-cta${show ? " on" : ""}`} href={href(lang, "/contact#register")} tabIndex={show ? 0 : -1} aria-hidden={!show}>{T.registerInterest}</Link>
    </>
  );
}
