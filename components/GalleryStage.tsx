import { C, Pic } from "./ui";

const ITEMS: { img: string; alt: string; title: string; line: string; cite: number[] | null }[] = [
  { img: "g-clubhouse", alt: "Sand-stone golf clubhouse with deep verandas and palms", title: "Championship golf", line: "Direct access promised by Emaar", cite: [1] },
  { img: "a0", alt: "Landscaped park with walking paths", title: "Landscaped parks", line: "A network of green space", cite: [1] },
  { img: "b1", alt: "Tree-lined retail promenade with cafés", title: "Premium retail", line: "Dubai Hills Mall is “just a stroll” away", cite: [1] },
  { img: "b3", alt: "Resort-style pool and cabanas", title: "Wellness and leisure", line: "Bespoke amenities", cite: [1] },
  { img: "b2", alt: "Courts and clubhouse among the villas", title: "Active living", line: "Courts, paths and clubs for every day", cite: null },
];

/**
 * Pinned scroll stage (see Animations.tsx): the statement lights up word by word, the first photo grows from
 * an inset card to full screen, then each next photo wipes up over the last.
 */
export default function GalleryStage() {
  return (
    <section className="gs" data-stage>
      <div className="gs-pin">
        <div className="wrap gs-head">
          <div className="kicker">Life at Emaar Hills</div>
          <h2 className="gs-h2">Golf, parks, retail and leisure on the doorstep</h2>
        </div>
        <div className="gs-media">
          {ITEMS.map((it) => (
            <figure className="gs-slide" key={it.img}>
              <div className="gs-img"><Pic name={it.img} alt={it.alt} sizes="100vw" /></div>
              <figcaption className="gs-cap">
                <b>{it.title}</b>
                <span>{it.line} {it.cite && <C n={it.cite} />}</span>
              </figcaption>
            </figure>
          ))}
        </div>
        <div className="gs-count" aria-hidden="true"><span className="gs-now">01</span> / {String(ITEMS.length).padStart(2, "0")}</div>
      </div>
      <div className="wrap"><p className="note gs-note">Images are illustrative renderings, not final designs.</p></div>
    </section>
  );
}
