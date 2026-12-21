import type { Metadata } from "next";
import Link from "next/link";
import { Frame, Band, Faq, Mosaic, PageHero } from "@/components/ui";

export const metadata: Metadata = {
  title: "Emaar Hills Launch and Latest Updates",
  description: "From the AED 100bn unveiling to Dubai Mansions: the journey so far, and how to be first in line.",
};

export default function Page() {
  return (
    <>
      <PageHero title="Emaar Hills launch and latest updates" sub="From the AED 100bn unveiling to Dubai Mansions: the journey so far, and how to be first in line." img="p-skyline-museum" crumb="Launch and Updates" />

      <section className="sec">
        <div className="wrap grid2">
          <div><div className="kicker">Latest</div><h2>Be first in line</h2><Frame name="d-plane-emirates" alt="Aircraft on the apron at Dubai airport" ratio="ratio-43" par style={{ marginTop: 36 }} sizes="(max-width:1000px) 100vw, 38vw" /></div>
          <div className="prose">
            <p className="lead">Emaar unveiled Emaar Hills, its AED 100bn community of 40,000 ultra-luxury homes, in October 2025, with Dubai Mansions as the first collection.</p>
            <p>Registered buyers receive launch and reservation details first, before they reach the wider market. Register now to secure your place.</p>
            <div className="acts"><Link className="btn solid" href="/contact#register">Register interest</Link></div>
          </div>
        </div>
      </section>

      <Band kicker="The promise" title="What residents will enjoy" cols={2} shots={[
        { name: "p-mall-lights", alt: "Retail arcade with glass roof and lights", cap: "Premium retail near the new community" },
        { name: "p-spa-sea", alt: "Swimmer in an infinity pool facing the sea", cap: "Wellness and leisure" },
      ]} />

      <section className="sec stone">
        <div className="wrap grid2">
          <div><div className="kicker">Timeline</div><h2>The journey so far</h2><Frame name="d-sunset-2" alt="Dubai skyline reflected at sunset" ratio="ratio-43" par style={{ marginTop: 36 }} sizes="(max-width:1000px) 100vw, 38vw" /></div>
          <ol className="tl">
            <li><time>23 October 2025</time><h3>Emaar Hills unveiled</h3><p>Emaar announces Dubai Mansions at Emaar Hills, an AED 100 billion community of 40,000 ultra-luxury homes.</p></li>
            <li><time>2026</time><h3>Masterplan takes shape</h3><p>The 33.4 million sq ft site beside Dubai Hills Estate is planned around golf, parks, premium retail and leisure.</p></li>
            <li><time>2026</time><h3>Dubai Metro Gold Line approved</h3><p>A new 42 km metro line will serve neighbouring areas, strengthening connectivity across the city.</p></li>
            <li className="now"><time>Now</time><h3>Priority registration open</h3><p>Register your interest to receive launch details, the price list and the payment plan before the wider market.</p></li>
          </ol>
        </div>
      </section>

      <section className="sec stone">
        <div className="wrap grid2">
          <div><div className="kicker">Questions</div><h2>Launch FAQ</h2><Frame name="d-dunes-2" alt="Rippled desert dunes in warm light" ratio="ratio-43" par style={{ marginTop: 36 }} sizes="(max-width:1000px) 100vw, 38vw" /></div>
          <Faq items={[
            ["When can I reserve a mansion?", "Registered buyers are contacted first with launch and reservation details. Register your interest and an adviser will be in touch."],
            ["What was announced in October 2025?", "Emaar unveiled Emaar Hills as an AED 100bn community of 40,000 ultra-luxury homes, with Dubai Mansions as its crown jewel."],
            ["Is Emaar Hills the same as Dubai Estate?", "Dubai Estate is the name Emaar uses for the land beside Dubai Hills Estate, the site of Emaar Hills."],
          ]} />
        </div>
      </section>

      <Mosaic shots={[
        { name: "d-skyline-sunset-roads", alt: "Dubai skyline and highways at sunrise", cap: "Dubai at sunrise" },
        { name: "d-fountain-night", alt: "Fountain show lit at night", cap: "Downtown after dark" },
        { name: "d-creek-arches", alt: "White arches framing the Dubai skyline at dusk", cap: "Dubai Creek at dusk" },
      ]} />
    </>
  );
}
