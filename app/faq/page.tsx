import type { Metadata } from "next";
import Link from "next/link";
import { Faq, Frame, Full, Mosaic, PageHero } from "@/components/ui";
import { ALL_FAQ } from "@/lib/content";

export const metadata: Metadata = {
  title: "Emaar Hills FAQ: Questions Answered",
  description: "Everything buyers ask about Emaar’s AED 100bn launch, answered.",
};

export default function Page() {
  return (
    <>
      <PageHero title="Emaar Hills FAQ: your questions answered" sub="Everything buyers ask about Emaar’s AED 100bn launch, answered." img="p-golf-aerial" crumb="FAQ" />

      <section className="sec">
        <div className="wrap grid2">
          <div>
            <div className="kicker">Straight answers</div>
            <h2>Most-searched questions</h2>
            <p className="lead" style={{ marginTop: 26 }}>Clear answers on the project, pricing, buying and ownership. For anything else, an adviser is one message away.</p>
            <div className="acts" style={{ marginTop: 30 }}><Link className="btn solid" href="/contact#register">Ask an adviser</Link></div>
            <Frame name="p-golf-bunker" alt="Golf bunker and fairway at sunrise" ratio="ratio-43" par style={{ marginTop: 36 }} sizes="(max-width:1000px) 100vw, 38vw" />
          </div>
          <Faq items={ALL_FAQ} />
        </div>
      </section>

      <Full img="d-dunes-glow" alt="Desert dunes glowing at sunset" title="Questions answered" line="Still curious? An adviser is one message away." />

      <Mosaic shots={[
        { name: "d-bath-1", alt: "Spa-style bathroom with a freestanding bath", cap: "Spa-style bathrooms" },
        { name: "d-bed-2", alt: "Master bedroom with an upholstered bed", cap: "Generous bedrooms" },
        { name: "d-pool-blue", alt: "Resort-style swimming pool with sun loungers", cap: "Pools and terraces" },
      ]} />
    </>
  );
}
