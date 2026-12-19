import type { Metadata } from "next";
import Link from "next/link";
import { WA } from "@/lib/content";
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
        <p className="sub">You are on the list. Quadrant will send the price list, floor plans and payment plan the day Emaar releases them.</p>
        <div className="acts">
          <a className="btn solid" href={WA} target="_blank" rel="noopener noreferrer">Message on WhatsApp</a>
          <Link className="btn" href="/dubai-mansions">Explore Dubai Mansions</Link>
        </div>
      </div>
    </section>
  );
}
