import Link from "next/link";
import { pagesFor } from "@/lib/content";
import { Lang, UI } from "@/lib/i18n";
import { NewsletterForm } from "./RegisterForm";
import Mark from "./Mark";

export default function Footer({ lang = "en" }: { lang?: Lang }) {
  const T = UI[lang];
  const PAGES = pagesFor(lang);
  return (
    <footer className="ftr">
      <div className="wrap">
        <div className="ftr-g">
          <div>
            <Mark className="ftr-mark" />
            <div className="big">{T.ftrBig[0]}<br />{T.ftrBig[1]}</div>
            <p>{T.ftrPlace}</p>
          </div>
          <div><h4>{T.ftrExplore}</h4>{PAGES.slice(0, 5).map((p) => <Link key={p.key} href={p.href}>{p.name}</Link>)}</div>
          <div><h4>{T.ftrMore}</h4>{PAGES.slice(5).map((p) => <Link key={p.key} href={p.href}>{p.name}</Link>)}</div>
          <div>
            <h4>{T.ftrStay}</h4>
            <NewsletterForm />
            <p style={{ fontSize: 13, opacity: 0.6 }}>{T.ftrNote}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
