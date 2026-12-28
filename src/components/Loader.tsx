"use client";
import { useEffect, useRef, useState } from "react";
import { me } from "@/content/portfolio";

export default function Loader({ onDone }: { onDone: () => void }) {
  const [pct, setPct] = useState(0);
  const [gone, setGone] = useState(false);
  const done = useRef(onDone);
  done.current = onDone;

  useEffect(() => {
    const root = document.documentElement;
    const skip = root.classList.contains("seen") || matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finish = () => {
      root.classList.add("ready");
      try { sessionStorage.setItem("hc-seen", "1"); } catch {}
      done.current();
    };
    if (skip) { setGone(true); finish(); return; }

    // Progress follows real assets: the two hero images and the fonts.
    const jobs: Promise<unknown>[] = [document.fonts.ready];
    document.querySelectorAll<HTMLImageElement>(".hero-figure img").forEach((img) => jobs.push(img.decode().catch(() => {})));
    let loaded = 0;
    jobs.forEach((j) => j.finally(() => { loaded++; }));

    let shown = 0, raf = 0, timer = 0;
    const start = performance.now();
    const step = (now: number) => {
      const late = now - start > 3500; // never hold a visitor hostage
      const target = late ? 100 : Math.min((loaded / jobs.length) * 100, ((now - start) / 1100) * 100);
      shown = Math.min(100, shown + Math.max(0, target - shown) * 0.18 + (target > shown ? 0.4 : 0));
      setPct(Math.floor(shown));
      if (shown < 100) raf = requestAnimationFrame(step);
      else { finish(); timer = window.setTimeout(() => setGone(true), 900); }
    };
    raf = requestAnimationFrame(step);
    return () => { cancelAnimationFrame(raf); clearTimeout(timer); };
  }, []);

  if (gone) return null;
  return (
    <div className={`loader${pct >= 100 ? " lift" : ""}`} role="status" aria-label="Loading">
      <p>{me.name}</p>
      <strong aria-hidden="true">{String(pct).padStart(2, "0")}</strong>
      <i style={{ scale: `${pct / 100} 1` }} />
    </div>
  );
}
