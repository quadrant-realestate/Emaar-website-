import type { Metadata, Viewport } from "next";
import { Lato, Marcellus } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Animations from "@/components/Animations";
import "lenis/dist/lenis.css";
import "./globals.css";

// Emaar-style type: Marcellus is the closest free match to Optima; Lato is Emaar's body face.
const marcellus = Marcellus({ subsets: ["latin"], weight: "400", variable: "--font-marcellus", display: "swap" });
const lato = Lato({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-lato", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.theemaarhills.com"),
  alternates: { canonical: "./" },
  openGraph: { type: "website", siteName: "Emaar Hills", images: [{ url: "/og-home.jpg", width: 1200, height: 630, alt: "Emaar Hills" }] },
  title: { default: "Emaar Hills: AED 100 Billion Launch Next to Dubai Hills Estate", template: "%s | Emaar Hills" },
  description: "40,000 ultra-luxury homes, a championship golf course and Dubai Mansions from 10,000 sq ft. Every fact from the source, and early access to the price list.",
};
export const viewport: Viewport = { themeColor: "#F6F2EA", width: "device-width", initialScale: 1, viewportFit: "cover" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${marcellus.variable} ${lato.variable}`}>
      <body>
        <script dangerouslySetInnerHTML={{ __html: `try{if(matchMedia("(min-width:1001px)").matches&&!matchMedia("(prefers-reduced-motion:reduce)").matches)document.documentElement.classList.add("motion")}catch(e){}` }} />
        <noscript><style>{`.mask>span{opacity:1!important}.frame.r{clip-path:none!important}.bar .md{transform:none!important}`}</style></noscript>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <Animations />
      </body>
    </html>
  );
}
