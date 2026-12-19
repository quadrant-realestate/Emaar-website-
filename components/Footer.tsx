import Link from "next/link";
import { PAGES } from "@/lib/content";
import { NewsletterForm } from "./RegisterForm";

export default function Footer() {
  return (
    <footer className="ftr">
      <div className="wrap">
        <div className="ftr-g">
          <div>
            <div className="big">Emaar Hills.<br />Know where you stand.</div>
            <p>Dubai, United Arab Emirates</p>
          </div>
          <div><h4>THE GUIDE</h4>{PAGES.slice(0, 5).map((p) => <Link key={p.key} href={p.href}>{p.name}</Link>)}</div>
          <div><h4>MORE</h4>{PAGES.slice(5).map((p) => <Link key={p.key} href={p.href}>{p.name}</Link>)}</div>
          <div>
            <h4>MONTHLY EMAAR HILLS UPDATE</h4>
            <NewsletterForm />
            <p style={{ fontSize: 13, opacity: 0.6 }}>By signing up you agree to receive the monthly update.</p>
          </div>
        </div>
        <div className="perm">
          <div><p><b style={{ fontWeight: 400, color: "var(--paper)" }}>Important.</b> This is an independent information website and is not affiliated with, or acting for, Emaar Properties PJSC. “Emaar”, “Emaar Hills”, “Dubai Estate” and “Dubai Mansions” are names used by their owners.</p></div>
          <div><p>All details come from the cited public sources as at the date shown and may change. Emaar has not released prices, payment plans or handover dates; nothing on this site is an offer to sell. Images are illustrative and may show other Dubai communities. © 2026.</p></div>
        </div>
      </div>
    </footer>
  );
}
