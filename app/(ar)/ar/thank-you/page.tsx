import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "شكرًا لك",
  description: "لقد استلمنا بياناتك.",
  robots: { index: false, follow: false },
};

export default function Page() {
  return (
    <section className="hero page-hero">
      <div className="wrap hero-in">
        <div className="crumbs"><Link href="/ar">إعمار هيلز</Link><span>/</span>شكرًا لك</div>
        <h1><span className="mask"><span>شكرًا لك</span></span></h1>
        <p className="sub">شكرًا لتسجيلك. سيتواصل معك مستشار أول قريبًا ومعه قائمة الأسعار وخطة السداد والمخططات.</p>
        <div className="acts">
          <Link className="btn solid" href="/ar/dubai-mansions">استكشف قصور دبي</Link>
        </div>
      </div>
    </section>
  );
}
