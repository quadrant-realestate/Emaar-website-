export const UPDATED = "17 December 2026";
// Placeholder number from the brief: replace before launch.

export type PageKey = "index" | "about" | "mansions" | "price" | "location" | "news" | "vs" | "market" | "buy" | "faq" | "contact" | "sources";

export const PAGES: { key: PageKey; name: string; short: string; href: string; desc: string }[] = [
  { key: "index", short: "Home", name: "Home", href: "/", desc: "The AED 100bn community: Dubai Mansions, the joint venture and what is next." },
  { key: "about", short: "About", name: "About", href: "/about", desc: "What Emaar Hills is, and what this guide covers." },
  { key: "mansions", short: "Mansions", name: "Dubai Mansions", href: "/dubai-mansions", desc: "The first release: 10K, 12K and 15K+ sq ft mansions." },
  { key: "price", short: "Price & Plan", name: "Price and Payment Plan", href: "/price-and-payment-plan", desc: "What Emaar has and has not published, and what nearby mansions register at." },
  { key: "location", short: "Location", name: "Location and Masterplan", href: "/location-and-masterplan", desc: "Where Emaar Hills is, its 33.4M sq ft of land, golf and metro." },
  { key: "news", short: "News", name: "Launch Date and News", href: "/launch-date-and-news", desc: "Emaar Hills, Emaar Estate, Dubai Estate, and the AED 200bn plan." },
  { key: "vs", short: "Compare", name: "Emaar Hills vs Dubai Hills Estate", href: "/emaar-hills-vs-dubai-hills-estate", desc: "Two communities, two joint ventures, and not Emirates Hills." },
  { key: "market", short: "Market", name: "Dubai Mansion Prices 2026", href: "/dubai-mansion-prices", desc: "Registered 2026 sales across Dubai Hills Estate, District One and MBR City." },
  { key: "buy", short: "How to Buy", name: "How to Buy", href: "/how-to-buy", desc: "EOI, escrow, Oqood, DLD fee and Golden Visa." },
  { key: "faq", short: "FAQ", name: "FAQ", href: "/faq", desc: "18 questions answered with sources." },
  { key: "contact", short: "Contact", name: "Contact", href: "/contact", desc: "Register your interest in Emaar Hills." },
  { key: "sources", short: "Sources", name: "Sources", href: "/sources", desc: "Every figure on this site and where it comes from." },
];
export const PAGE = Object.fromEntries(PAGES.map((p) => [p.key, p])) as Record<PageKey, (typeof PAGES)[number]>;

export const SOURCES: Record<number, string> = {
  1: "Emaar Properties, “Emaar unveils Dubai Mansions at Emaar Hills, a AED 100 billion community of 40,000 ultra-luxury homes”, press release, 23 Oct 2025.",
  2: "Emaar Properties, Dubai Mansions teaser release, 25 Sep 2025 (republished by Hi Dubai).",
  3: "Dubai Mansions developer sales page (size tiers 10K / 12K / 15K+ sq ft), viewed 17 Dec 2026.",
  4: "Emaar Properties PJSC, Consolidated Financial Statements FY2025, note 2.1 (Emaar Hills L.L.C, “Emaar Estate”).",
  5: "Emaar Development PJSC, Integrated Annual Report 2025.",
  6: "Emaar Development PJSC, Q1 2026 Investor Presentation (“Dubai Estate (formerly ‘Emaar Estate’) located adjacent to Dubai Hills Estate”; 33.4M sq ft gross land).",
  7: "The National, “Emaar to launch Dh200bn megaproject in Dubai set to house 150,000 people”, 11 Jun 2026.",
  8: "AGBI, “Emaar’s unnamed megaproject tipped to be $54bn Dubai Estate”, Jul 2026.",
  9: "Emaar Properties, H1 2026 results press release, DFM, 7 Aug 2026.",
  10: "The National, Emaar 9M/Q3 2026 results, 5 Nov 2026.",
  11: "Dubai Media Office, “Dubai Holding and ICD announce completion of strategic transaction in Emaar Properties”, 12 May 2026.",
  12: "Dubai Media Office, Dubai Metro Gold Line approved, 22 Apr 2026.",
  13: "Dubai Land Department Open Data (transactions and projects registers), retrieved 17 Dec 2026.",
  14: "Dubai Land Department, Real Estate Advertisement Permit (Trakheesi) e-service.",
  15: "Dubai Land Department, Madmoun QR code for real estate ads.",
  16: "Dubai Land Department, Sell / Register property service fees (4% registration fee).",
  17: "Dubai Law No. 8 of 2007 on Escrow Accounts for Real Estate Development (via Dubai Land Department).",
  18: "UAE Government portal, Golden Visa: property investors.",
};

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
  ["What is Emaar Hills?", "Emaar Hills is Emaar’s master-planned community next to Dubai Hills Estate, announced on 23 October 2025 as an AED 100 billion community of 40,000 ultra-luxury homes."],
  ["Where is Emaar Hills?", "Adjacent to Dubai Hills Estate and close to Dubai Hills Mall, according to Emaar. Exact boundaries have not been published."],
  ["How much is Emaar Hills worth?", "Emaar announced Emaar Hills with a total value of AED 100 billion (about USD 27.2 billion)."],
  ["What is Dubai Mansions?", "The first collection unveiled in Emaar Hills: a limited collection of ultra-luxury mansions that Emaar calls the community’s “crown jewel”."],
  ["How big are the Dubai Mansions homes?", "The developer’s sales page shows 10,000, 12,000 and 15,000+ sq ft tiers; Emaar’s October 2025 release said 10,000 to 20,000 sq ft."],
  ["What is the price of Emaar Hills / Dubai Mansions?", "Not released by Emaar as of 17 December 2026."],
  ["What is the Emaar Hills payment plan?", "Not released by Emaar as of 17 December 2026."],
  ["When is the handover?", "Emaar has not announced a handover date."],
  ["When does Emaar Hills launch?", "Emaar unveiled the project in October 2025; a sales launch date has not been announced."],
  ["Is Emaar Hills registered with the Dubai Land Department?", "No Emaar Hills or Dubai Mansions project or sale appeared in DLD open data up to 16 December 2026."],
  ["Is Emaar Hills a joint venture?", "Yes: Emaar Hills L.L.C is 50% owned by Emaar Development under a joint venture agreement. Emaar has not named its partner."],
  ["Is Dubai Holding involved?", "Dubai Holding is Emaar’s largest shareholder (29.73% since May 2026). Press reports link it to the land, but Emaar has not named the joint venture partner."],
  ["Is Emaar Hills now called Dubai Estate?", "Emaar’s Q1 2026 investor presentation refers to “Dubai Estate (formerly ‘Emaar Estate’)” adjacent to Dubai Hills Estate; the company is Emaar Hills L.L.C."],
  ["Is Emaar Hills the AED 200 billion project?", "Press reports link Emaar’s AED 200bn masterplan (June 2026) to Dubai Estate, the land behind Emaar Hills. Emaar’s announcement did not name the project."],
  ["Is Emaar Hills part of Dubai Hills Estate?", "No. It is a separate community next door, developed by a different joint venture."],
  ["Is Emaar Hills the same as Emirates Hills?", "No. Emirates Hills is Emaar’s older villa community near the Emirates Golf Club."],
  ["Is there a golf course?", "Emaar says residents will have direct access to a championship golf course."],
  ["How can I get the price list?", "Register on this page. The official price list, floor plans and payment plan will be sent as soon as Emaar releases them."],
];
