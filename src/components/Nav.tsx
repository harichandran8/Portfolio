"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { me, nav } from "@/content/portfolio";
import { goTo, lockScroll } from "@/lib/scroll";

export default function Nav() {
  const [active, setActive] = useState("home");
  const [compact, setCompact] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => {
        if (!e.isIntersecting) return;
        setActive(e.target.id);
        setCompact(e.target.id !== "home");
      }),
      { rootMargin: "-45% 0px -54% 0px" },
    );
    nav.forEach((n) => { const el = document.getElementById(n.id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    lockScroll(true);
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    addEventListener("keydown", esc);
    return () => { lockScroll(false); removeEventListener("keydown", esc); };
  }, [open]);

  const jump = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    setOpen(false);
    lockScroll(false);
    goTo(id);
  };
  const items = (className?: string) => nav.map((n) => (
    <a key={n.id} href={`#${n.id}`} className={className} aria-current={active === n.id ? "true" : undefined} onClick={(e) => jump(e, n.id)}>{n.label}</a>
  ));

  return (
    <header className={`nav${compact ? " compact" : ""}${open ? " open" : ""}`}>
      <a className="brand" href="#home" onClick={(e) => jump(e, "home")} aria-label={`${me.name}, home`}>HC</a>
      <nav className="links" aria-label="Main">{items()}</nav>
      <div className="actions">
        <a className="ext" href={me.github} target="_blank" rel="noreferrer">GitHub</a>
        <a className="ext" href={me.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
        {me.resume && <a className="ext" href={me.resume} download>Resume</a>}
        <a className="pill" data-magnetic href="#contact" onClick={(e) => jump(e, "contact")}>Contact me</a>
        <button className="burger" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>{open ? "Close" : "Menu"}</button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav id="menu" className="menu" aria-label="Mobile"
            initial={{ clipPath: "inset(0 0 100% 0)" }} animate={{ clipPath: "inset(0 0 0% 0)" }} exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}>
            {items("big")}
            <a href={me.github} target="_blank" rel="noreferrer">GitHub</a>
            <a href={me.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
