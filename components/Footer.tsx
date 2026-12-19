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
          <div><p><b style={{ fontWeight: 400, color: "var(--paper)" }}>Important.</b> Independent information website, not affiliated with Emaar Properties PJSC. Emaar names belong to their owners.</p></div>
          <div><p>Details come from cited public sources and may change. Emaar has not released prices, payment plans or handover dates. Nothing here is an offer to sell. Images are illustrative. © 2026.</p></div>
        </div>
      </div>
    </footer>
  );
}
