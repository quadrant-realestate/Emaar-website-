"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { PRICE_FROM } from "@/lib/content";

/**
 * Enquiry tools on every page: a closing band, a sticky button on phones, and on desktop a small card
 * that follows the visitor once they scroll past the hero. All hidden where the form already is.
 */
export default function CtaBand() {
  const path = usePathname();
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

  if (path === "/contact" || path === "/thank-you") return null;
  return (
    <>
      {path !== "/" && <section className="cta-band">
        <div className="wrap">
          <div className="kicker">Private enquiry</div>
          <h2>Your place in Emaar Hills starts with a conversation</h2>
          <p className="lead">Register your interest and a senior adviser will send you the price list, payment plan and handover details, and arrange a private briefing.</p>
          <div className="acts">
            <Link className="btn solid" href="/contact#register">Request the price list</Link>
            <Link className="btn" href="/dubai-mansions">Explore Dubai Mansions</Link>
          </div>
        </div>
      </section>}

      <aside className={`enq${show && !closed && !onForm ? " on" : ""}`} aria-label="Enquire about Dubai Mansions">
        <button type="button" className="enq-x" aria-label="Close enquiry card" onClick={() => setClosed(true)}>&times;</button>
        <small>Dubai Mansions</small>
        <b>{PRICE_FROM ? `From AED ${PRICE_FROM}` : "Private price list"}</b>
        <span>10,000 to 15,000+ sq ft · Beside Dubai Hills Estate</span>
        <Link className="btn solid" href="/contact#register">Enquire</Link>
      </aside>

      <Link className={`sticky-cta${show ? " on" : ""}`} href="/contact#register" tabIndex={show ? 0 : -1} aria-hidden={!show}>Register interest</Link>
    </>
  );
}
