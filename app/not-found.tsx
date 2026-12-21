import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <section className="hero page-hero">
      <div className="wrap hero-in">
        <div className="crumbs"><Link href="/">Emaar Hills</Link><span>/</span>404</div>
        <h1><span className="mask"><span>This page has moved</span></span></h1>
        <p className="sub">The page you are looking for is not here, but the rest of Emaar Hills is. Explore the community, or speak to an adviser about Dubai Mansions.</p>
        <div className="acts">
          <Link className="btn solid" href="/">Back to home</Link>
          <Link className="btn" href="/dubai-mansions">Explore Dubai Mansions</Link>
          <Link className="btn" href="/contact#register">Request the price list</Link>
        </div>
      </div>
    </section>
  );
}
