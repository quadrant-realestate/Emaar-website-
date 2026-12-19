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
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const l = new Lenis({ lerp: 0.1, anchors: true });
    lenis.current = l;
    l.on("scroll", ScrollTrigger.update);
    const tick = (t: number) => l.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => { gsap.ticker.remove(tick); l.destroy(); lenis.current = null; };
  }, []);

  /* Start each page at the top */
  useEffect(() => { lenis.current?.scrollTo(0, { immediate: true }); }, [path]);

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
        const split = SplitText.create(inner, { type: "words,chars" });
        gsap.set(inner, { opacity: 1 });
        gsap.from(split.chars, { yPercent: 118, duration: 0.9, ease: "expo.out", stagger: 0.016, delay: 0.05 + i * 0.08 });
      });

      /* 2. Hero: image drifts, zooms and the copy eases away as you scroll out */
      if (document.querySelector(".hero")) {
        gsap.to(".hero .slides", { yPercent: 14, scale: 1.06, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
        gsap.to(".hero .hero-in", { y: -60, opacity: 0.15, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom 30%", scrub: true } });
      }

      /* 3. Image reveals: curtain wipe with a slow zoom settle, plus parallax */
      // Phones and tablets show photos as soon as they load; the curtain wipe is desktop only.
      const wide = window.matchMedia("(min-width: 1001px)").matches;
      if (wide) $(".frame.r").filter((f) => !f.closest("[data-wipe]")).forEach((f) => {
        const img = f.querySelector("img");
        const tl = gsap.timeline({ scrollTrigger: { trigger: f, start: "top 88%", once: true } });
        tl.fromTo(f, { clipPath: "inset(0% 0% 100% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.7, ease: "expo.inOut" }, 0);
        if (img) tl.fromTo(img, { scale: 1.35 }, { scale: 1, duration: 2.4, ease: "expo.out" }, 0);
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

      /* 4. Pinned gallery stage (Brikken-style): statement lights up word by word, the inset card grows to full
            screen, then each next photo wipes up over the last while the stage stays pinned. */
      const mm = gsap.matchMedia();
      const stage = document.querySelector<HTMLElement>("[data-stage]");
      if (stage) {
        mm.add({ desk: "(min-width: 1001px)", mob: "(max-width: 1000px)" }, (ctx) => {
          const desk = !!ctx.conditions?.desk;
          const pin = stage.querySelector<HTMLElement>(".gs-pin")!;
          const media = stage.querySelector<HTMLElement>(".gs-media")!;
          const head = stage.querySelector<HTMLElement>(".gs-head")!;
          const h2 = stage.querySelector<HTMLElement>(".gs-h2")!;
          const now = stage.querySelector<HTMLElement>(".gs-now");
          const slides = Array.from(stage.querySelectorAll<HTMLElement>(".gs-slide"));
          const caps = slides.map((s) => s.querySelector<HTMLElement>(".gs-cap")!);
          const imgs = slides.map((s) => s.querySelector("img"));
          const n = slides.length;

          const split = SplitText.create(h2, { type: "words", wordsClass: "gs-w" });
          // Phones: a centred card that shows each photo whole (16:9) with its caption underneath; desktop: inset card that grows to full screen
          if (desk) gsap.set(media, { clipPath: "inset(26% 5% 10% 54%)" });
          else gsap.set(media, { opacity: 0, y: 40 });

          const tl = gsap.timeline({
            defaults: { ease: "none" },
            scrollTrigger: { trigger: stage, start: "top top", end: "+=" + (n + 1) * 70 + "%", pin, scrub: 0.7, anticipatePin: 1, invalidateOnRefresh: true },
          });
          // 0 to 1: the statement lights up word by word
          tl.fromTo(split.words, { opacity: 0.22 }, { opacity: 1, stagger: 0.7 / Math.max(1, split.words.length), duration: 0.3 }, 0);
          // 1 to 2: the card grows to full screen, the statement lifts away
          if (desk) tl.to(media, { clipPath: "inset(0% 0% 0% 0%)", ease: "power2.inOut", duration: 1 }, 1);
          else tl.to(media, { opacity: 1, y: 0, ease: "power2.out", duration: 0.8 }, 1.1);
          tl.to(head, { opacity: 0, y: -70, duration: 0.7 }, 1);
          if (imgs[0]) tl.fromTo(imgs[0], { scale: desk ? 1.22 : 1.08 }, { scale: 1, duration: 1.2 }, 1);
          tl.fromTo(caps[0], { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.4 }, 1.6);
          // each next photo wipes up from the bottom edge
          for (let i = 1; i < n; i++) {
            const t = 2 + (i - 1);
            tl.to(caps[i - 1], { opacity: 0, duration: 0.25 }, t);
            tl.fromTo(slides[i], { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1 }, t);
            if (imgs[i]) tl.fromTo(imgs[i], { scale: desk ? 1.25 : 1.08 }, { scale: 1, duration: 1.1 }, t);
            tl.fromTo(caps[i], { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.4 }, t + 0.6);
          }
          // counter follows the active photo (derived from timeline time so it also works when scrolling back)
          let last = -1;
          tl.eventCallback("onUpdate", () => {
            const idx = tl.time() < 1.6 ? 0 : Math.min(n - 1, Math.max(0, Math.floor(tl.time() - 1.4)));
            if (idx !== last && now) { last = idx; now.textContent = String(idx + 1).padStart(2, "0"); }
          });
        });
      }

      /* 5. Section transitions: content eases in, in small staggered batches */
      const targets = $(".kicker, .sec h2, .reg h2, .lead, .fact, .card, .tile, .pillar, .tl li, .steps li, .ck li, .pair > div, .tbl-w, .stat, .finder, .plan, .faq details, .bar")
        .filter((el) => !inHeroOrMenu(el));
      // opacity (not autoAlpha): visibility:hidden would make keyboard Tab skip not-yet-revealed content
      gsap.set(targets, { opacity: 0, y: 34 });
      ScrollTrigger.batch(targets, {
        start: "top 90%", once: true,
        onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, duration: 1.1, ease: "power3.out", stagger: 0.08, overwrite: true }),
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
      let t = 0;
      const refresh = () => { window.clearTimeout(t); t = window.setTimeout(() => ScrollTrigger.refresh(), 200); };
      const ro = new ResizeObserver(refresh);
      ro.observe(document.body);
      document.fonts?.ready.then(refresh);

      return () => { ac.abort(); ro.disconnect(); window.clearTimeout(t); mm.revert(); };
    },
    { scope, dependencies: [path], revertOnUpdate: true },
  );

  return null;
}
