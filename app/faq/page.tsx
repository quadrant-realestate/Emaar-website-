import type { Metadata } from "next";
import { Band, Faq, Full, Keep, Mosaic, PageHero, Register, Sources } from "@/components/ui";
import { ALL_FAQ, UPDATED } from "@/lib/content";

export const metadata: Metadata = {
  title: "Emaar Hills FAQ: Questions Answered",
  description: "Everything buyers ask about Emaar’s AED 100bn launch, answered from the sources.",
};

export default function Page() {
  return (
    <>
      <PageHero title="Emaar Hills FAQ: 18 questions answered" sub="Everything buyers ask about Emaar’s AED 100bn launch, answered from the sources." img="p-golf-aerial" crumb="FAQ" />

      <Band kicker="Life in a master community" title="What buyers are picturing" cols={3} shots={[
        { name: "d-home-white", alt: "Bright open-plan living room", cap: "Light-filled living spaces" },
        { name: "d-cafe-2", alt: "Cafe with shaded terrace seating", cap: "Cafes on the doorstep" },
        { name: "d-park-path", alt: "Tree-lined park path with walkers", cap: "Parks and walking paths" },
      ]} />
      <section className="sec">
        <div className="wrap grid2">
          <div>
            <div className="kicker">Straight answers</div>
            <h2>Most-searched questions</h2>
            <p className="lead" style={{ marginTop: 26 }}>Each answer is based on Emaar’s filings and releases or Dubai Land Department data (checked {UPDATED}). Details and sources are on the linked pages.</p>
          </div>
          <Faq items={ALL_FAQ} />
        </div>
      </section>

      <Full img="d-dunes-glow" alt="Desert dunes glowing at sunset" title="Questions answered" line="Every answer is drawn from the cited sources." />

      <Mosaic shots={[
        { name: "d-bath-1", alt: "Spa-style bathroom with a freestanding bath", cap: "Spa-style bathrooms" },
        { name: "d-bed-2", alt: "Master bedroom with an upholstered bed", cap: "Generous bedrooms" },
        { name: "d-pool-blue", alt: "Resort-style swimming pool with sun loungers", cap: "Pools and terraces" },
      ]} />
      <Keep keys={["index", "price", "news"]} />
      <Register />
      <Sources ids={[1, 3, 4, 6, 7, 8, 11, 13]} />
    </>
  );
}
