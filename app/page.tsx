import Link from "next/link";
import HeroSlides from "@/components/HeroSlides";
import Gallery, { GalleryItem } from "@/components/Gallery";
import { Frame, Pic, Register } from "@/components/ui";

const STATS: { to: number; dec?: number; pre?: string; suf: string; label: string }[] = [
  { to: 100, pre: "AED ", suf: "bn", label: "Total development value" },
  { to: 40000, suf: "", label: "Ultra-luxury residences" },
  { to: 33.4, dec: 1, suf: "M", label: "Sq ft of land" },
  { to: 10000, suf: "+", label: "Sq ft mansions, first release" },
];

const LIFE = [
  { img: "b0", title: "Championship golf", line: "Direct access to a championship course on your doorstep." },
  { img: "a0", title: "Landscaped parks", line: "A network of green space for walking, cycling and play." },
  { img: "b1", title: "Premium retail", line: "Cafés, dining and Dubai Hills Mall just a stroll away." },
  { img: "b3", title: "Wellness and leisure", line: "Pools, spas and clubs designed for everyday resort living." },
];

const TILES = [
  { href: "/dubai-mansions", img: "p-mansion-night", title: "Dubai Mansions", line: "The first collection, from 10,000 sq ft" },
  { href: "/location-and-masterplan", img: "p-skyline-dawn", title: "Location", line: "Beside Dubai Hills Estate" },
  { href: "/price-and-payment-plan", img: "p-villa-glass-dusk", title: "Price and plan", line: "Request the private price list" },
  { href: "/how-to-buy", img: "p-living-1", title: "How to buy", line: "The off-plan path, step by step" },
];

const GALLERY: GalleryItem[] = [
  { img: "b0", alt: "Championship golf fairway with a lake and the Dubai skyline", title: "Championship golf", line: "Fairways framed by the skyline", size: "big" },
  { img: "g-clubhouse", alt: "Sandstone clubhouse with deep arched verandas and palms", title: "The clubhouse", line: "Arches, verandas and manicured lawns", size: "tall" },
  { img: "b3", alt: "Resort-style pool with cabanas and palms at golden hour", title: "Resort pools", line: "Water, shade and space to unwind" },
  { img: "g-aerial-community", alt: "Aerial view of a landscaped villa community with the skyline behind", title: "The community", line: "Tree-lined streets and private gardens", size: "wide" },
  { img: "a0", alt: "Landscaped park with families walking along paths", title: "Parks and walks", line: "Green space at the heart of daily life" },
  { img: "b1", alt: "Tree-lined retail promenade with cafés", title: "The promenade", line: "Dining and retail in the shade", size: "tall" },
  { img: "g-boulevard-sunrise", alt: "Palm-lined boulevard at sunrise with the Burj Khalifa in the distance", title: "Boulevards", line: "Sunrise over a palm-lined avenue", size: "wide" },
  { img: "b2", alt: "Padel courts and a clubhouse among the villas", title: "Active living", line: "Courts, paths and clubs for every day", size: "wide" },
  { img: "p-mansion-night", alt: "Contemporary mansion lit at night", title: "Dubai Mansions", line: "Architecture made for evenings", size: "big" },
  { img: "p-mansion-pool", alt: "Mansion terrace with a pool", title: "Private terraces", line: "Pools and loggias at home", size: "wide" },
  { img: "p-mansion-hall", alt: "Double-height living hall with a fireplace", title: "Grand interiors", line: "Double-height living halls", size: "wide" },
  { img: "p-skyline-dawn", alt: "Dubai skyline at dawn", title: "Dubai, close by", line: "The city within easy reach", size: "wide" },
];

export default function Home() {
  return (
    <>
      <section className="hero">
        <HeroSlides images={["p-golf-fairway", "p-mansion-dusk", "p-villas-aerial"]} />
        <div className="wrap hero-in">
          <div className="crumbs">DUBAI · EMAAR · A NEW CHAPTER</div>
          <h1><span className="mask"><span>Emaar</span></span><span className="mask"><span>Hills</span></span></h1>
          <p className="sub">An AED 100 billion master community of 40,000 ultra-luxury residences, with a championship golf course and Dubai Mansions from 10,000 sq ft, beside Dubai Hills Estate.</p>
          <div className="acts">
            <Link className="btn solid" href="/contact#register">Request the price list</Link>
            <Link className="btn" href="/dubai-mansions">Explore Dubai Mansions</Link>
          </div>
        </div>
        <div className="hero-meta"><span>SCROLL</span><i /></div>
      </section>

      <section className="stats">
        <div className="wrap">
          {STATS.map((s) => (
            <div className="stat" key={s.label}>
              <b>{s.pre}<span className="cnt" data-to={s.to} data-dec={s.dec ?? 0}>{s.to.toLocaleString("en-US", { minimumFractionDigits: s.dec ?? 0 })}</span>{s.suf}</b>
              <span>{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="sec">
        <div className="wrap grid2 rev intro">
          <div className="prose">
            <div className="kicker">The vision</div>
            <h2>A new standard of living in Dubai</h2>
            <p className="lead">Emaar Hills is a new master community beside Dubai Hills Estate and Dubai Hills Mall, planned for residents who expect more: space, privacy, green landscapes and resort-level amenities within the city.</p>
            <p>Its first release, Dubai Mansions, is a limited collection of homes from 10,000 sq ft, designed with timeless architecture, expansive plots and immersive landscaping.</p>
            <div className="acts"><Link className="btn solid" href="/contact#register">Register interest</Link><Link className="link" href="/about">Read the vision</Link></div>
          </div>
          <Frame name="g-aerial-community" alt="Aerial view of a landscaped villa community with tree-lined roads and the city skyline behind" ratio="ratio-45" par sizes="(max-width:1000px) 100vw, 50vw" />
        </div>
      </section>

      <section className="sec green feature">
        <div className="wrap grid2 eq">
          <Frame name="p-mansion-entrance" alt="Grand mansion entrance with a reflecting water feature and landscaped lawn" ratio="ratio-45" par sizes="(max-width:1000px) 100vw, 50vw" />
          <div className="prose">
            <div className="kicker">The first collection</div>
            <h2>Dubai Mansions</h2>
            <p className="lead">The crown jewel of Emaar Hills: a limited collection of ultra-luxury mansions with grand façades, double-height living spaces and gardens made for entertaining.</p>
            <ul className="chips"><li>10,000 sq ft</li><li>12,000 sq ft</li><li>15,000+ sq ft</li></ul>
            <div className="acts"><Link className="btn solid" href="/contact#register">Request the price list</Link><Link className="link" href="/dubai-mansions">Discover the mansions</Link></div>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="head grid2" style={{ marginBottom: 46 }}>
            <div><div className="kicker">Life at Emaar Hills</div><h2>Resort living, every day</h2></div>
            <p className="lead">Golf, parks, premium retail and leisure are woven into the masterplan, so the best of Dubai is a short walk from your front door.</p>
          </div>
          <div className="life">
            {LIFE.map((l) => (
              <article className="life-i" key={l.title}>
                <div className="life-img"><Pic name={l.img} alt="" sizes="(max-width:700px) 100vw, (max-width:1000px) 50vw, 25vw" /></div>
                <h3>{l.title}</h3>
                <p>{l.line}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="sec stone" id="gallery">
        <div className="wrap">
          <div className="head grid2" style={{ marginBottom: 46 }}>
            <div><div className="kicker">Gallery</div><h2>A glimpse of the lifestyle</h2></div>
            <p className="lead">Tap any photo to view it full screen. Images are illustrative and show the lifestyle and setting of Emaar Hills.</p>
          </div>
          <Gallery items={GALLERY} />
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="head"><div className="kicker">Explore</div><h2>Discover Emaar Hills</h2></div>
          <div className="tiles">
            {TILES.map((t) => (
              <Link className="tile" href={t.href} key={t.href}>
                <Pic name={t.img} alt="" sizes="(max-width:700px) 100vw, (max-width:1000px) 50vw, 25vw" />
                <span className="tile-cap"><b>{t.title}</b><i>{t.line}</i></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Register />
    </>
  );
}
