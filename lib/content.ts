export type PageKey = "index" | "about" | "mansions" | "price" | "location" | "buy" | "faq" | "contact";

export const PAGES: { key: PageKey; name: string; short: string; href: string; desc: string }[] = [
  { key: "index", short: "Home", name: "Home", href: "/", desc: "The AED 100 billion community: Dubai Mansions, golf, parks and leisure." },
  { key: "about", short: "About", name: "About", href: "/about", desc: "The vision behind Emaar Hills and what it brings to Dubai." },
  { key: "mansions", short: "Mansions", name: "Dubai Mansions", href: "/dubai-mansions", desc: "The first collection: 10,000, 12,000 and 15,000+ sq ft mansions." },
  { key: "price", short: "Price & Plan", name: "Price and Payment Plan", href: "/price-and-payment-plan", desc: "Request the private price list and payment plan, with market context." },
  { key: "location", short: "Location", name: "Location and Masterplan", href: "/location-and-masterplan", desc: "Beside Dubai Hills Estate, on 33.4M sq ft of land." },
  { key: "buy", short: "How to Buy", name: "How to Buy", href: "/how-to-buy", desc: "Reservation, escrow, registration and Golden Visa, step by step." },
  { key: "faq", short: "FAQ", name: "FAQ", href: "/faq", desc: "Answers to the questions buyers ask most." },
  { key: "contact", short: "Contact", name: "Contact", href: "/contact", desc: "Register your interest and speak to an adviser." },
];
export const PAGE = Object.fromEntries(PAGES.map((p) => [p.key, p])) as Record<PageKey, (typeof PAGES)[number]>;

export type QA = [string, string];
export const ALL_FAQ: QA[] = [
  ["What is Emaar Hills?", "Emaar Hills is Emaar’s new master-planned community beside Dubai Hills Estate: an AED 100 billion development of 40,000 ultra-luxury homes, unveiled in October 2025."],
  ["Where is Emaar Hills?", "Adjacent to Dubai Hills Estate and a short stroll from Dubai Hills Mall, in the heart of new Dubai."],
  ["How much is Emaar Hills worth?", "The development has a total value of AED 100 billion (about USD 27 billion)."],
  ["What is Dubai Mansions?", "The first collection in Emaar Hills: a limited collection of ultra-luxury mansions, the crown jewel of the community."],
  ["How big are the Dubai Mansions homes?", "Mansions are offered in 10,000, 12,000 and 15,000+ sq ft tiers, on expansive plots with grand façades and immersive landscaping."],
  ["What is the price of Emaar Hills / Dubai Mansions?", "Pricing is shared privately by our advisers. Register your interest and you will receive the price list and price per sq ft directly."],
  ["What is the Emaar Hills payment plan?", "The payment plan is sent with the price list. Register your interest and an adviser will walk you through the options."],
  ["When is the handover?", "Our advisers will confirm the handover schedule for each mansion tier when you register."],
  ["When can I reserve a mansion?", "Registered buyers are contacted first with launch and reservation details."],
  ["Is my purchase protected?", "Off-plan purchases in Dubai are regulated: buyer payments go into a project escrow account and the sale is registered with the Dubai Land Department (Oqood)."],
  ["Can overseas buyers purchase?", "Yes. Foreign nationals can buy at Emaar Hills, a freehold community open to all nationalities. Our advisers support overseas clients through every step, including remote reservation."],
  ["Is there a golf course?", "Residents will have direct access to a championship golf course, alongside wellness and leisure facilities, premium retail and landscaped parks."],
  ["Does a mansion qualify for a Golden Visa?", "Property owners investing AED 2 million or more can apply for the 10-year UAE Golden Visa, subject to ICP conditions. Our advisers can guide you."],
  ["How can I get the price list?", "Register on the contact page. An adviser will send the price list, floor plans and payment plan and arrange a private briefing."],
];

/** Shown on the fixed enquiry card as "From AED …". Leave null until the real figure is confirmed. */
export const PRICE_FROM: string | null = null;

/* ---------- Arabic ---------- */
export const PAGES_AR: typeof PAGES = [
  { key: "index", short: "الرئيسية", name: "الرئيسية", href: "/ar", desc: "مجتمع بقيمة 100 مليار درهم: قصور دبي والغولف والحدائق والترفيه." },
  { key: "about", short: "من نحن", name: "عن المشروع", href: "/ar/about", desc: "الرؤية وراء إعمار هيلز وما يضيفه إلى دبي." },
  { key: "mansions", short: "القصور", name: "قصور دبي", href: "/ar/dubai-mansions", desc: "المجموعة الأولى: قصور بمساحات 10,000 و12,000 و+15,000 قدم مربع." },
  { key: "price", short: "الأسعار والسداد", name: "الأسعار وخطة السداد", href: "/ar/price-and-payment-plan", desc: "اطلب قائمة الأسعار الخاصة وخطة السداد مع قراءة للسوق." },
  { key: "location", short: "الموقع", name: "الموقع والمخطط العام", href: "/ar/location-and-masterplan", desc: "بجوار دبي هيلز إستيت، على أرض مساحتها 33.4 مليون قدم مربع." },
  { key: "buy", short: "طريقة الشراء", name: "طريقة الشراء", href: "/ar/how-to-buy", desc: "الحجز وحساب الضمان والتسجيل والإقامة الذهبية، خطوة بخطوة." },
  { key: "faq", short: "الأسئلة الشائعة", name: "الأسئلة الشائعة", href: "/ar/faq", desc: "إجابات عن أكثر الأسئلة التي يطرحها المشترون." },
  { key: "contact", short: "اتصل بنا", name: "اتصل بنا", href: "/ar/contact", desc: "سجّل اهتمامك وتحدّث إلى مستشار." },
];

export const pagesFor = (lang: "en" | "ar") => (lang === "ar" ? PAGES_AR : PAGES);
export const pageFor = (lang: "en" | "ar", k: PageKey) => pagesFor(lang).find((p) => p.key === k)!;

export const ALL_FAQ_AR: QA[] = [
  ["ما هو إعمار هيلز؟", "إعمار هيلز مجتمع سكني متكامل جديد من إعمار بجوار دبي هيلز إستيت: مشروع بقيمة 100 مليار درهم يضم 40,000 مسكن فائق الفخامة، أُعلن عنه في أكتوبر 2025."],
  ["أين يقع إعمار هيلز؟", "بجوار دبي هيلز إستيت وعلى مسافة قصيرة سيرًا من دبي هيلز مول، في قلب دبي الجديدة."],
  ["ما قيمة إعمار هيلز؟", "تبلغ القيمة الإجمالية للمشروع 100 مليار درهم (نحو 27 مليار دولار أمريكي)."],
  ["ما هي قصور دبي؟", "المجموعة الأولى في إعمار هيلز: مجموعة محدودة من القصور فائقة الفخامة، وجوهرة المجتمع."],
  ["ما مساحات قصور دبي؟", "تُطرح القصور بمساحات 10,000 و12,000 و+15,000 قدم مربع، على قطع أراضٍ واسعة بواجهات مهيبة وتنسيق حدائق متكامل."],
  ["ما سعر إعمار هيلز / قصور دبي؟", "يشاركك مستشارونا الأسعار بشكل خاص. سجّل اهتمامك وستصلك قائمة الأسعار وسعر القدم المربع مباشرة."],
  ["ما خطة السداد في إعمار هيلز؟", "تُرسل خطة السداد مع قائمة الأسعار. سجّل اهتمامك وسيشرح لك مستشار الخيارات المتاحة."],
  ["متى موعد التسليم؟", "سيؤكد مستشارونا جدول التسليم لكل فئة من القصور عند تسجيلك."],
  ["متى يمكنني حجز قصر؟", "يتم التواصل مع المشترين المسجلين أولًا بتفاصيل الإطلاق والحجز."],
  ["هل مشترياتي محمية؟", "المشتريات على الخارطة في دبي خاضعة للتنظيم: تُودَع مدفوعات المشتري في حساب ضمان للمشروع، ويُسجَّل البيع لدى دائرة الأراضي والأملاك في دبي (أوقود)."],
  ["هل يمكن للمشترين من خارج الدولة الشراء؟", "نعم. يمكن للأجانب التملك في إعمار هيلز، وهو مجتمع تملك حر مفتوح لجميع الجنسيات. يدعم مستشارونا العملاء من الخارج في كل خطوة، بما في ذلك الحجز عن بُعد."],
  ["هل يوجد ملعب غولف؟", "سيتمتع السكان بوصول مباشر إلى ملعب غولف عالمي، إلى جانب مرافق العافية والترفيه ومتاجر التجزئة الراقية والحدائق المنسقة."],
  ["هل يؤهل القصر للحصول على الإقامة الذهبية؟", "يمكن لمالكي العقارات الذين يستثمرون 2 مليون درهم أو أكثر التقدم للحصول على الإقامة الذهبية في الإمارات لمدة 10 سنوات، وفق شروط الهيئة الاتحادية للهوية والجنسية والجمارك وأمن المنافذ. يمكن لمستشارينا إرشادك."],
  ["كيف أحصل على قائمة الأسعار؟", "سجّل عبر صفحة اتصل بنا. سيرسل لك مستشار قائمة الأسعار والمخططات وخطة السداد ويرتّب لك جلسة خاصة."],
];
