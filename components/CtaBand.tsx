"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

/** Closing enquiry band on every page, plus a sticky enquiry button on phones. Hidden where the form already is. */
export default function CtaBand() {
  const path = usePathname();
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
      <Link className="sticky-cta" href="/contact#register">Register interest</Link>
    </>
  );
}
