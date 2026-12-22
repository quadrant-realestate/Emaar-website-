"use client";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

/**
 * Cinematic motion layer. It only animates what is already on the page:
 * no content, layout, colour or typography is changed.
 */
export default function Animations() {
  const path = usePathname();
  const lenis = useRef<Lenis | null>(null);
  // Scope for useGSAP: the page content lives outside this component, so scope to <body>.
  const scope = useRef<HTMLElement | null>(typeof document !== "undefined" ? document.body : null);

  /* Smooth scrolling, synced with ScrollTrigger */
  useEffect(() => {
    // Smooth scrolling only on desktop with a mouse: on phones and tablets native scrolling is smoother and cheaper
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !window.matchMedia("(hover: hover) and (pointer: fine) and (min-width: 1001px)").matches) return;
    const l = new Lenis({ lerp: 0.1, anchors: true });
    lenis.current = l;
    l.on("scroll", ScrollTrigger.update);
    const tick = (t: number) => l.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => { gsap.ticker.remove(tick); l.destroy(); lenis.current = null; };
  }, []);

  /* Scroll progress (0 to 1) drives the slow colour drift of the page background */
  useEffect(() => {
    // The slow background drift is switched off on phones and tablets (see luxe.css), so skip the work on every scroll
    if (window.matchMedia("(max-width: 1000px)").matches) return;
    const root = document.documentElement;
    let raf = 0;
    const set = () => {
      raf = 0;
      const max = root.scrollHeight - window.innerHeight;
      root.style.setProperty("--p", String(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0));
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(set); };
    set();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => { window.removeEventListener("scroll", on); window.removeEventListener("resize", on); cancelAnimationFrame(raf); };
  }, [path]);

  /* Start each page at the top, or at the section named in the link (for example /contact#register) */
  useEffect(() => {
    const target = window.location.hash ? document.querySelector(window.location.hash) : null;
    if (target) {
      const t = setTimeout(() => lenis.current?.scrollTo(target as HTMLElement, { immediate: true, offset: -70 }), 60);
      return () => clearTimeout(t);
    }
    lenis.current?.scrollTo(0, { immediate: true });
  }, [path]);

  useGSAP(
    () => {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const $ = <T extends Element = HTMLElement>(s: string) => gsap.utils.toArray<T>(s);
      const inHeroOrMenu = (el: Element) => !!el.closest(".hero, .menu");

      /* Reduced motion: show everything in its final state and stop. */
      if (reduce) {
        gsap.set(".mask>span", { opacity: 1 });
        gsap.set(".frame.r", { clipPath: "none" });
        gsap.set(".bar .md, .bar .rg", { scaleX: 1 });
        return;
      }

      /* 1. Cinematic letter-by-letter: hero / page titles rise out of their masks */
      $(".mask").forEach((mask, i) => {
        const inner = mask.firstElementChild as HTMLElement;
        // Arabic letters join each other, so Arabic titles rise word by word, never letter by letter
        const rtl = document.documentElement.dir === "rtl";
        const split = SplitText.create(inner, { type: rtl ? "words" : "words,chars" });
        gsap.set(inner, { opacity: 1 });
        gsap.from(rtl ? split.words : split.chars, { yPercent: 118, duration: 0.7, ease: "expo.out", stagger: rtl ? 0.08 : 0.01, delay: i * 0.05 });
      });

      /* 2. Hero: image drifts, zooms and the copy eases away as you scroll out */
      if (document.querySelector(".hero")) {
        gsap.to(".hero .slides", { yPercent: 14, scale: 1.06, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
        gsap.to(".hero .hero-in", { y: -60, opacity: 0.15, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom 30%", scrub: true } });
      }

      /* 3. Image reveals: curtain wipe with a slow zoom settle, plus parallax */
            // Same curtain wipe on every screen; phones get a shorter, lighter version so scrolling stays smooth.
      const wide = window.matchMedia("(min-width: 1001px)").matches;
      $(".frame.r").filter((f) => !f.closest("[data-wipe]")).forEach((f) => {
        const img = f.querySelector("img");
        // toggleActions (not once): a once-trigger that is already past on load kills itself mid-refresh, which broke ScrollTrigger
        const tl = gsap.timeline({ scrollTrigger: { trigger: f, start: wide ? "top 88%" : "top 94%", toggleActions: "play none none none" } });
        tl.fromTo(f, { clipPath: "inset(0% 0% 100% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: wide ? 1.1 : 0.9, ease: "expo.inOut" }, 0);
        if (img) tl.fromTo(img, { scale: wide ? 1.35 : 1.18 }, { scale: 1, duration: wide ? 2.4 : 1.6, ease: "expo.out" }, 0);
      });
      $("[data-par]").forEach((f) => {
        const par = f.querySelector(".par");
        if (par) gsap.fromTo(par, { yPercent: -5 }, { yPercent: 5, ease: "none", scrollTrigger: { trigger: f, start: "top bottom", end: "bottom top", scrub: true } });
      });

      /* 3b. Pinned bottom-up wipe: the section holds while the photo is revealed from its bottom edge upward */
      $("[data-wipe]").forEach((sec) => {
        const frame = sec.querySelector<HTMLElement>(".wipe-top");
        if (!frame) return;
        const img = frame.querySelector("img");
        const tl = gsap.timeline({ scrollTrigger: { trigger: sec, start: "center center", end: "+=110%", pin: true, scrub: 0.6 } });
        tl.fromTo(frame, { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", ease: "none", duration: 1 }, 0);
        if (img) tl.fromTo(img, { scale: 1.18 }, { scale: 1, ease: "none", duration: 1 }, 0);
      });

      /* 3c. Scroll-derived index: the size tiers light up one by one as the section is scrolled (pinned when it fits the screen) */
      const tiers = document.querySelector<HTMLElement>(".tiers");
      const tierSec = tiers?.closest("section");
      if (tierSec) {
        const fits = tierSec.offsetHeight <= window.innerHeight;
        let last = -1;
        ScrollTrigger.create({
          trigger: tierSec, pin: fits,
          start: fits ? "top top" : "top 55%", end: fits ? "+=130%" : "bottom 45%",
          onUpdate: (self) => {
            const i = Math.min(2, Math.floor(self.progress * 3));
            if (i !== last) { last = i; window.dispatchEvent(new CustomEvent("tier", { detail: i })); }
          },
        });
      }

      /* 4. Counters: the headline figures count up when the strip scrolls into view */
      $<HTMLElement>(".cnt").forEach((el) => {
        const to = parseFloat(el.dataset.to ?? "0");
        const dec = Number(el.dataset.dec ?? 0);
        const o = { n: 0 };
        el.textContent = (0).toFixed(dec);
        ScrollTrigger.create({
          trigger: el, start: "top 92%", once: true,
          onEnter: () => gsap.to(o, { n: to, duration: 2.2, ease: "power2.out", onUpdate: () => { el.textContent = o.n.toLocaleString("en-US", { minimumFractionDigits: dec, maximumFractionDigits: dec }); } }),
        });
      });

      /* 5. Section transitions: content eases in, in small staggered batches */
      const targets = $(".kicker, .sec h2, .reg h2, .lead, .fact, .card, .tile, .life-i, .gal-item, .pillar, .tl li, .steps li, .ck li, .pair > div, .tbl-w, .stat, .finder, .plan, .faq details, .bar")
        .filter((el) => !inHeroOrMenu(el));
      // opacity (not autoAlpha): visibility:hidden would make keyboard Tab skip not-yet-revealed content
      gsap.set(targets, { opacity: 0, y: 20 });
      ScrollTrigger.batch(targets, {
        start: "top 90%", once: true,
        onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out", stagger: 0.06, overwrite: true }),
      });

      /* Price bars: bars, range lines and figures move with the scroll (scrubbed), staggered row by row */
      $(".bars").forEach((b) => {
        const rows = Array.from(b.querySelectorAll<HTMLElement>(".bar"));
        const tl = gsap.timeline({ scrollTrigger: { trigger: b, start: "top 88%", end: "bottom 55%", scrub: 0.8 } });
        rows.forEach((row, i) => {
          const at = i * 0.22;
          const md = row.querySelector(".md");
          const rg = row.querySelector(".rg");
          const v = row.querySelector<HTMLElement>(".v");
          if (md) tl.fromTo(md, { scaleX: 0 }, { scaleX: 1, ease: "none", duration: 1 }, at);
          if (rg) tl.fromTo(rg, { scaleX: 0, opacity: 0.2 }, { scaleX: 1, opacity: 1, ease: "none", duration: 1.1 }, at + 0.15);
          if (v) {
            const raw = v.textContent ?? "";
            const target = parseFloat(raw);
            const dec = (raw.match(/\.(\d+)/)?.[1] ?? "").length;
            const suffix = raw.replace(/[0-9.]/g, "");
            const o = { n: 0 };
            tl.fromTo(v, { opacity: 0.2, x: -14 }, { opacity: 1, x: 0, ease: "none", duration: 0.6 }, at + 0.4);
            if (!isNaN(target)) tl.to(o, { n: target, ease: "none", duration: 1, onUpdate: () => { v.textContent = o.n.toFixed(dec) + suffix; } }, at);
          }
        });
      });

      const ac = new AbortController();

      /* Re-measure triggers only when the page height really changes (fonts, images, FAQ open, finder rows), debounced */
      let t = 0, dead = false;
      // dead: once this page's animations are torn down, a late refresh (fonts finishing, a resize) must not touch the removed triggers
      const refresh = () => { if (dead) return; window.clearTimeout(t); t = window.setTimeout(() => { if (!dead) ScrollTrigger.refresh(); }, 200); };
      const ro = new ResizeObserver(refresh);
      ro.observe(document.body);
      document.fonts?.ready.then(refresh);

      return () => { dead = true; ac.abort(); ro.disconnect(); window.clearTimeout(t); };
    },
    { scope, dependencies: [path], revertOnUpdate: true },
  );

  return null;
}
