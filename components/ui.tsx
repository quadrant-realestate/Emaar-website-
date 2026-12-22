import Image from "next/image";
import Link from "next/link";
import { pageFor, PageKey, QA } from "@/lib/content";
import { href, Lang, UI } from "@/lib/i18n";
import RegisterForm, { BrochureForm } from "./RegisterForm";

export const Pic = ({ name, alt, sizes = "(max-width:1000px) 100vw, 50vw", priority, hq }: { name: string; alt: string; sizes?: string; priority?: boolean; hq?: boolean }) => (
  <Image src={name.includes(".") ? `/assets/${name}` : `/assets/${name}.jpg`} alt={alt} fill sizes={sizes} priority={priority} quality={hq ? 92 : 75} />
);

/** Image frame with clip reveal (and optional parallax) driven by <Motion/> */
export const Frame = ({ name, alt, ratio = "ratio-45", par = false, sizes, style, hq }: { name: string; alt: string; ratio?: string; par?: boolean; sizes?: string; style?: React.CSSProperties; hq?: boolean }) => (
  <div className={`frame r ${ratio}`} data-par={par ? "" : undefined} style={style}>
    {par ? <div className="par"><Pic name={name} alt={alt} sizes={sizes} hq={hq} /></div> : <Pic name={name} alt={alt} sizes={sizes} hq={hq} />}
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

export const Keep = ({ keys, lang = "en" }: { keys: PageKey[]; lang?: Lang }) => (
  <section className="sec tight">
    <div className="wrap">
      <div className="head"><h2>{UI[lang].keepReading}</h2></div>
      <div className="cards">
        {keys.map((k) => (
          <Link className="card" href={pageFor(lang, k).href} key={k}>
            <h3>{pageFor(lang, k).name}</h3><p>{pageFor(lang, k).desc}</p><span className="go">{UI[lang].readMore}</span>
          </Link>
        ))}
      </div>
    </div>
  </section>
);

/** Lower-commitment lead capture: name and email for the brochure and floor plans. */
export const Brochure = ({ lang = "en" }: { lang?: Lang }) => (
  <section className="bro">
    <div className="wrap bro-g">
      <div>
        <div className="kicker">{UI[lang].broKicker}</div>
        <h2>{UI[lang].broTitle}</h2>
        <p className="lead">{UI[lang].broLead}</p>
      </div>
      <BrochureForm />
    </div>
  </section>
);

export const Register = ({ lang = "en" }: { lang?: Lang }) => (
  <section className="sec reg" id="register">
    <div className="wrap reg-g">
      <div>
        <div className="kicker">{UI[lang].regKicker}</div>
        <h2>{UI[lang].regTitle}</h2>
        <p className="lead">{UI[lang].regLead}</p>
        <ul className="reg-pts">
          {UI[lang].regPts.map((t) => <li key={t}>{t}</li>)}
        </ul>
      </div>
      <div><RegisterForm /></div>
    </div>
  </section>
);

export const PageHero = ({ title, sub, img, crumb, lang = "en" }: { title: string; sub: string; img: string; crumb: string; lang?: Lang }) => (
  <section className="hero page-hero">
    <div className="slides"><div className="slide on"><Image src={`/hero/${img}.webp`} alt="" fill sizes="100vw" unoptimized priority /></div></div>
    <div className="wrap hero-in">
      <div className="crumbs"><Link href={href(lang, "/")}>{lang === "ar" ? "إعمار هيلز" : "Emaar Hills"}</Link><span>/</span>{crumb}</div>
      <h1><span className="mask"><span>{title}</span></span></h1>
      <p className="sub">{sub}</p>
      <div className="acts"><Link className="btn solid" href={href(lang, "/contact#register")}>{UI[lang].registerInterest}</Link></div>
    </div>
  </section>
);
