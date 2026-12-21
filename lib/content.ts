export type PageKey = "index" | "about" | "mansions" | "price" | "location" | "news" | "vs" | "market" | "buy" | "faq" | "contact";

export const PAGES: { key: PageKey; name: string; short: string; href: string; desc: string }[] = [
  { key: "index", short: "Home", name: "Home", href: "/", desc: "The AED 100 billion community: Dubai Mansions, golf, parks and leisure." },
  { key: "about", short: "About", name: "About", href: "/about", desc: "The vision behind Emaar Hills and what it brings to Dubai." },
  { key: "mansions", short: "Mansions", name: "Dubai Mansions", href: "/dubai-mansions", desc: "The first collection: 10,000, 12,000 and 15,000+ sq ft mansions." },
  { key: "price", short: "Price & Plan", name: "Price and Payment Plan", href: "/price-and-payment-plan", desc: "Request the private price list and payment plan, with market context." },
  { key: "location", short: "Location", name: "Location and Masterplan", href: "/location-and-masterplan", desc: "Beside Dubai Hills Estate, on 33.4M sq ft of land." },
  { key: "news", short: "Launch", name: "Launch and Updates", href: "/launch-date-and-news", desc: "The journey so far, and how to be first in line." },
  { key: "vs", short: "Compare", name: "Emaar Hills vs Dubai Hills Estate", href: "/emaar-hills-vs-dubai-hills-estate", desc: "Two communities side by side." },
  { key: "market", short: "Market", name: "Dubai Mansion Prices 2026", href: "/dubai-mansion-prices", desc: "What mansions in neighbouring communities sold for in 2026." },
  { key: "buy", short: "How to Buy", name: "How to Buy", href: "/how-to-buy", desc: "Reservation, escrow, registration and Golden Visa, step by step." },
  { key: "faq", short: "FAQ", name: "FAQ", href: "/faq", desc: "Answers to the questions buyers ask most." },
  { key: "contact", short: "Contact", name: "Contact", href: "/contact", desc: "Register your interest and speak to an adviser." },
];
export const PAGE = Object.fromEntries(PAGES.map((p) => [p.key, p])) as Record<PageKey, (typeof PAGES)[number]>;

export type BarRow = { name: string; sub: string; med: number; lo: number; hi: number };
export const BENCH: BarRow[] = [
  { name: "Fairway Vistas", sub: "7 sales", med: 46.5, lo: 26.0, hi: 73.0 },
  { name: "Majestic Vistas", sub: "6 sales", med: 44.35, lo: 43.5, hi: 49.0 },
  { name: "Parkway Vistas", sub: "3 sales", med: 31.0, lo: 24.2, hi: 31.1 },
  { name: "Golf Place II", sub: "10 sales", med: 25.75, lo: 4.66, hi: 40.2 },
  { name: "Golf Place I", sub: "10 sales", med: 20.5, lo: 15.0, hi: 36.5 },
];

// Registered 2026 sales published in the guide: [date, community, price AED M, plot sq ft]
export const SALES: [string, string, number, number][] = [
  ["2026-10-12", "Golf Place II", 35, 13145], ["2026-03-25", "Golf Place I", 36.5, 9176],
  ["2026-06-23", "Golf Place II", 36.5, 13298], ["2026-02-25", "Fairway Vistas", 37, 13144],
  ["2026-01-22", "Golf Place II", 40.2, 14336], ["2026-10-08", "Majestic Vistas", 43.5, 13847],
  ["2026-02-23", "Fairway Vistas", 44, 15550], ["2026-06-23", "Majestic Vistas", 44, 14698],
  ["2026-01-09", "Majestic Vistas", 44.2, 14082], ["2026-04-10", "Majestic Vistas", 44.5, 14165],
  ["2026-03-12", "Fairway Vistas", 46.5, 13236], ["2026-11-16", "Majestic Vistas", 47, 13891],
];

export const MARKET: [string, string, number, string, string, string][] = [
  ["Fairway Vistas, Dubai Hills Estate", "Emaar · Villa/mansion", 7, "AED 46.50M", "AED 26.0M to 73.0M", "13,241 sq ft"],
  ["Majestic Vistas, Dubai Hills Estate", "Emaar · Villa/mansion", 6, "AED 44.35M", "AED 43.5M to 49.0M", "14,124 sq ft"],
  ["Parkway Vistas, Dubai Hills Estate", "Emaar · Villa/mansion", 3, "AED 31.00M", "AED 24.2M to 31.1M", "12,357 sq ft"],
  ["Golf Place II, Dubai Hills Estate", "Emaar · Villa", 10, "AED 25.75M", "AED 4.7M to 40.2M", "9,406 sq ft"],
  ["Golf Place I, Dubai Hills Estate", "Emaar · Villa", 10, "AED 20.50M", "AED 15.0M to 36.5M", "7,532 sq ft"],
  ["District One Phase 2, MBR City", "Meydan Sobha · Villa/mansion", 8, "AED 21.35M", "AED 11.0M to 38.0M", "9,340 sq ft"],
  ["District One Phase 1, MBR City", "Meydan Sobha · Villa/mansion", 15, "AED 21.00M", "AED 14.0M to 60.0M", "8,353 sq ft"],
  ["Eden Hills, MBR City (plots)", "H&H Development · Plot", 130, "AED 21.10M", "AED 17.5M to 97.0M", "8,073 sq ft"],
];

export type QA = [string, string];
export const ALL_FAQ: QA[] = [
  ["What is Emaar Hills?", "Emaar Hills is Emaar’s new master-planned community beside Dubai Hills Estate: an AED 100 billion development of 40,000 ultra-luxury homes, unveiled in October 2025."],
  ["Where is Emaar Hills?", "Adjacent to Dubai Hills Estate and a short stroll from Dubai Hills Mall, in the heart of new Dubai."],
  ["How much is Emaar Hills worth?", "The development has a total value of AED 100 billion (about USD 27 billion)."],
  ["What is Dubai Mansions?", "The first collection in Emaar Hills: a limited collection of ultra-luxury mansions that Emaar calls the community’s “crown jewel”."],
  ["How big are the Dubai Mansions homes?", "Mansions are offered in 10,000, 12,000 and 15,000+ sq ft tiers, on expansive plots with grand façades and immersive landscaping."],
  ["What is the price of Emaar Hills / Dubai Mansions?", "Pricing is shared privately by our advisers. Register your interest and you will receive the price list and price per sq ft directly."],
  ["What is the Emaar Hills payment plan?", "The payment plan is sent with the price list. Register your interest and an adviser will walk you through the options."],
  ["When is the handover?", "Our advisers will confirm the handover schedule for each mansion tier when you register."],
  ["When can I reserve a mansion?", "Registered buyers are contacted first with launch and reservation details, before they reach the wider market."],
  ["Is my purchase protected?", "Off-plan purchases in Dubai are regulated: buyer payments go into a project escrow account and the sale is registered with the Dubai Land Department (Oqood)."],
  ["Can overseas buyers purchase?", "Yes. Foreign nationals can buy at Emaar Hills, a freehold community open to all nationalities. Our advisers support overseas clients through every step, including remote reservation."],
  ["Is there a golf course?", "Residents will have direct access to a championship golf course, alongside wellness and leisure facilities, premium retail and landscaped parks."],
  ["Is Emaar Hills part of Dubai Hills Estate?", "No. It is a separate new community next door, with its own masterplan and amenities."],
  ["Is Emaar Hills the same as Emirates Hills?", "No. Emirates Hills is Emaar’s older villa community near the Emirates Golf Club."],
  ["Does a mansion qualify for a Golden Visa?", "Property owners investing AED 2 million or more can apply for the 10-year UAE Golden Visa, subject to ICP conditions. Our advisers can guide you."],
  ["How can I get the price list?", "Register on the contact page. An adviser will send the price list, floor plans and payment plan and arrange a private briefing."],
];
