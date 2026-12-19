import type { Metadata } from "next";
import { Frame, Band, C, Faq, Full, PageHero, Sources } from "@/components/ui";
import { MARKET } from "@/lib/content";

export const metadata: Metadata = {
  title: "Dubai Mansion Prices 2026: The Benchmark for Emaar Hills",
  description: "Registered sales, not asking prices: Dubai Hills Estate, District One and MBR City.",
};

export default function Page() {
  return (
    <>
      <PageHero title="Dubai mansion prices 2026" sub="Registered sales, not asking prices: Dubai Hills Estate, District One and MBR City." img="p-skyline-burj" crumb="Dubai Mansion Market" />

      <section className="sec">
        <div className="wrap grid2">
          <div><div className="kicker">The benchmark</div><h2>Registered prices, 2026</h2><Frame name="d-home-drive" alt="Contemporary villa with a paved driveway" ratio="ratio-43" par style={{ marginTop: 36 }} sizes="(max-width:1000px) 100vw, 38vw" /></div>
          <p className="lead">Before Emaar prices Dubai Mansions, here is what Dubai’s large villas and mansions near Emaar Hills actually registered at in 2026, from Dubai Land Department transactions. <C n={[13]} /> Use it to judge the Emaar Hills launch price the day it is released.</p>
        </div>
      </section>

      <Band kicker="The market" title="Mansions across Dubai" cols={3} shots={[
        { name: "p-villa-lawn", alt: "Modern villa with a pool and lawn", cap: "Villa with pool and garden" },
        { name: "p-villa-sunlit", alt: "Sunlit contemporary villa with a pool", cap: "Contemporary villa" },
        { name: "p-skyline-roads", alt: "Dubai skyline and highways at night", cap: "Dubai at night" },
      ]} />

      <section className="sec stone" style={{ paddingTop: 60 }}>
        <div className="wrap">
          <div className="tbl-w">
            <table>
              <thead><tr><th>Community</th><th className="num">Sales 2026</th><th className="num">Median price</th><th className="num">Range</th><th className="num">Median registered area (plot)</th></tr></thead>
              <tbody>
                {MARKET.map(([name, sub, n, med, range, area]) => (
                  <tr key={name}>
                    <td>{name}<br /><span style={{ fontFamily: "var(--sans)", fontSize: 14, color: "var(--muted)" }}>{sub}</span></td>
                    <td className="num">{n}</td><td className="num">{med}</td><td className="num">{range}</td><td className="num">{area}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="note" style={{ marginTop: 22 }}>Dubai Land Department open data, sales 1 Jan to 16 Dec 2026, retrieved 17 Dec 2026 <C n={[13]} />. DLD records these homes on a plot basis; areas are plot areas, not built-up areas. Small samples in some communities. Market context only; past prices do not guarantee future values.</p>
          <p className="note" style={{ marginTop: 14 }}>Closest Emaar product in size: Lavita at The Oasis averages 16,315 sq ft and AED 48.1M per home (AED 2,948 per sq ft), 86% sold by 31 March 2026 <C n={[6]} />.</p>
        </div>
      </section>

      <Full img="d-night-reflect" alt="Dubai towers reflected in the water at night" title="Dubai’s high-end market" line="Registered sales, not asking prices." />

      <section className="sec stone">
        <div className="wrap grid2">
          <div><div className="kicker">Questions</div><h2>Market FAQ</h2><Frame name="d-sunset-4" alt="Dubai skyline silhouetted at sunset" ratio="ratio-43" par style={{ marginTop: 36 }} sizes="(max-width:1000px) 100vw, 38vw" /></div>
          <Faq items={[
            ["What do mansions sell for in Dubai Hills Estate?", "In 2026, registered sales in Emaar’s Dubai Hills Estate mansion communities had medians of AED 46.5M (Fairway Vistas, 7 sales) and AED 44.35M (Majestic Vistas, 6 sales), per Dubai Land Department data."],
            ["What do District One villas sell for?", "District One Phase 1 villas had a 2026 registered median of AED 21.0M (15 sales) and Phase 2 AED 21.35M (8 sales), per Dubai Land Department data."],
          ]} />
        </div>
      </section>

      <Sources ids={[3, 6, 13]} />
    </>
  );
}
