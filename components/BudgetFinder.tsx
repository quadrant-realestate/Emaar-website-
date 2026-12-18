"use client";
import { useEffect, useState } from "react";
import { SALES } from "@/lib/content";

const fmt = (n: number) => `AED ${n.toLocaleString("en-US", { maximumFractionDigits: 2 })}M`;

export default function BudgetFinder() {
  const [b, setB] = useState(40);
  useEffect(() => {
    const on = (e: Event) => setB(Math.min(60, Math.max(20, Number((e as CustomEvent).detail) || 40)));
    window.addEventListener("set-budget", on);
    return () => window.removeEventListener("set-budget", on);
  }, []);
  const lo = b * 0.8, hi = b * 1.2;
  const rows = SALES.filter((s) => s[2] >= lo && s[2] <= hi);
  return (
    <div className="finder" id="budget-finder">
      <div className="finder-top">
        <div><label htmlFor="budget">Your budget</label><div className="budget-out">{fmt(b)}</div></div>
        <div>
          <input type="range" id="budget" min={20} max={60} step={0.5} value={b} onChange={(e) => setB(+e.target.value)} aria-label="Budget in millions of AED" />
          <div className="legend" style={{ margin: 0, justifyContent: "space-between" }}><span>AED 20M</span><span>AED 60M</span></div>
        </div>
      </div>
      <p className="res" aria-live="polite">
        {rows.length
          ? `${rows.length} of the 12 sales shown here fall within 20% of your budget (${fmt(+lo.toFixed(1))} to ${fmt(+hi.toFixed(1))}).`
          : "None of the 12 sales shown here fall within 20% of this budget. Try a figure between AED 35M and AED 47M."}
      </p>
      <div className="tbl-w">
        <table>
          <thead><tr><th>Community (Emaar, Dubai Hills Estate)</th><th>Date</th><th className="num">Registered price</th><th className="num">Registered area (plot)</th></tr></thead>
          <tbody>
            {rows.map((s) => (
              <tr key={s[0] + s[1] + s[2]}><td>{s[1]}</td><td>{s[0]}</td><td className="num">{fmt(s[2])}</td><td className="num">{s[3].toLocaleString("en-US")} sq ft</td></tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="note" style={{ marginTop: 24 }}>
        Source: Dubai Land Department open data, sales registered 1 Jan to 16 Dec 2026, retrieved 17 Dec 2026 (37 sales in total; 12 shown). DLD records these homes on a plot-area basis. Shown as market context; these are not Dubai Mansions prices, and past prices do not guarantee future values.
      </p>
    </div>
  );
}
