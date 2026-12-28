"use client";
import { useEffect } from "react";
import { setSmooth } from "@/lib/scroll";

/** One place for page-wide motion: reveals, cursor, magnetic and tilt, then Lenis + GSAP. */
export function useMotion(ready: boolean) {
  useEffect(() => {
    if (!ready) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
    const cleanups: Array<() => void> = [];
    let cancelled = false;

    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }),
      { rootMargin: "0px 0px -8% 0px" },
    );
    document.querySelectorAll("[data-reveal]").forEach((el) => io.observe(el));
    cleanups.push(() => io.disconnect());

    if (fine && !reduced) {
      const cursor = document.querySelector<HTMLElement>(".cursor");
      const label = cursor?.querySelector("span");
      let held: HTMLElement | null = null;
      const release = () => { if (held) { held.style.transform = ""; held = null; } };
      const move = (e: PointerEvent) => {
        const t = e.target as HTMLElement;
        if (cursor && label) {
          cursor.style.translate = `${e.clientX}px ${e.clientY}px`;
          const tagged = t.closest<HTMLElement>("[data-cursor]");
          label.textContent = tagged?.dataset.cursor ?? "";
          cursor.className = `cursor on${tagged ? " label" : t.closest("a,button") ? " over" : ""}`;
        }
        const el = t.closest<HTMLElement>("[data-magnetic],[data-tilt]");
        if (el !== held) release();
        if (!el) return;
        held = el;
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        el.style.transform = el.hasAttribute("data-magnetic")
          ? `translate(${x * 10}px, ${y * 8}px)`
          : `perspective(1100px) rotateX(${-y * 4}deg) rotateY(${x * 5}deg)`;
      };
      addEventListener("pointermove", move, { passive: true });
      document.documentElement.classList.add("has-cursor");
      cleanups.push(() => { removeEventListener("pointermove", move); document.documentElement.classList.remove("has-cursor"); });
    }

    if (!reduced) {
      // Heavy libraries load only after the page is usable. If they fail, the page still works.
      (async () => {
        try {
          const [{ gsap }, { ScrollTrigger }, { default: Lenis }] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger"), import("lenis")]);
          if (cancelled) return;
          gsap.registerPlugin(ScrollTrigger);
          const lenis = new Lenis({ lerp: 0.11 });
          const tick = (time: number) => lenis.raf(time * 1000);
          lenis.on("scroll", ScrollTrigger.update);
          gsap.ticker.add(tick);
          gsap.ticker.lagSmoothing(0);
          setSmooth({ scrollTo: (el) => lenis.scrollTo(el), stop: () => lenis.stop(), start: () => lenis.start() });

          const mm = gsap.matchMedia();
          mm.add("(min-width: 900px)", () => {
            const section = document.querySelector<HTMLElement>(".journey");
            const track = section?.querySelector<HTMLElement>(".track");
            if (!section || !track) return;
            section.classList.add("pinned");
            const distance = () => Math.max(0, track.scrollWidth - document.documentElement.clientWidth);
            gsap.to(track, {
              x: () => -distance(), ease: "none",
              scrollTrigger: { trigger: section, start: "top top", end: () => `+=${distance()}`, pin: true, scrub: 0.6, invalidateOnRefresh: true },
            });
            return () => section.classList.remove("pinned");
          });
          const ctx = gsap.context(() => {
            gsap.to(".hero-name", { yPercent: 35, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
            gsap.to(".hero-figure", { yPercent: 8, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
            gsap.utils.toArray<HTMLElement>("[data-drift]").forEach((el) => {
              const d = Number(el.dataset.drift);
              gsap.fromTo(el, { y: d }, { y: -d, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
            });
          });
          ScrollTrigger.refresh();
          cleanups.push(() => { mm.revert(); ctx.revert(); gsap.ticker.remove(tick); lenis.destroy(); setSmooth(null); });
        } catch (err) {
          console.warn("Scroll effects unavailable", err);
        }
      })();
    }

    return () => { cancelled = true; cleanups.forEach((f) => f()); };
  }, [ready]);
}
