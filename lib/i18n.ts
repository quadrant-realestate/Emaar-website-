export type Lang = "en" | "ar";

/** Link to a page in the given language: English lives at /, Arabic at /ar. Keeps a #hash. */
export const href = (lang: Lang, to: string) => (lang === "ar" ? "/ar" + (to === "/" ? "" : to) : to);

/** Language of a path (used by client components, which read the URL). */
export const langOf = (path: string | null): Lang => (path === "/ar" || path?.startsWith("/ar/") ? "ar" : "en");

/** The same page in the other language, for the EN / عربي switch. */
export const otherLang = (path: string): string => {
  if (path === "/ar") return "/";
  if (path.startsWith("/ar/")) return path.slice(3);
  return path === "/" ? "/ar" : "/ar" + path;
};

type Dict = {
  skip: string; brandAria: string; primary: string; more: string; contact: string; registerInterest: string;
  menu: string; close: string; mainMenu: string; switchTo: string; switchLabel: string;
  privateEnquiry: string; requestPriceList: string; exploreMansions: string; backHome: string;
  ctaTitle: string; ctaLead: string;
  enqAria: string; enqClose: string; enqSmall: string; enqPrice: string; enqLine: string; enquire: string;
  home: string; readMore: string; keepReading: string;
  ftrBig: [string, string]; ftrPlace: string; ftrExplore: string; ftrMore: string; ftrStay: string; ftrNote: string;
  yourEmail: string; signUp: string; tryAgain: string; newsOk: string;
  fullName: string; phone: string; email: string; consent: string; sending: string;
  regAria: string; regOkTitle: string; regOkText: string; regErr: string;
  broAria: string; broBtn: string; broOk: string;
  broKicker: string; broTitle: string; broLead: string;
  regKicker: string; regTitle: string; regLead: string; regPts: [string, string, string];
  introTag: string; view: string; getStarted: string;
  photoViewer: string; prevPhoto: string; nextPhoto: string; heroPhotos: string; showPhoto: (i: number, n: number) => string;
  thanksTitle: string; thanksSub: string; thanksCrumb: string;
  nfTitle: string; nfTitleH: string; nfSub: string;
  scroll: string;
};

export const UI: Record<Lang, Dict> = {
  en: {
    skip: "Skip to content", brandAria: "Emaar Hills guide, home", primary: "Primary", more: "More", contact: "Contact", registerInterest: "Register interest",
    menu: "MENU", close: "CLOSE", mainMenu: "Main menu", switchTo: "العربية", switchLabel: "العربية",
    privateEnquiry: "Private enquiry", requestPriceList: "Request the price list", exploreMansions: "Explore Dubai Mansions", backHome: "Back to home",
    ctaTitle: "Your place in Emaar Hills starts with a conversation",
    ctaLead: "Register your interest and a senior adviser will send you the price list, payment plan and handover details, and arrange a private briefing.",
    enqAria: "Enquire about Dubai Mansions", enqClose: "Close enquiry card", enqSmall: "Dubai Mansions", enqPrice: "Private price list",
    enqLine: "10,000 to 15,000+ sq ft · Beside Dubai Hills Estate", enquire: "Enquire",
    home: "Home", readMore: "READ MORE", keepReading: "Keep reading",
    ftrBig: ["Emaar Hills.", "Live above the ordinary."], ftrPlace: "Dubai, United Arab Emirates", ftrExplore: "EXPLORE", ftrMore: "MORE", ftrStay: "STAY INFORMED",
    ftrNote: "Receive project updates from our advisers.",
    yourEmail: "Your email", signUp: "SIGN UP", tryAgain: "TRY AGAIN", newsOk: "Thank you. You will get the monthly update.",
    fullName: "Full name", phone: "Phone", email: "Email", consent: "I agree to be contacted about Emaar Hills by phone, WhatsApp or email.", sending: "Sending…",
    regAria: "Register interest in Emaar Hills", regOkTitle: "Thank you. We have your details.",
    regOkText: "A senior adviser will contact you shortly with the price list, payment plan and floor plans.",
    regErr: "We could not send your details. Check your connection and try again.",
    broAria: "Request the Emaar Hills brochure", broBtn: "Send me the brochure", broOk: "Thank you. Your brochure and floor plans will be sent to your email shortly.",
    broKicker: "Brochure", broTitle: "Not ready to call yet?", broLead: "Request the Emaar Hills brochure and floor plans and we will send them straight to your inbox.",
    regKicker: "Private enquiry", regTitle: "Request the price list",
    regLead: "Leave your details and a senior adviser will contact you personally with the price list, payment plan, floor plans and handover schedule, and arrange a private briefing at a time that suits you, wherever you are in the world.",
    regPts: ["Priority access ahead of the wider market", "Personal guidance for overseas buyers", "No obligation, handled in confidence"],
    introTag: "Live above the ordinary", view: "View", getStarted: "Get started ↗",
    photoViewer: "Photo viewer", prevPhoto: "Previous photo", nextPhoto: "Next photo", heroPhotos: "Hero photos", showPhoto: (i, n) => `Show photo ${i} of ${n}`,
    thanksTitle: "Thank you", thanksSub: "Thank you for registering. A senior adviser will contact you shortly with the price list, payment plan and floor plans.", thanksCrumb: "Thank you",
    nfTitle: "Page not found", nfTitleH: "This page has moved",
    nfSub: "The page you are looking for is not here, but the rest of Emaar Hills is. Explore the community, or speak to an adviser about Dubai Mansions.",
    scroll: "SCROLL",
  },
  ar: {
    skip: "انتقل إلى المحتوى", brandAria: "دليل إعمار هيلز، الرئيسية", primary: "التنقل الرئيسي", more: "المزيد", contact: "اتصل بنا", registerInterest: "سجّل اهتمامك",
    menu: "القائمة", close: "إغلاق", mainMenu: "القائمة الرئيسية", switchTo: "English", switchLabel: "English",
    privateEnquiry: "استفسار خاص", requestPriceList: "اطلب قائمة الأسعار", exploreMansions: "استكشف قصور دبي", backHome: "العودة إلى الرئيسية",
    ctaTitle: "مكانك في إعمار هيلز يبدأ بمحادثة",
    ctaLead: "سجّل اهتمامك وسيرسل لك مستشار أول قائمة الأسعار وخطة السداد وتفاصيل التسليم، ويرتّب لك جلسة خاصة.",
    enqAria: "استفسر عن قصور دبي", enqClose: "إغلاق بطاقة الاستفسار", enqSmall: "قصور دبي", enqPrice: "قائمة الأسعار الخاصة",
    enqLine: "من 10,000 إلى +15,000 قدم مربع · بجوار دبي هيلز إستيت", enquire: "استفسر",
    home: "الرئيسية", readMore: "اقرأ المزيد", keepReading: "تابع القراءة",
    ftrBig: ["إعمار هيلز.", "عِش فوق المألوف."], ftrPlace: "دبي، الإمارات العربية المتحدة", ftrExplore: "استكشف", ftrMore: "المزيد", ftrStay: "ابقَ على اطلاع",
    ftrNote: "احصل على أخبار المشروع من مستشارينا.",
    yourEmail: "بريدك الإلكتروني", signUp: "اشترك", tryAgain: "أعد المحاولة", newsOk: "شكرًا لك. ستصلك النشرة الشهرية.",
    fullName: "الاسم الكامل", phone: "رقم الهاتف", email: "البريد الإلكتروني", consent: "أوافق على التواصل معي بشأن إعمار هيلز عبر الهاتف أو واتساب أو البريد الإلكتروني.", sending: "جارٍ الإرسال…",
    regAria: "سجّل اهتمامك بإعمار هيلز", regOkTitle: "شكرًا لك. لقد استلمنا بياناتك.",
    regOkText: "سيتواصل معك مستشار أول قريبًا ومعه قائمة الأسعار وخطة السداد والمخططات.",
    regErr: "تعذّر إرسال بياناتك. تحقق من الاتصال وحاول مرة أخرى.",
    broAria: "اطلب كتيّب إعمار هيلز", broBtn: "أرسل لي الكتيّب", broOk: "شكرًا لك. سيصلك الكتيّب والمخططات على بريدك الإلكتروني قريبًا.",
    broKicker: "الكتيّب", broTitle: "لست مستعدًا للاتصال بعد؟", broLead: "اطلب كتيّب إعمار هيلز والمخططات وسنرسلها مباشرة إلى بريدك الإلكتروني.",
    regKicker: "استفسار خاص", regTitle: "اطلب قائمة الأسعار",
    regLead: "اترك بياناتك وسيتواصل معك مستشار أول شخصيًا ومعه قائمة الأسعار وخطة السداد والمخططات وجدول التسليم، ويرتّب لك جلسة خاصة في الوقت المناسب لك، أينما كنت في العالم.",
    regPts: ["أولوية الوصول قبل السوق", "إرشاد شخصي للمشترين من خارج الدولة", "دون أي التزام، وبسرية تامة"],
    introTag: "عِش فوق المألوف", view: "عرض", getStarted: "ابدأ الآن ↖",
    photoViewer: "عارض الصور", prevPhoto: "الصورة السابقة", nextPhoto: "الصورة التالية", heroPhotos: "صور الواجهة", showPhoto: (i, n) => `عرض الصورة ${i} من ${n}`,
    thanksTitle: "شكرًا لك", thanksSub: "شكرًا لتسجيلك. سيتواصل معك مستشار أول قريبًا ومعه قائمة الأسعار وخطة السداد والمخططات.", thanksCrumb: "شكرًا لك",
    nfTitle: "الصفحة غير موجودة", nfTitleH: "انتقلت هذه الصفحة",
    nfSub: "الصفحة التي تبحث عنها ليست هنا، لكن بقية إعمار هيلز في انتظارك. استكشف المجتمع أو تحدّث إلى مستشار عن قصور دبي.",
    scroll: "مرّر",
  },
};
