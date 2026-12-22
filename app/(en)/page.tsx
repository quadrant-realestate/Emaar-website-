import Link from "next/link";
import HeroSlides from "@/components/HeroSlides";
import Gallery, { GalleryItem } from "@/components/Gallery";
import { Brochure, Frame, Register } from "@/components/ui";
import Mark from "@/components/Mark";

const STATS: { to: number; dec?: number; pre?: string; suf: string; label: string }[] = [
  { to: 100, pre: "AED ", suf: "bn", label: "Total development value" },
  { to: 40000, suf: "", label: "Ultra-luxury residences" },
  { to: 33.4, dec: 1, suf: "M", label: "Sq ft of land" },
  { to: 10000, suf: "+", label: "Sq ft mansions, first release" },
];

const TICKER = ["AED 100 billion community", "40,000 ultra-luxury residences", "Dubai Mansions from 10,000 sq ft", "Beside Dubai Hills Estate", "Championship golf course"];

const CARDS = [
  { href: "/dubai-mansions", title: "Dubai Mansions", line: "The first collection, from 10,000 sq ft." },
  { href: "/location-and-masterplan", title: "Location", line: "Beside Dubai Hills Estate and Dubai Hills Mall." },
  { href: "/price-and-payment-plan", title: "Price and plan", line: "Request the private price list and payment plan." },
  { href: "/how-to-buy", title: "How to buy", line: "The off-plan path, step by step." },
];

const ICON = { width: 34, height: 34, viewBox: "0 0 32 32", fill: "none", stroke: "currentColor", strokeWidth: 1.2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true };
const AMEN: { icon: React.ReactNode; t: string; d: string }[] = [
  { t: "Championship golf", d: "Direct course access", icon: <svg {...ICON}><path d="M10 28V4l12 6-12 6" /><ellipse cx="14" cy="28" rx="8" ry="2" /></svg> },
  { t: "Landscaped parks", d: "Green space throughout", icon: <svg {...ICON}><path d="M16 29V14" /><path d="M16 14c-6 0-9-4-9-9 6 0 9 3 9 9Zm0 0c6 0 9-4 9-9-6 0-9 3-9 9Z" /><path d="M9 29h14" /></svg> },
  { t: "Dubai Hills Mall", d: "Just a stroll away", icon: <svg {...ICON}><path d="M6 11h20l-1.5 17h-17L6 11Z" /><path d="M11 11V9a5 5 0 0 1 10 0v2" /></svg> },
  { t: "Wellness and leisure", d: "Pools, spas and clubs", icon: <svg {...ICON}><path d="M3 22c3 0 3 2 6.5 2s3.5-2 6.5-2 3.5 2 6.500 2S26 22 29 22" /><path d="M9 18V8a3 3 0 0 1 6 0M17 18V8a3 3 0 0 1 6 0" /></svg> },
];

const GALLERY: GalleryItem[] = [
  { img: "p-golf-lake", alt: "Championship golf course with bunkers, a lake and green fairways", title: "Championship golf", line: "Direct access to a championship course on your doorstep." },
  { img: "a0", alt: "Landscaped park with families walking along paths", title: "Landscaped parks", line: "A network of green space for walking, cycling and play." },
  { img: "b1", alt: "Tree-lined retail promenade with cafés", title: "Premium retail", line: "Cafés, dining and Dubai Hills Mall just a stroll away." },
  { img: "b3", alt: "Resort-style pool with cabanas and palms at golden hour", title: "Wellness and leisure", line: "Pools, spas and clubs designed for everyday resort living." },
  { img: "g-clubhouse", alt: "Sandstone clubhouse with deep arched verandas and palms", title: "The clubhouse", line: "Arches, verandas and manicured lawns." },
  { img: "p-townhouses-skyline", alt: "Townhouse streets with the Dubai skyline on the horizon", title: "The neighbourhood", line: "Walkable streets with the skyline in the distance." },
  { img: "p-villa-garden", alt: "Terraced villas with a landscaped lawn and the city in the distance", title: "Private gardens", line: "Lawns and terraces beside every villa." },
  { img: "b2", alt: "Padel courts and a clubhouse among the villas", title: "Active living", line: "Courts, paths and clubs for every day." },
];

export default function Home() {
  return (
    <>
      <section className="hero">
        <HeroSlides images={["h-golf-skyline", "h-aerial-community", "h-boulevard-sunrise", "h-glass-villa", "h-lagoon-homes"]} />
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

      <div className="ticker" aria-hidden="true">
        <div className="ticker-t">
          {[0, 1].map((k) => (
            <ul key={k}>{TICKER.map((t) => <li key={t}>{t}</li>)}</ul>
          ))}
        </div>
      </div>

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

      <section className="amen">
        <div className="wrap">
          {AMEN.map((a) => (
            <div className="amen-i" key={a.t}><span className="ico">{a.icon}</span><b>{a.t}</b><span>{a.d}</span></div>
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
          <Frame name="p-villas-aerial" alt="Aerial view of luxury villas among palms, gardens and a lagoon" ratio="ratio-45" par hq sizes="100vw" />
        </div>
      </section>

      <section className="sec green feature">
        <div className="wrap grid2 eq">
          <Frame name="p-villa-cube" alt="Contemporary white villa with floor-to-ceiling glass and an infinity pool" ratio="ratio-45" par hq sizes="100vw" />
          <div className="prose">
            <div className="kicker">The first collection</div>
            <h2>Dubai Mansions</h2>
            <p className="lead">The crown jewel of Emaar Hills: a limited collection of ultra-luxury mansions with grand façades, double-height living spaces and gardens made for entertaining.</p>
            <ul className="chips"><li>10,000 sq ft</li><li>12,000 sq ft</li><li>15,000+ sq ft</li></ul>
            <div className="acts"><Link className="btn solid" href="/contact#register">Request the price list</Link><Link className="link" href="/dubai-mansions">Discover the mansions</Link></div>
          </div>
        </div>
      </section>

      <section className="sec" id="gallery">
        <div className="wrap">
          <div className="head grid2" style={{ marginBottom: 46 }}>
            <div><div className="kicker">Life at Emaar Hills</div><h2>Resort living, every day</h2></div>
            <p className="lead">Golf, parks, premium retail and leisure are woven into the masterplan, so the best of Dubai is a short walk from your front door. Tap any photo to view it full screen.</p>
          </div>
          <Gallery items={GALLERY} />
        </div>
      </section>

      <section className="statement">
        <div className="wrap">
          <Mark className="statement-mark" />
          <p className="statement-q">Live above the ordinary.</p>
          <p className="statement-s">An AED 100 billion community of 40,000 residences, beside Dubai Hills Estate.</p>
          <Link className="btn solid" href="/contact#register">Request the price list</Link>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="head"><div className="kicker">Explore</div><h2>Discover Emaar Hills</h2></div>
          <div className="cards c4">
            {CARDS.map((c) => (
              <Link className="card" href={c.href} key={c.href}>
                <h3>{c.title}</h3><p>{c.line}</p><span className="go">READ MORE</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Brochure />

      <Register />
    </>
  );
}
