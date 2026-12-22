import Link from "next/link";
import { PAGES } from "@/lib/content";
import { NewsletterForm } from "./RegisterForm";
import Mark from "./Mark";

export default function Footer() {
  return (
    <footer className="ftr">
      <div className="wrap">
        <div className="ftr-g">
          <div>
            <Mark className="ftr-mark" />
            <div className="big">Emaar Hills.<br />Live above the ordinary.</div>
            <p>Dubai, United Arab Emirates</p>
          </div>
          <div><h4>EXPLORE</h4>{PAGES.slice(0, 5).map((p) => <Link key={p.key} href={p.href}>{p.name}</Link>)}</div>
          <div><h4>MORE</h4>{PAGES.slice(5).map((p) => <Link key={p.key} href={p.href}>{p.name}</Link>)}</div>
          <div>
            <h4>STAY INFORMED</h4>
            <NewsletterForm />
            <p style={{ fontSize: 13, opacity: 0.6 }}>Receive project updates from our advisers.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
