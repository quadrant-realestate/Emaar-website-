import Image from "next/image";
import Link from "next/link";
import { BarRow, PAGE, PageKey, QA, SOURCES, UPDATED, WA } from "@/lib/content";
import RegisterForm from "./RegisterForm";

/** Source citation markers, e.g. [1][3] */
export const C = ({ n }: { n: number[] }) => (
  <>{n.map((i) => <span className="src" key={i}>[{i}]</span>)}</>
);

export const Pic = ({ name, alt, sizes = "(max-width:1000px) 100vw, 50vw", priority }: { name: string; alt: string; sizes?: string; priority?: boolean }) => (
  <Image src={name.includes(".") ? `/assets/${name}` : `/assets/${name}.jpg`} alt={alt} fill sizes={sizes} priority={priority} quality={75} />
);

/** Image frame with clip reveal (and optional parallax) driven by <Motion/> */
export const Frame = ({ name, alt, ratio = "ratio-45", par = false, sizes, style }: { name: string; alt: string; ratio?: string; par?: boolean; sizes?: string; style?: React.CSSProperties }) => (
  <div className={`frame r ${ratio}`} data-par={par ? "" : undefined} style={style}>
    {par ? <div className="par"><Pic name={name} alt={alt} sizes={sizes} /></div> : <Pic name={name} alt={alt} sizes={sizes} />}
  </div>
);

export type Shot = { name: string; alt: string; cap: string; ratio?: string };

/** Row of real photographs in the reveal frames, with captions. Photos show comparable Dubai communities, not Emaar Hills. */
export const Band = ({ kicker, title, shots, cols = 2, tone }: { kicker?: string; title?: string; shots: Shot[]; cols?: 1 | 2 | 3; tone?: "stone" }) => (
  <section className={`sec tight${tone ? ` ${tone}` : ""}`}>
    <div className="wrap">
      {title && <div className="head"><div className="kicker">{kicker}</div><h2>{title}</h2></div>}
      <div className={`band c${cols}`}>
        {shots.map((s) => (
          <figure key={s.name}>
            <Frame name={s.name} alt={s.alt} ratio={s.ratio ?? (cols === 1 ? "ratio-169" : "ratio-43")} par sizes={cols === 3 ? "(max-width:700px) 100vw, 33vw" : cols === 2 ? "(max-width:700px) 100vw, 50vw" : "100vw"} />
            <figcaption className="cap">{s.cap}</figcaption>
          </figure>
        ))}
      </div>
      <p className="note" style={{ marginTop: 20 }}>Photographs show comparable Dubai communities and are for illustration only. They are not images of Emaar Hills.</p>
    </div>
  </section>
);

/** Photo beside a short block of text. flip puts the photo on the left. */
export const Split = ({ img, alt, kicker, title, children, flip, tone, ratio = "ratio-43" }: { img: string; alt: string; kicker: string; title: string; children: React.ReactNode; flip?: boolean; tone?: "stone"; ratio?: string }) => (
  <section className={`sec tight${tone ? ` ${tone}` : ""}`}>
    <div className={`wrap grid2${flip ? " rev" : ""}`}>
      {flip && <Frame name={img} alt={alt} ratio={ratio} par />}
      <div className="prose"><div className="kicker">{kicker}</div><h2>{title}</h2>{children}</div>
      {!flip && <Frame name={img} alt={alt} ratio={ratio} par />}
    </div>
  </section>
);

/** Full-width photograph with a caption laid over the bottom edge. */
export const Full = ({ img, alt, title, line }: { img: string; alt: string; title: string; line: string }) => (
  <section className="full">
    <Frame name={img} alt={alt} ratio="" par sizes="100vw" />
    <div className="wrap full-cap"><b>{title}</b><span>{line}</span></div>
  </section>
);

/** One tall photo with two stacked beside it. */
export const Mosaic = ({ shots }: { shots: [Shot, Shot, Shot] }) => (
  <section className="sec tight">
    <div className="wrap">
      <div className="mosaic">
        {shots.map((s) => (
          <figure key={s.name}>
            <Frame name={s.name} alt={s.alt} ratio="" par sizes="(max-width:700px) 100vw, 60vw" />
            <figcaption>{s.cap}</figcaption>
          </figure>
        ))}
      </div>
    </div>
  </section>
);

export const Faq = ({ items }: { items: QA[] }) => (
  <div className="faq">
    {items.map(([q, a]) => (
      <details key={q}><summary>{q}</summary><div className="ans"><p>{a}</p></div></details>
    ))}
  </div>
);

export const Bars = ({ rows }: { rows: BarRow[] }) => {
  const scale = 75;
  return (
    <>
      <div className="bars">
        {rows.map((r) => (
          <div className="bar" key={r.name}>
            <div className="nm">{r.name}<small>{r.sub}</small></div>
            <div className="tr">
              <div className="md" style={{ width: `${(r.med / scale) * 100}%` }} />
              <div className="rg" style={{ left: `${(r.lo / scale) * 100}%`, width: `${((r.hi - r.lo) / scale) * 100}%` }} />
            </div>
            <div className="v">{r.med}M</div>
          </div>
        ))}
      </div>
      <div className="legend"><span><i className="k1" />Median price per home (AED)</span><span><i className="k2" />Range, lowest to highest</span></div>
    </>
  );
};

export const Keep = ({ keys }: { keys: PageKey[] }) => (
  <section className="sec tight">
    <div className="wrap">
      <div className="head"><h2>Keep reading</h2></div>
      <div className="cards">
        {keys.map((k) => (
          <Link className="card" href={PAGE[k].href} key={k}>
            <h3>{PAGE[k].name}</h3><p>{PAGE[k].desc}</p><span className="go">READ MORE</span>
          </Link>
        ))}
      </div>
    </div>
  </section>
);

export const Sources = ({ ids }: { ids: number[] }) => (
  <section className="sec tight">
    <div className="wrap">
      <div className="srcs">
        <h4>SOURCES</h4>
        <ol>{ids.map((i) => <li key={i}><b>[{i}]</b> {SOURCES[i]}</li>)}</ol>
        <p style={{ marginTop: 16 }}>Figures checked on {UPDATED}. Quadrant updates this guide when Emaar or the Dubai Land Department publishes new information.</p>
      </div>
    </div>
  </section>
);

export const Register = () => (
  <section className="sec reg" id="register">
    <div className="wrap reg-g">
      <div>
        <div className="kicker">Early access</div>
        <h2>Get the price list first</h2>
        <p className="lead">Emaar has not released prices or a payment plan. Register now and Quadrant will send you the price list, floor plans and payment plan the day Emaar releases them.</p>
        <p className="small">Prefer WhatsApp? <a href={WA}>Message Quadrant</a>. Quadrant is an independent RERA-licensed broker, not Emaar.</p>
      </div>
      <div><RegisterForm /></div>
    </div>
  </section>
);

export const PageHero = ({ title, sub, img, crumb }: { title: string; sub: string; img: string; crumb: string }) => (
  <section className="hero page-hero">
    <div className="slides"><div className="slide on"><Image src={`/hero/${img}.webp`} alt="" fill sizes="100vw" priority unoptimized /></div></div>
    <div className="wrap hero-in">
      <div className="crumbs"><Link href="/">Emaar Hills</Link><span>/</span>{crumb}</div>
      <h1><span className="mask"><span>{title}</span></span></h1>
      <p className="sub">{sub}</p>
      <p className="note" style={{ color: "rgba(247,248,244,.7)", margin: 0 }}>Last updated {UPDATED} · Researched by Quadrant Properties from Emaar filings and Dubai Land Department data</p>
    </div>
  </section>
);
