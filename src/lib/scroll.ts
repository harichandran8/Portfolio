// Lets components scroll and lock the page whether or not Lenis has loaded.
type Smooth = { scrollTo: (t: HTMLElement) => void; stop: () => void; start: () => void };
let smooth: Smooth | null = null;
export const setSmooth = (s: Smooth | null) => { smooth = s; };
export function goTo(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  if (smooth) smooth.scrollTo(el);
  else el.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
}
export function lockScroll(locked: boolean) {
  document.documentElement.style.overflow = locked ? "hidden" : "";
  if (smooth) locked ? smooth.stop() : smooth.start();
}
