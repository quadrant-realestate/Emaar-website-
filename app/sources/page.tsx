import type { Metadata } from "next";
import { PageHero } from "@/components/ui";
import { SOURCES, UPDATED } from "@/lib/content";

export const metadata: Metadata = {
  title: "Sources",
  description: "Every figure on this site and where it comes from: Emaar releases, filings and Dubai Land Department data.",
};

export default function Page() {
  const ids = Object.keys(SOURCES).map(Number).sort((a, b) => a - b);
  return (
    <>
      <PageHero title="Sources" sub="Every figure on this site, and where it comes from." img="p-skyline-bridge" crumb="Sources" />

      <section className="sec">
        <div className="wrap">
          <div className="srcs">
            <ol>
              {ids.map((i) => (
                <li key={i} id={`src-${i}`}><b>[{i}]</b> {SOURCES[i]}</li>
              ))}
            </ol>
            <p style={{ marginTop: 22 }}>Figures checked on {UPDATED}. This guide is updated when Emaar or the Dubai Land Department publishes new information.</p>
          </div>
        </div>
      </section>
    </>
  );
}
