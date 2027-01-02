"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { experiments, me, projects, type Project } from "@/content/portfolio";
import { lockScroll } from "@/lib/scroll";

function Flow({ p }: { p: Project }) {
  return (
    <ol className="flow" aria-label={`How ${p.title} fits together`}>
      {p.flow.map((s, i) => (
        <li key={s.name} style={{ "--i": i } as React.CSSProperties}><b>{s.name}</b><span>{s.detail}</span></li>
      ))}
    </ol>
  );
}

function Links({ p }: { p: Project }) {
  return <>{p.links.map((l) => <a key={l.href + l.label} className="text" href={l.href} target="_blank" rel="noreferrer">{l.label}</a>)}</>;
}

function CaseStudy({ p, close }: { p: Project; close: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const onClose = useRef(close);
  onClose.current = close;
  useEffect(() => {
    const before = document.activeElement as HTMLElement | null;
    lockScroll(true);
    ref.current?.focus();
    const keys = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose.current();
      if (e.key !== "Tab" || !ref.current) return;
      const f = ref.current.querySelectorAll<HTMLElement>("a,button");
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && (document.activeElement === first || document.activeElement === ref.current)) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    addEventListener("keydown", keys);
    return () => { removeEventListener("keydown", keys); lockScroll(false); before?.focus(); };
  }, []);

  return (
    <motion.div ref={ref} className="case" role="dialog" aria-modal="true" aria-labelledby="case-title" tabIndex={-1} data-lenis-prevent
      initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "100%" }} transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}>
      <button className="pill close" onClick={close}>Close</button>
      <div className="case-in">
        <h2 id="case-title">{p.title}</h2>
        <p className="lead">{p.full}. {p.status}.</p>
        <h3>The problem</h3><p>{p.problem}</p>
        <h3>The solution</h3><p>{p.solution}</p>
        <h3>My role</h3><p>{p.role}</p>
        <h3>How it fits together</h3><Flow p={p} />
        {p.screenshots.map((s) => <Image key={s.src} src={s.src} alt={s.alt} width={1600} height={900} sizes="(max-width: 900px) calc(100vw - 2rem), 860px" loading="lazy" />)}
        <h3>Technical decisions</h3><ul>{p.decisions.map((d) => <li key={d}>{d}</li>)}</ul>
        {p.challenges.length > 0 && (
          <><h3>Challenges</h3>{p.challenges.map((c) => <p key={c.problem}><b>{c.problem}</b> {c.fix}</p>)}</>
        )}
        <h3>Working today</h3><ul>{p.built.map((d) => <li key={d}>{d}</li>)}</ul>
        {p.planned.length > 0 && <><h3>Planned, not built yet</h3><ul className="planned">{p.planned.map((d) => <li key={d}>{d}</li>)}</ul></>}
        <h3>Built with</h3><p>{p.stack.join(", ")}</p>
        <div className="row"><Links p={p} /></div>
      </div>
    </motion.div>
  );
}

function WebsiteCard({ p, open }: { p: Project; open: (project: Project) => void }) {
  return (
    <article className="website-card" data-reveal>
      <button className="website-preview" onClick={() => open(p)} aria-label={`Open the ${p.title} case study`}>
        {p.preview && <Image src={p.preview.src} alt="" fill sizes="(max-width: 600px) 88vw, (max-width: 1100px) 78vw, 46vw" />}
        <span className="preview-label" aria-hidden="true">Open case study <span>↗</span></span>
      </button>
      <div className="website-copy">
        <p className={`status${p.live ? " live" : ""}`}><i />{p.status}</p>
        <h3>{p.title}</h3>
        <p className="website-name">{p.full}</p>
        <p>{p.summary}</p>
        <p className="stack">{p.stack.join(", ")}</p>
        <div className="row">
          <button className="pill solid" data-magnetic onClick={() => open(p)}>Read the case study</button>
          <Links p={p} />
        </div>
      </div>
    </article>
  );
}

function StaticWebsites({ projects: items, open }: { projects: Project[]; open: (project: Project) => void }) {
  const track = useRef<HTMLDivElement>(null);
  const scroll = (direction: -1 | 1) => {
    const node = track.current;
    if (!node) return;
    const card = node.querySelector<HTMLElement>(".website-card");
    const gap = Number.parseFloat(getComputedStyle(node).columnGap) || 0;
    node.scrollBy({ left: direction * ((card?.offsetWidth ?? node.clientWidth / 2) + gap), behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  };

  return (
    <section className="websites" aria-labelledby="websites-title">
      <header className="websites-head" data-reveal>
        <div>
          <p className="eyebrow">A different kind of build</p>
          <h3 id="websites-title">Static websites</h3>
        </div>
        {items.length > 2 && <div className="website-nav" aria-label="Static website navigation">
          <button className="pill" onClick={() => scroll(-1)} aria-label="Previous website">←</button>
          <button className="pill" onClick={() => scroll(1)} aria-label="Next website">→</button>
        </div>}
      </header>
      <div className="website-track" ref={track} role="region" aria-label="Static website projects" tabIndex={0}>
        {items.map((p) => <WebsiteCard key={p.id} p={p} open={open} />)}
      </div>
    </section>
  );
}

export default function Projects() {
  const [open, setOpen] = useState<Project | null>(null);
  const featured = projects.filter((p) => p.category !== "website");
  const websites = projects.filter((p) => p.category === "website");
  return (
    <section id="projects" className="projects">
      <h2 className="title" data-reveal>Things I&apos;ve built</h2>
      <p className="sub" data-reveal>Ideas get interesting once you start building them.</p>
      <p className="project-kicker" data-reveal>Featured applications</p>
      {featured.map((p) => (
        <article key={p.id} className={`project ${p.id}`} data-reveal>
          <button className="stage" data-cursor="Open" onClick={() => setOpen(p)} aria-label={`Open the ${p.title} case study`}>
            {p.preview && <span className="project-preview"><Image src={p.preview.src} alt="" fill sizes="(max-width: 1100px) 92vw, 55vw" /></span>}
            <span className="giant" aria-hidden="true">{p.title}</span>
            <Flow p={p} />
          </button>
          <div className="info">
            <p className={`status${p.live ? " live" : ""}`}><i />{p.status}</p>
            <h3>{p.full}</h3>
            <p>{p.summary}</p>
            <p className="stack">{p.stack.join(", ")}</p>
            <div className="row">
              <button className="pill solid" data-magnetic onClick={() => setOpen(p)}>Read the case study</button>
              <Links p={p} />
            </div>
          </div>
        </article>
      ))}
      {websites.length > 0 && <StaticWebsites projects={websites} open={setOpen} />}
      <div className="more" data-reveal>
        <h3>Smaller experiments</h3>
        <ul>{experiments.map((e) => <li key={e}>{e}</li>)}</ul>
        <a className="text" href={me.github} target="_blank" rel="noreferrer">Browse my GitHub</a>
      </div>
      <AnimatePresence>{open && <CaseStudy p={open} close={() => setOpen(null)} />}</AnimatePresence>
    </section>
  );
}
