import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CtaBand from "@/components/CtaBand";
import Animations from "@/components/Animations";
import Intro from "@/components/Intro";
import Cursor from "@/components/Cursor";
import HeroPrefetch from "@/components/HeroPrefetch";
import type { Lang } from "@/lib/i18n";

/** Everything inside <body>, shared by the English and Arabic layouts. */
export default function SiteShell({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: `try{if(!matchMedia("(prefers-reduced-motion:reduce)").matches)document.documentElement.classList.add("motion")}catch(e){}` }} />
      <noscript><style>{`.mask>span{opacity:1!important}.frame.r{clip-path:none!important}.bar .md{transform:none!important}`}</style></noscript>
      <Intro lang={lang} />
      <Header />
      <main id="main">{children}</main>
      <CtaBand />
      <Footer lang={lang} />
      <Animations />
      <Cursor />
      <HeroPrefetch />
    </>
  );
}
