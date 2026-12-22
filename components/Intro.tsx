import Mark from "./Mark";
import { Lang, UI } from "@/lib/i18n";

/**
 * Opening screen: the logo and the name appear first, then the two halves part to reveal the website.
 * Pure CSS (see premium.css); it is shown once per visit and ends on its own, so it never blocks the page.
 */
export default function Intro({ lang = "en" }: { lang?: Lang }) {
  return (
    <div className="intro-scr" aria-hidden="true">
      <i className="is-l" /><i className="is-r" />
      <div className="is-c">
        <Mark className="is-mark" />
        <b className="is-name">{(lang === "ar" ? ["إعمار", "هيلز"] : "EMAAR HILLS".split("")).map((c, i) => <span key={i} style={{ animationDelay: `${0.25 + i * (lang === "ar" ? 0.3 : 0.05)}s` }}>{c === " " ? "\u00A0" : c}</span>)}</b>
        <span className="is-line" />
        <span className="is-tag">{UI[lang].introTag}</span>
      </div>
    </div>
  );
}
