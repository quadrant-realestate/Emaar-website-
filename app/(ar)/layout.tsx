import type { Metadata, Viewport } from "next";
import { Amiri, IBM_Plex_Sans_Arabic, Inter, Jost } from "next/font/google";
import SiteShell from "@/components/SiteShell";
import "lenis/dist/lenis.css";
import "../globals.css";
import "../luxe.css";
import "../premium.css";
import "../light.css";
import "../dark-panels.css";
import "../rtl.css";

// Arabic type pairing as on almarkaz.quadrant.ae: Amiri for headings, IBM Plex Sans Arabic for body text. Inter and Jost cover the Latin letters and numbers.
const plex = IBM_Plex_Sans_Arabic({ subsets: ["arabic"], weight: ["300", "400", "500"], variable: "--font-plex-ar", display: "swap" });
const amiri = Amiri({ subsets: ["arabic"], weight: ["400", "700"], variable: "--font-amiri", display: "swap" });
const inter = Inter({ subsets: ["latin"], weight: ["300", "400", "500"], variable: "--font-inter", display: "swap" });
const jost = Jost({ subsets: ["latin"], weight: ["300", "400", "500"], variable: "--font-jost", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.theemaarhills.com"),
  alternates: { canonical: "./" },
  openGraph: { type: "website", siteName: "إعمار هيلز", locale: "ar_AE", images: [{ url: "/og-home.jpg", width: 1200, height: 630, alt: "إعمار هيلز" }] },
  title: { default: "إعمار هيلز دبي: مجتمع بقيمة 100 مليار درهم بجوار دبي هيلز إستيت", template: "%s | إعمار هيلز" },
  description: "40,000 مسكن فائق الفخامة وملعب غولف عالمي وقصور دبي من 10,000 قدم مربع. سجّل اهتمامك لتحصل على قائمة الأسعار وخطة السداد وجلسة خاصة.",
};
export const viewport: Viewport = { themeColor: "#F4EFE4", width: "device-width", initialScale: 1, viewportFit: "cover" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning className={`${plex.variable} ${amiri.variable} ${inter.variable} ${jost.variable}`}>
      <body>
        <SiteShell lang="ar">{children}</SiteShell>
      </body>
    </html>
  );
}
