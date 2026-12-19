import type { Metadata, Viewport } from "next";
import { Lato, Marcellus } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Animations from "@/components/Animations";
import WhatsAppButton from "@/components/WhatsAppButton";
import "lenis/dist/lenis.css";
import "./globals.css";

// Emaar-style type: Marcellus is the closest free match to Optima; Lato is Emaar's body face.
const marcellus = Marcellus({ subsets: ["latin"], weight: "400", variable: "--font-marcellus", display: "swap" });
const lato = Lato({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-lato", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.theemaarhills.com"),
  alternates: { canonical: "./" },
  openGraph: { type: "website", siteName: "Emaar Hills by Quadrant", images: [{ url: "/assets/b0.jpg", width: 1344, height: 756 }] },
  title: { default: "Emaar Hills: AED 100 Billion Launch Next to Dubai Hills Estate | Quadrant", template: "%s | Emaar Hills by Quadrant" },
  description: "40,000 ultra-luxury homes, a championship golf course and Dubai Mansions from 10,000 sq ft. Every fact from the source, and early access to the price list.",
};
export const viewport: Viewport = { themeColor: "#F6F2EA" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${marcellus.variable} ${lato.variable}`}>
      <body>
        <noscript><style>{`.mask>span{opacity:1!important}.frame.r{clip-path:none!important}.bar .md{transform:none!important}`}</style></noscript>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <WhatsAppButton />
        <Animations />
      </body>
    </html>
  );
}
