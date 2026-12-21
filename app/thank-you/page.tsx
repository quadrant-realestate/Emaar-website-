import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Thank you",
  description: "Your details have been received.",
  robots: { index: false, follow: false },
};

export default function Page() {
  return (
    <section className="hero page-hero">
      <div className="slides"><div className="slide on"><Image src="/hero/p-skyline-dawn.webp" alt="" fill sizes="100vw" priority unoptimized /></div></div>
      <div className="wrap hero-in">
        <div className="crumbs"><Link href="/">Emaar Hills</Link><span>/</span>Thank you</div>
        <h1><span className="mask"><span>Thank you</span></span></h1>
        <p className="sub">Thank you for registering. A senior adviser will contact you shortly with the price list, payment plan and floor plans.</p>
        <div className="acts">
          <Link className="btn solid" href="/dubai-mansions">Explore Dubai Mansions</Link>
        </div>
      </div>
    </section>
  );
}
