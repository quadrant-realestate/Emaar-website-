import Image from "next/image";
import Link from "next/link";
import { BarRow, PAGE, PageKey, QA, SOURCES, UPDATED, WA } from "@/lib/content";
import RegisterForm from "./RegisterForm";

/** Source citation markers, e.g. [1][3] */
export const C = ({ n }: { n: number[] }) => (
  <>{n.map((i) => <span className="src" key={i}>[{i}]</span>)}</>
);

export const Pic = ({ name, alt, sizes = "(max-width:1000px) 100vw, 50vw", priority }: { name: string; alt: string; sizes?: string; priority?: boolean }) => (
  <Image src={name.includes(".") ? `/assets/${name}` : `/assets/${name}.jpg`} alt={alt} fill sizes={sizes} priority={priority} quality={92} />
);

/** Image frame with clip reveal (and optional parallax) driven by <Motion/> */
export const Frame = ({ name, alt, ratio = "ratio-45", par = false, sizes, style }: { name: string; alt: string; ratio?: string; par?: boolean; sizes?: string; style?: React.CSSProperties }) => (
  <div className={`frame r ${ratio}`} data-par={par ? "" : undefined} style={style}>
    {par ? <div className="par"><Pic name={name} alt={alt} sizes={sizes} /></div> : <Pic name={name} alt={alt} sizes={sizes} />}
  </div>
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
    <div className="slides"><div className="slide on"><Pic name={img} alt="" sizes="100vw" priority /></div></div>
    <div className="wrap hero-in">
      <div className="crumbs"><Link href="/">Emaar Hills</Link><span>/</span>{crumb}</div>
      <h1><span className="mask"><span>{title}</span></span></h1>
      <p className="sub">{sub}</p>
      <p className="note" style={{ color: "rgba(247,248,244,.7)", margin: 0 }}>Last updated {UPDATED} · Researched by Quadrant Properties from Emaar filings and Dubai Land Department data</p>
    </div>
  </section>
);
