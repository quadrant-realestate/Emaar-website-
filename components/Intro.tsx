import Mark from "./Mark";

/**
 * Opening screen: the logo and the name appear first, then the two halves part to reveal the website.
 * Pure CSS (see premium.css); it is shown once per visit and ends on its own, so it never blocks the page.
 */
export default function Intro() {
  return (
    <div className="intro-scr" aria-hidden="true">
      <i className="is-l" /><i className="is-r" />
      <div className="is-c">
        <Mark className="is-mark" />
        <b className="is-name">{"EMAAR HILLS".split("").map((c, i) => <span key={i} style={{ animationDelay: `${0.55 + i * 0.07}s` }}>{c === " " ? "\u00A0" : c}</span>)}</b>
        <span className="is-line" />
        <span className="is-tag">Live above the ordinary</span>
      </div>
    </div>
  );
}
