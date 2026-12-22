import type { Metadata } from "next";
import Link from "next/link";
import Tiers from "@/components/Tiers";
import { Band, Brochure, Faq, Frame, Full, PageHero } from "@/components/ui";

export const metadata: Metadata = {
  title: "Dubai Mansions at Emaar Hills: Sizes and Design",
  description: "A limited collection of 10,000 sq ft+ mansions in an AED 100bn community beside Dubai Hills Estate.",
};

export default function Page() {
  return (
    <>
      <PageHero title="Dubai Mansions at Emaar Hills" sub="A limited collection of 10,000 sq ft+ mansions, beside Dubai Hills Estate." img="p-villa-glass-dusk" crumb="Dubai Mansions" />

      <section className="sec">
        <div className="wrap grid2">
          <Frame name="p-villa-sunlit" alt="Sunlit contemporary villa with a timber-lined terrace and infinity pool" par />
          <div className="prose">
            <div className="kicker">The first collection</div>
            <p className="lead">Dubai Mansions is the first collection inside Emaar Hills: a limited collection of ultra-luxury mansions in 10,000, 12,000 and 15,000+ sq ft tiers.</p>
            <h3 style={{ margin: "44px 0 18px" }}>Design and lifestyle</h3>
            <p>Timeless architecture, expansive plots, grand façades and immersive landscaping, with world-class interior design in every home.</p>
            <p>Residents enjoy direct access to a championship golf course, wellness and leisure facilities, premium retail and a network of landscaped parks.</p>
            <div className="acts"><Link className="btn solid" href="/contact#register">Request the price list</Link></div>
          </div>
        </div>
      </section>

      <Band kicker="Inside" title="Interiors at this scale" cols={2} shots={[
        { name: "p-mansion-hall", alt: "Double-height living hall with a fireplace and gallery", cap: "Double-height living halls" },
        { name: "p-mansion-lounge", alt: "Mansion lounge with a chandelier and floor-to-ceiling glass", cap: "Lounges under floor-to-ceiling glass" },
      ]} />

      <Band kicker="Outside" title="Pools, terraces and wellness" cols={2} tone="stone" shots={[
        { name: "p-mansion-pool", alt: "Contemporary villa terrace with a pool", cap: "Terraces and pools" },
        { name: "p-spa-hammam", alt: "Private hammam with warm lighting", cap: "Private wellness spaces" },
      ]} />

      <section className="sec green">
        <div className="wrap">
          <div className="plan">
            <Tiers
              sub="Dubai Mansions"
              photo={{ src: "p-villa-modern-pool", alt: "Contemporary villa with a pool, shown for the scale of a large family home" }}
              after={<p className="note" style={{ marginTop: 22 }}>Sizes are indicative. Plot dimensions and floor plans are shared by your adviser on request.</p>}
            >
              <div className="kicker">Sizes</div>
              <h2 style={{ marginBottom: 30 }}>Three tiers</h2>
            </Tiers>
          </div>
        </div>
      </section>

      <Full img="d-clubhouse" alt="Golf clubhouse beside a lake with manicured fairways" title="Golf on your doorstep" line="A championship course beside your home." />

      <section className="sec">
        <div className="wrap grid2">
          <div><div className="kicker">Private briefing</div><h2>What you receive when you register</h2></div>
          <div>
            <ul className="ck">
              <li>Price list and price per sq ft</li><li>Payment plan options</li><li>Handover schedule</li>
              <li>Plot sizes, bedrooms and floor plans</li><li>Project brochure</li>
            </ul>
            <div className="acts" style={{ marginTop: 30 }}><Link className="btn solid" href="/contact#register">Register interest</Link></div>
          </div>
        </div>
      </section>

      <section className="sec stone">
        <div className="wrap grid2">
          <div><div className="kicker">Questions</div><h2>Dubai Mansions FAQ</h2></div>
          <Faq items={[
            ["How big are Dubai Mansions?", "Mansions are offered in three size tiers: about 10,000 sq ft, 12,000 sq ft, and 15,000 sq ft and above."],
            ["How many Dubai Mansions are there?", "Dubai Mansions is a limited collection. Your adviser shares current availability when you register."],
            ["How do I receive the price list?", "Register on the contact page and an adviser will send the price list, payment plan and floor plans."],
          ]} />
        </div>
      </section>
      <Brochure />
    </>
  );
}
