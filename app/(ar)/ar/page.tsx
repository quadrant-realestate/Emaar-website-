import Link from "next/link";
import HeroSlides from "@/components/HeroSlides";
import Gallery, { GalleryItem } from "@/components/Gallery";
import { Brochure, Frame, Register } from "@/components/ui";
import Mark from "@/components/Mark";

const L = "ar" as const;

const STATS: { to: number; dec?: number; pre?: string; suf: string; label: string }[] = [
  { to: 100, suf: " مليار درهم", label: "إجمالي قيمة المشروع" },
  { to: 40000, suf: "", label: "مسكن فائق الفخامة" },
  { to: 33.4, dec: 1, suf: " مليون", label: "قدم مربع من الأرض" },
  { to: 10000, suf: "+", label: "قدم مربع، قصور الإطلاق الأول" },
];

const TICKER = ["مجتمع بقيمة 100 مليار درهم", "40,000 مسكن فائق الفخامة", "قصور دبي من 10,000 قدم مربع", "بجوار دبي هيلز إستيت", "ملعب غولف عالمي"];

const CARDS = [
  { href: "/ar/dubai-mansions", title: "قصور دبي", line: "المجموعة الأولى، من 10,000 قدم مربع." },
  { href: "/ar/location-and-masterplan", title: "الموقع", line: "بجوار دبي هيلز إستيت ودبي هيلز مول." },
  { href: "/ar/price-and-payment-plan", title: "الأسعار والسداد", line: "اطلب قائمة الأسعار الخاصة وخطة السداد." },
  { href: "/ar/how-to-buy", title: "طريقة الشراء", line: "مسار الشراء على الخارطة، خطوة بخطوة." },
];

const ICON = { width: 34, height: 34, viewBox: "0 0 32 32", fill: "none", stroke: "currentColor", strokeWidth: 1.2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true };
const AMEN: { icon: React.ReactNode; t: string; d: string }[] = [
  { t: "غولف عالمي", d: "وصول مباشر إلى الملعب", icon: <svg {...ICON}><path d="M10 28V4l12 6-12 6" /><ellipse cx="14" cy="28" rx="8" ry="2" /></svg> },
  { t: "حدائق منسقة", d: "مساحات خضراء في كل مكان", icon: <svg {...ICON}><path d="M16 29V14" /><path d="M16 14c-6 0-9-4-9-9 6 0 9 3 9 9Zm0 0c6 0 9-4 9-9-6 0-9 3-9 9Z" /><path d="M9 29h14" /></svg> },
  { t: "دبي هيلز مول", d: "على بعد خطوات", icon: <svg {...ICON}><path d="M6 11h20l-1.5 17h-17L6 11Z" /><path d="M11 11V9a5 5 0 0 1 10 0v2" /></svg> },
  { t: "العافية والترفيه", d: "مسابح ومنتجعات صحية ونوادٍ", icon: <svg {...ICON}><path d="M3 22c3 0 3 2 6.5 2s3.5-2 6.5-2 3.5 2 6.500 2S26 22 29 22" /><path d="M9 18V8a3 3 0 0 1 6 0M17 18V8a3 3 0 0 1 6 0" /></svg> },
];

const GALLERY: GalleryItem[] = [
  { img: "p-golf-lake", alt: "ملعب غولف عالمي مع حواجز رملية وبحيرة وممرات خضراء", title: "غولف عالمي", line: "وصول مباشر إلى ملعب عالمي عند عتبة منزلك." },
  { img: "a0", alt: "حديقة منسقة تتنزه فيها العائلات على الممرات", title: "حدائق منسقة", line: "شبكة من المساحات الخضراء للمشي وركوب الدراجات واللعب." },
  { img: "b1", alt: "ممشى للتسوق تحف به الأشجار والمقاهي", title: "تجزئة راقية", line: "مقاهٍ ومطاعم ودبي هيلز مول على بعد خطوات." },
  { img: "b3", alt: "مسبح منتجعي مع أجنحة ونخيل وقت الغروب", title: "العافية والترفيه", line: "مسابح ومنتجعات صحية ونوادٍ صُممت لحياة منتجعية يومية." },
  { img: "g-clubhouse", alt: "نادٍ من الحجر الرملي بشرفات مقوسة عميقة ونخيل", title: "النادي", line: "أقواس وشرفات ومروج مشذبة." },
  { img: "p-townhouses-skyline", alt: "شوارع من البيوت المتلاصقة وأفق دبي في البعيد", title: "الحي", line: "شوارع مناسبة للمشي وأفق المدينة في الأفق." },
  { img: "p-villa-garden", alt: "فلل مدرجة مع مرج منسق والمدينة في البعيد", title: "حدائق خاصة", line: "مروج وشرفات بجوار كل فيلا." },
  { img: "b2", alt: "ملاعب بادل ونادٍ بين الفلل", title: "حياة نشطة", line: "ملاعب وممرات ونوادٍ لكل يوم." },
];

export default function Home() {
  return (
    <>
      <section className="hero">
        <HeroSlides images={["h-golf-skyline", "h-aerial-community", "h-boulevard-sunrise", "h-glass-villa", "h-lagoon-homes"]} />
        <div className="wrap hero-in">
          <div className="crumbs">دبي · إعمار · فصل جديد</div>
          <h1><span className="mask"><span>إعمار</span></span><span className="mask"><span>هيلز</span></span></h1>
          <p className="sub">مجتمع سكني متكامل بقيمة 100 مليار درهم يضم 40,000 مسكن فائق الفخامة، مع ملعب غولف عالمي وقصور دبي من 10,000 قدم مربع، بجوار دبي هيلز إستيت.</p>
          <div className="acts">
            <Link className="btn solid" href="/ar/contact#register">اطلب قائمة الأسعار</Link>
            <Link className="btn" href="/ar/dubai-mansions">استكشف قصور دبي</Link>
          </div>
        </div>
        <div className="hero-meta"><span>مرّر</span><i /></div>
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
            <div className="kicker">الرؤية</div>
            <h2>معيار جديد للحياة في دبي</h2>
            <p className="lead">إعمار هيلز مجتمع سكني متكامل جديد بجوار دبي هيلز إستيت ودبي هيلز مول، صُمم لسكان يتوقعون المزيد: مساحة وخصوصية ومناظر خضراء ومرافق بمستوى المنتجعات داخل المدينة.</p>
            <p>إصداره الأول، قصور دبي، مجموعة محدودة من المنازل تبدأ من 10,000 قدم مربع، صُممت بعمارة خالدة وقطع أراضٍ واسعة وتنسيق حدائق متكامل.</p>
            <div className="acts"><Link className="btn solid" href="/ar/contact#register">سجّل اهتمامك</Link><Link className="link" href="/ar/about">اقرأ الرؤية</Link></div>
          </div>
          <Frame name="p-villas-aerial" alt="منظر جوي لفلل فاخرة بين النخيل والحدائق وبحيرة" ratio="ratio-45" par hq sizes="100vw" />
        </div>
      </section>

      <section className="sec green feature">
        <div className="wrap grid2 eq">
          <Frame name="p-villa-cube" alt="فيلا بيضاء عصرية بنوافذ زجاجية من الأرض إلى السقف ومسبح لا متناهي" ratio="ratio-45" par hq sizes="100vw" />
          <div className="prose">
            <div className="kicker">المجموعة الأولى</div>
            <h2>قصور دبي</h2>
            <p className="lead">جوهرة إعمار هيلز: مجموعة محدودة من القصور فائقة الفخامة بواجهات مهيبة ومساحات معيشة بارتفاع مزدوج وحدائق صُممت للضيافة.</p>
            <ul className="chips"><li>10,000 قدم مربع</li><li>12,000 قدم مربع</li><li>+15,000 قدم مربع</li></ul>
            <div className="acts"><Link className="btn solid" href="/ar/contact#register">اطلب قائمة الأسعار</Link><Link className="link" href="/ar/dubai-mansions">اكتشف القصور</Link></div>
          </div>
        </div>
      </section>

      <section className="sec" id="gallery">
        <div className="wrap">
          <div className="head grid2" style={{ marginBottom: 46 }}>
            <div><div className="kicker">الحياة في إعمار هيلز</div><h2>حياة منتجعية كل يوم</h2></div>
            <p className="lead">الغولف والحدائق والتجزئة الراقية والترفيه جزء من المخطط العام، فأفضل ما في دبي على بعد خطوات من بابك. اضغط على أي صورة لعرضها بملء الشاشة.</p>
          </div>
          <Gallery items={GALLERY} />
        </div>
      </section>

      <section className="statement">
        <div className="wrap">
          <Mark className="statement-mark" />
          <p className="statement-q">عِش فوق المألوف.</p>
          <p className="statement-s">مجتمع بقيمة 100 مليار درهم يضم 40,000 مسكن، بجوار دبي هيلز إستيت.</p>
          <Link className="btn solid" href="/ar/contact#register">اطلب قائمة الأسعار</Link>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="head"><div className="kicker">استكشف</div><h2>اكتشف إعمار هيلز</h2></div>
          <div className="cards c4">
            {CARDS.map((c) => (
              <Link className="card" href={c.href} key={c.href}>
                <h3>{c.title}</h3><p>{c.line}</p><span className="go">اقرأ المزيد</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Brochure lang={L} />

      <Register lang={L} />
    </>
  );
}
