"use client";
import { me } from "@/content/portfolio";
import { goTo } from "@/lib/scroll";
import ShaderField from "./ShaderField";
import Split from "./Split";

export default function Hero({ ready }: { ready: boolean }) {
  // Moving over the portrait brings its colour back.
  const lens = (e: React.PointerEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };
  const jump = (id: string) => (e: React.MouseEvent) => { e.preventDefault(); goTo(id); };

  return (
    <section id="home" className={`hero${ready ? " go" : ""}`}>
      <ShaderField />
      <p className="hero-name" aria-hidden="true">
        {me.first.split("").map((c, i) => <span key={i} style={{ "--i": i } as React.CSSProperties}>{c}</span>)}
      </p>
      <div className="hero-figure" onPointerMove={lens}>
        <img src="/images/hero-mono.webp" alt={`Portrait of ${me.name}`} width={903} height={1195} fetchPriority="high" />
        <img className="colour" src="/images/hero-color.webp" alt="" width={903} height={1195} />
      </div>
      <div className="hero-say">
        <h1><Split text="I turn ideas into reality." /></h1>
        <p>{me.name}. {me.role} working with {me.stack}.</p>
      </div>
      <div className="hero-act">
        <p className="open"><i />Open to full-time roles</p>
        <p>I build web applications end to end, and I am learning to make them intelligent.</p>
        <div className="row">
          <a className="pill solid" data-magnetic href="#projects" onClick={jump("projects")}>View my work</a>
          <a className="pill" data-magnetic href="#contact" onClick={jump("contact")}>Get in touch</a>
        </div>
        <a className="text" href="#journey" onClick={jump("journey")}>See my background</a>
      </div>
    </section>
  );
}
