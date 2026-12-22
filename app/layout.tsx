import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Jost } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CtaBand from "@/components/CtaBand";
import Animations from "@/components/Animations";
import Intro from "@/components/Intro";
import Cursor from "@/components/Cursor";
import "lenis/dist/lenis.css";
import "./globals.css";
import "./luxe.css";
import "./premium.css";
import "./light.css";
import "./dark-panels.css";

// Luxury editorial type: Cormorant Garamond for headings, Jost for body text.
const cormorant = Cormorant_Garamond({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-cormorant", display: "swap" });
const jost = Jost({ subsets: ["latin"], weight: ["300", "400", "500"], variable: "--font-jost", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.theemaarhills.com"),
  alternates: { canonical: "./" },
  openGraph: { type: "website", siteName: "Emaar Hills", images: [{ url: "/og-home.jpg", width: 1200, height: 630, alt: "Emaar Hills" }] },
  title: { default: "Emaar Hills Dubai: AED 100 Billion Community Next to Dubai Hills Estate", template: "%s | Emaar Hills" },
  description: "40,000 ultra-luxury homes, a championship golf course and Dubai Mansions from 10,000 sq ft. Register your interest for the price list, payment plan and a private briefing.",
};
export const viewport: Viewport = { themeColor: "#F4EFE4", width: "device-width", initialScale: 1, viewportFit: "cover" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${cormorant.variable} ${jost.variable}`}>
      <body>
        <script dangerouslySetInnerHTML={{ __html: `try{if(sessionStorage.getItem("intro"))document.documentElement.classList.add("seen");else sessionStorage.setItem("intro","1")}catch(e){}try{if(matchMedia("(min-width:1001px)").matches&&!matchMedia("(prefers-reduced-motion:reduce)").matches)document.documentElement.classList.add("motion")}catch(e){}` }} />
        <noscript><style>{`.mask>span{opacity:1!important}.frame.r{clip-path:none!important}.bar .md{transform:none!important}`}</style></noscript>
        <Intro />
        <Header />
        <main id="main">{children}</main>
        <CtaBand />
        <Footer />
        <Animations />
        <Cursor />
      </body>
    </html>
  );
}
