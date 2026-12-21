import type { Metadata } from "next";
import Link from "next/link";
import { Frame, Band, Faq, Full, PageHero } from "@/components/ui";

export const metadata: Metadata = {
  title: "Emaar Hills vs Dubai Hills Estate",
  description: "Next door, but not the same. How the new AED 100bn community compares with Dubai Hills Estate.",
};

export default function Page() {
  return (
    <>
      <PageHero title="Emaar Hills vs Dubai Hills Estate" sub="Next door, but not the same. How the new AED 100bn community compares with Dubai Hills Estate." img="p-lagoon-homes" crumb="Emaar Hills vs Dubai Hills Estate" />

      <section className="sec">
        <div className="wrap grid2">
          <div><div className="kicker">The short answer</div><h2>Two communities, side by side</h2><Frame name="d-creek-dhows" alt="Traditional boats moored on Dubai Creek" ratio="ratio-43" par style={{ marginTop: 36 }} sizes="(max-width:1000px) 100vw, 38vw" /></div>
          <div className="prose">
            <p className="lead">Emaar Hills is a new community next to Dubai Hills Estate, not part of it. It is also not Emirates Hills, the older villa community near the Emirates Golf Club.</p>
            <p>Buyers who admire the established lifestyle of Dubai Hills Estate can choose to buy at the start of a new, larger masterplan next door.</p>
            <div className="acts"><Link className="btn solid" href="/contact#register">Register interest</Link></div>
          </div>
        </div>
      </section>

      <Full img="d-fountain-wide" alt="Dubai fountain show with towers behind" title="Next door, but not the same" line="How the new community compares with Dubai Hills Estate." />

      <Band kicker="The neighbourhood" title="What sits around both" cols={2} shots={[
        { name: "p-golf-lake", alt: "Golf course with lake and bunkers", cap: "Golf course landscape" },
        { name: "p-mall-curve", alt: "Curved mall atrium with shops", cap: "Retail and leisure" },
      ]} />

      <section className="sec stone">
        <div className="wrap">
          <div className="tbl-w">
            <table className="cmp">
              <thead><tr><th></th><th>Emaar Hills</th><th>Dubai Hills Estate</th></tr></thead>
              <tbody>
                <tr><td>Stage</td><td>New launch, priority registration open</td><td>Established, largely delivered</td></tr>
                <tr><td>Size</td><td>33.4M sq ft of land; 40,000 homes</td><td>Existing master community</td></tr>
                <tr><td>Mansions</td><td>Dubai Mansions, 10K to 15K+ sq ft</td><td>Fairway Vistas, Majestic Vistas, Parkway Vistas</td></tr>
                <tr><td>Mansion prices</td><td>Price list on request</td><td>2026 medians AED 31M to 46.5M per home</td></tr>
                <tr><td>Golf</td><td>Direct access to a championship course</td><td>Dubai Hills golf course</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <Band kicker="Golf" title="Fairways and clubhouses" cols={2} shots={[
        { name: "d-golfer", alt: "Golfer driving off the tee", cap: "A round before breakfast" },
        { name: "d-clubhouse", alt: "Golf clubhouse beside a lake", cap: "Clubhouse and lake" },
      ]} />

      <section className="sec">
        <div className="wrap grid2">
          <div><div className="kicker">Questions</div><h2>Comparison FAQ</h2><Frame name="p-spa-pool" alt="Indoor spa pool with timber screens" ratio="ratio-43" par style={{ marginTop: 36 }} sizes="(max-width:1000px) 100vw, 38vw" /></div>
          <Faq items={[
            ["Is Emaar Hills part of Dubai Hills Estate?", "No. Emaar Hills is a separate community adjacent to Dubai Hills Estate, with its own masterplan and amenities."],
            ["Is Emaar Hills the same as Emirates Hills?", "No. Emirates Hills is Emaar’s established villa community near the Emirates Golf Club. Emaar Hills is the new AED 100bn community next to Dubai Hills Estate."],
            ["Which is better, Emaar Hills or Dubai Hills Estate?", "Dubai Hills Estate is established and ready to move into. Emaar Hills offers the chance to buy at launch in a new, larger masterplan. An adviser can help you weigh the two."],
          ]} />
        </div>
      </section>
    </>
  );
}
