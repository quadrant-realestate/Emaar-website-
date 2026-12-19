import Link from "next/link";
import HeroSlides from "@/components/HeroSlides";
import Tiers from "@/components/Tiers";
import GalleryStage from "@/components/GalleryStage";
import { C, Frame, Register, Sources } from "@/components/ui";
import { UPDATED } from "@/lib/content";

const FACTS: [string, React.ReactNode][] = [
  ["Developer", <>Emaar, through Emaar Hills L.L.C <C n={[4]} /></>],
  ["Total value", <>AED 100 billion <C n={[1]} /></>],
  ["Homes planned", <>40,000 ultra-luxury residences <C n={[1]} /></>],
  ["Location", <>Adjacent to Dubai Hills Estate, near Dubai Hills Mall <C n={[1, 6]} /></>],
  ["Land", <>33.4 million sq ft gross land area (as “Dubai Estate”) <C n={[6]} /></>],
  ["First release", <>Dubai Mansions: 10,000 to 15,000+ sq ft <C n={[1, 3]} /></>],
  ["Amenities", <>Championship golf course access, wellness and leisure, premium retail, landscaped parks <C n={[1]} /></>],
  ["Prices", <span className="tag">Not released by Emaar</span>],
  ["Payment plan", <span className="tag">Not released by Emaar</span>],
  ["Handover date", <span className="tag">Not released by Emaar</span>],
  ["DLD registration", <>No Emaar Hills or Dubai Mansions project or sale in DLD open data to 16 Dec 2026 <C n={[13]} /></>],
];

export default function Home() {
  return (
    <>
      <section className="hero">
        <HeroSlides images={["p-golf-fairway", "p-mansion-dusk", "p-villas-aerial"]} />
        <div className="wrap hero-in">
          <div className="crumbs">DUBAI · EMAAR · NEW LAUNCH</div>
          <h1><span className="mask"><span>Emaar</span></span><span className="mask"><span>Hills</span></span></h1>
          <p className="sub">Emaar’s AED 100 billion launch: 40,000 ultra-luxury homes, a championship golf course and Dubai Mansions from 10,000 sq ft, beside Dubai Hills Estate.</p>
          <div className="acts">
            <a className="btn solid" href="#register">Get the price list</a>
            <Link className="btn" href="/dubai-mansions">Explore Dubai Mansions</Link>
          </div>
        </div>
        <div className="hero-meta"><span>EMAAR HILLS</span><i /><span>DUBAI</span></div>
      </section>

      <section className="sec">
        <div className="wrap grid2">
          <div>
            <div className="kicker">At a glance</div>
            <h2>Emaar Hills in short</h2>
            <p className="lead" style={{ marginTop: 28 }}>A new master community beside Dubai Hills Estate and Dubai Hills Mall. Its first release is Dubai Mansions. Emaar has not yet released prices, a payment plan or a handover date (checked {UPDATED}).</p>
            <figure style={{ margin: "40px 0 0" }}>
              <Frame name="g-aerial-community" alt="Aerial view of a landscaped villa community with tree-lined roads and the city skyline behind" ratio="ratio-43" par sizes="(max-width:1000px) 100vw, 40vw" />
              <figcaption className="cap">A landscaped master community beside Dubai Hills Estate</figcaption>
            </figure>
          </div>
          <dl className="facts" style={{ margin: 0 }}>
            {FACTS.map(([t, d]) => <div className="fact" key={t}><dt>{t}</dt><dd>{d}</dd></div>)}
          </dl>
        </div>
      </section>

      <section className="sec green">
        <div className="wrap">
          <div className="plan">
            <Tiers
              sub="Approx. built-up area"
              photo={{ src: "a1", alt: "Dubai Mansions: modern villa with a pool at golden hour" }}
              after={
                <>
                  <p className="note" style={{ marginTop: 22 }}>Squares show relative built-up area, not plots. Tiers from the developer sales page <C n={[3]} />; final sizes will be confirmed in Emaar’s floor plans.</p>
                  <Link className="btn" style={{ marginTop: 20 }} href="/dubai-mansions">Sizes, design and status</Link>
                </>
              }
            >
              <div className="kicker">The first release</div>
              <h2 style={{ marginBottom: 26 }}>Dubai Mansions</h2>
              <p className="lead" style={{ marginBottom: 34 }}>Emaar calls them the “crown jewel” of Emaar Hills: a limited collection on expansive plots, with grand façades and immersive landscaping. <C n={[1]} /></p>
            </Tiers>
          </div>
        </div>
      </section>

      <GalleryStage />

      <Register />
      <Sources ids={[1, 3, 4, 5, 6, 9, 11, 13]} />
    </>
  );
}
