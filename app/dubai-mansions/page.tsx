import type { Metadata } from "next";
import Tiers from "@/components/Tiers";
import { Band, C, Faq, Frame, Full, PageHero, Sources } from "@/components/ui";

export const metadata: Metadata = {
  title: "Dubai Mansions at Emaar Hills: Sizes, Design and Status",
  description: "A limited collection of 10,000 sq ft+ mansions in Emaar’s AED 100bn community beside Dubai Hills Estate.",
};

export default function Page() {
  return (
    <>
      <PageHero title="Dubai Mansions at Emaar Hills" sub="A limited collection of 10,000 sq ft+ mansions in Emaar’s AED 100bn community beside Dubai Hills Estate." img="p-mansion-night" crumb="Dubai Mansions" />

      <section className="sec">
        <div className="wrap grid2">
          <Frame name="p-mansion-entrance" alt="Grand villa entrance with a reflecting water feature and landscaped lawn" par />
          <div className="prose">
            <div className="kicker">The first collection</div>
            <p className="lead">Dubai Mansions is the first collection Emaar unveiled inside Emaar Hills. It is a limited collection of ultra-luxury mansions in 10,000, 12,000 and 15,000+ sq ft tiers. <C n={[1, 3]} /></p>
            <p>Prices, plot sizes and the number of homes have not been released yet.</p>
            <h3 style={{ margin: "44px 0 18px" }}>Design and lifestyle</h3>
            <p>Emaar describes the homes as reflecting “timeless architectural sophistication and world-class interior design”, with expansive plots, grand façades and immersive landscaping, and calls Dubai Mansions the “crown jewel” of Emaar Hills. <C n={[1]} /></p>
            <p>Residents of Emaar Hills are promised direct access to a championship golf course, wellness and leisure facilities, premium retail and a network of landscaped parks. <C n={[1]} /></p>
          </div>
        </div>
      </section>

      <Band kicker="Inside" title="Interiors at this scale" cols={2} shots={[
        { name: "p-mansion-hall", alt: "Double-height living hall with a fireplace and gallery", cap: "Double-height living halls" },
        { name: "p-mansion-lounge", alt: "Mansion lounge with a chandelier and floor-to-ceiling glass", cap: "Lounges under floor-to-ceiling glass" },
      ]} />

      <Band kicker="Outside" title="Plots, pools and gardens" cols={3} tone="stone" shots={[
        { name: "p-mansion-pool", alt: "Contemporary villa terrace with a pool", cap: "Terraces and pools" },
        { name: "p-estate-aerial", alt: "Aerial view of a mansion estate with lawns and a drive", cap: "Expansive plots" },
        { name: "p-spa-hammam", alt: "Private hammam with warm lighting", cap: "Private wellness spaces" },
      ]} />

      <section className="sec green">
        <div className="wrap">
          <div className="plan">
            <Tiers
              sub={<>Developer sales page <C n={[3]} /></>}
              photo={{ src: "p-villa-modern-pool", alt: "Contemporary villa with a pool, shown for scale of a large family home" }}
              after={<p className="note" style={{ marginTop: 22 }}>Emaar’s teaser (Sep 2025) mentioned 10,000, 15,000 or 20,000 sq ft, and the launch release (Oct 2025) said 10,000 to 20,000 sq ft. <C n={[2, 1]} /> The current sales page shows 10K/12K/15K+. Final sizes will be confirmed in Emaar’s floor plans.</p>}
            >
              <div className="kicker">Sizes</div>
              <h2 style={{ marginBottom: 30 }}>Three tiers</h2>
            </Tiers>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap grid2">
          <div><div className="kicker">Status</div><h2>What has not been released</h2><Frame name="d-cranes-sky" alt="Construction cranes against a bright sky" ratio="ratio-43" par style={{ marginTop: 36 }} sizes="(max-width:1000px) 100vw, 38vw" /></div>
          <div>
            <ul className="ck no">
              <li>Price list and price per sq ft</li><li>Payment plan</li><li>Handover date</li>
              <li>Number of mansions, bedrooms and plot sizes</li><li>Floor plans and brochure</li>
            </ul>
            <p className="note" style={{ marginTop: 22 }}>Press reports say a five-bedroom home was the smallest unit discussed <C n={[8]} />; Emaar has not confirmed bedroom counts. Register to receive the brochure and floor plans when Emaar releases them.</p>
          </div>
        </div>
      </section>

      <Full img="d-pool-gazebo" alt="Large pool with a white gazebo and gardens" title="Resort-style pools" line="Water, shade and space for the whole family." />

      <section className="sec">
        <div className="wrap grid2">
          <div><div className="kicker">Questions</div><h2>Dubai Mansions FAQ</h2><Frame name="p-pool-terrace" alt="Villa pool terrace under a blue sky" ratio="ratio-43" par style={{ marginTop: 36 }} sizes="(max-width:1000px) 100vw, 38vw" /></div>
          <Faq items={[
            ["How big are Dubai Mansions by Emaar?", "The developer’s sales page shows three size tiers: about 10,000 sq ft, 12,000 sq ft, and 15,000 sq ft and above. Emaar’s 23 October 2025 press release described the range as 10,000 to 20,000 sq ft."],
            ["How many Dubai Mansions are there?", "Emaar describes Dubai Mansions as a “limited collection” but has not published the number of homes."],
          ]} />
        </div>
      </section>

      <Sources ids={[1, 2, 3, 6, 8, 13]} />
    </>
  );
}
