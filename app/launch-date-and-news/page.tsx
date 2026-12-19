import type { Metadata } from "next";
import { Band, C, Faq, Full, Keep, Mosaic, PageHero, Register, Sources, Split } from "@/components/ui";
import { UPDATED } from "@/lib/content";

export const metadata: Metadata = {
  title: "Emaar Hills Launch Date and Latest News",
  description: "From the AED 100bn unveiling to “Dubai Estate”: every development, dated and sourced.",
};

export default function Page() {
  return (
    <>
      <PageHero title="Emaar Hills launch date and latest news" sub="From the AED 100bn unveiling to “Dubai Estate”: every development, dated and sourced." img="p-skyline-museum" crumb="Launch Date and News" />

      <section className="sec">
        <div className="wrap grid2">
          <div><div className="kicker">Latest</div><h2>No sales launch date yet</h2></div>
          <p className="lead">Emaar unveiled Emaar Hills, its AED 100bn launch, on 23 October 2025. <C n={[1]} /> In 2026 Emaar began referring to the land as Dubai Estate (formerly Emaar Estate) <C n={[6]} />, and the press links it to Emaar’s AED 200bn masterplan announced in June 2026. <C n={[8, 7]} /> No sales launch date has been announced as of {UPDATED}.</p>
        </div>
      </section>

      <Band kicker="The promise" title="What Emaar says residents will get" cols={2} shots={[
        { name: "p-mall-lights", alt: "Retail arcade with glass roof and lights", cap: "Premium retail near the new community" },
        { name: "p-spa-sea", alt: "Swimmer in an infinity pool facing the sea", cap: "Wellness and leisure" },
      ]} />

      <section className="sec stone">
        <div className="wrap grid2">
          <div><div className="kicker">Timeline</div><h2>Every development, dated</h2></div>
          <ol className="tl">
            <li><time>23 October 2025</time><h3>Emaar Hills unveiled</h3><p>Emaar announces Dubai Mansions at Emaar Hills, an AED 100 billion community of 40,000 ultra-luxury homes. <C n={[1]} /></p></li>
            <li><time>FY2025 accounts</time><h3>Emaar Estate</h3><p>The project company is Emaar Hills L.L.C (“Emaar Estate”), 50% owned by Emaar Development. <C n={[4]} /></p></li>
            <li><time>Q1 2026</time><h3>Dubai Estate</h3><p>Emaar’s investor presentation: “Dubai Estate (formerly ‘Emaar Estate’) located adjacent to Dubai Hills Estate”. <C n={[6]} /></p></li>
            <li><time>12 May 2026</time><h3>Dubai Holding becomes largest shareholder</h3><p>Dubai Holding holds 29.73% of Emaar Properties. <C n={[11]} /></p></li>
            <li><time>11 June 2026</time><h3>AED 200bn masterplan announced</h3><p>An unnamed masterplan for around 150,000 residents in five zones, including a gated villa and mansion enclave. <C n={[7]} /></p></li>
            <li><time>July 2026</time><h3>Press links the plan to Dubai Estate</h3><p>Reports say the AED 200bn plan is Dubai Estate plus remaining land in Dubai Hills. <C n={[8]} /></p></li>
            <li className="now"><time>{UPDATED}</time><h3>Sales have not opened</h3><p>No launch date. Emaar’s H1 and 9M 2026 results did not list an Emaar Hills launch. <C n={[9, 10]} /></p></li>
          </ol>
        </div>
      </section>

      <Full img="d-cranes-dusk" alt="Cranes against a blue dusk sky" title="A city that keeps building" line="New launches shape the Dubai skyline." />

      <Split img="d-storm-skyline" alt="Dubai skyline under dramatic clouds" kicker="Follow the announcements" title="Dated and sourced" flip>
        <p className="lead" style={{ marginTop: 28 }}>Every development on this page carries its date and a source. Check the sources for the latest word from Emaar.</p>
      </Split>

      <section className="sec stone">
        <div className="wrap grid2">
          <div><div className="kicker">Questions</div><h2>Launch FAQ</h2></div>
          <Faq items={[
            ["When is the Emaar Hills launch date?", "Emaar unveiled Emaar Hills and Dubai Mansions on 23 October 2025 but has not announced a sales launch date. Its H1 and 9M 2026 results did not list an Emaar Hills launch."],
            ["Is Emaar Hills the same as Dubai Estate?", "Yes, the land is the same. Emaar’s accounts name the company Emaar Hills L.L.C (“Emaar Estate”), and its Q1 2026 investor presentation calls the land “Dubai Estate (formerly ‘Emaar Estate’)”."],
            ["Is Emaar Hills the AED 200 billion project?", "Emaar announced an AED 200bn masterplan on 11 June 2026 without naming it; press reports link it to Dubai Estate, the land behind Emaar Hills."],
          ]} />
        </div>
      </section>

      <Mosaic shots={[
        { name: "d-skyline-sunset-roads", alt: "Dubai skyline and highways at sunrise", cap: "Dubai at sunrise" },
        { name: "d-fountain-night", alt: "Fountain show lit at night", cap: "Downtown after dark" },
        { name: "d-creek-arches", alt: "White arches framing the Dubai skyline at dusk", cap: "Dubai Creek at dusk" },
      ]} />

      <Keep keys={["index", "price", "faq"]} />
      <Register />
      <Sources ids={[1, 4, 5, 6, 7, 8, 9, 10, 11]} />
    </>
  );
}
