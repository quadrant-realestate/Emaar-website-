import type { Metadata } from "next";
import Link from "next/link";
import Tiers from "@/components/Tiers";
import { Band, Faq, Frame, Full, PageHero } from "@/components/ui";

export const metadata: Metadata = {
  title: "Dubai Mansions at Emaar Hills: Sizes and Design",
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
            <p className="lead">Dubai Mansions is the first collection inside Emaar Hills: a limited collection of ultra-luxury mansions in 10,000, 12,000 and 15,000+ sq ft tiers.</p>
            <h3 style={{ margin: "44px 0 18px" }}>Design and lifestyle</h3>
            <p>The homes reflect “timeless architectural sophistication and world-class interior design”, with expansive plots, grand façades and immersive landscaping. Emaar calls Dubai Mansions the “crown jewel” of Emaar Hills.</p>
            <p>Residents enjoy direct access to a championship golf course, wellness and leisure facilities, premium retail and a network of landscaped parks.</p>
            <div className="acts"><Link className="btn solid" href="/contact#register">Request the price list</Link></div>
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
              sub="Dubai Mansions"
              photo={{ src: "p-villa-modern-pool", alt: "Contemporary villa with a pool, shown for the scale of a large family home" }}
              after={<p className="note" style={{ marginTop: 22 }}>Sizes are indicative. Final sizes, plot dimensions and floor plans are shared by our advisers on request.</p>}
            >
              <div className="kicker">Sizes</div>
              <h2 style={{ marginBottom: 30 }}>Three tiers</h2>
            </Tiers>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap grid2">
          <div><div className="kicker">Private briefing</div><h2>What you receive when you register</h2><Frame name="d-cranes-sky" alt="Construction cranes against a bright sky" ratio="ratio-43" par style={{ marginTop: 36 }} sizes="(max-width:1000px) 100vw, 38vw" /></div>
          <div>
            <ul className="ck">
              <li>Price list and price per sq ft</li><li>Payment plan options</li><li>Handover schedule</li>
              <li>Plot sizes, bedrooms and floor plans</li><li>Project brochure</li>
            </ul>
            <div className="acts" style={{ marginTop: 30 }}><Link className="btn solid" href="/contact#register">Register interest</Link></div>
          </div>
        </div>
      </section>

      <Full img="d-pool-gazebo" alt="Large pool with a white gazebo and gardens" title="Resort-style pools" line="Water, shade and space for the whole family." />

      <section className="sec">
        <div className="wrap grid2">
          <div><div className="kicker">Questions</div><h2>Dubai Mansions FAQ</h2><Frame name="p-pool-terrace" alt="Villa pool terrace under a blue sky" ratio="ratio-43" par style={{ marginTop: 36 }} sizes="(max-width:1000px) 100vw, 38vw" /></div>
          <Faq items={[
            ["How big are Dubai Mansions by Emaar?", "Mansions are offered in three size tiers: about 10,000 sq ft, 12,000 sq ft, and 15,000 sq ft and above."],
            ["How many Dubai Mansions are there?", "Dubai Mansions is a limited collection. Our advisers share availability when you register your interest."],
            ["How do I receive the price list?", "Register on the contact page and an adviser will send the price list, payment plan and floor plans."],
          ]} />
        </div>
      </section>
    </>
  );
}
