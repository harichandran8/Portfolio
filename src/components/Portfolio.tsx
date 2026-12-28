"use client";
import { useState } from "react";
import { useMotion } from "@/hooks/useMotion";
import Loader from "./Loader";
import Nav from "./Nav";
import Hero from "./Hero";
import About from "./About";
import Projects from "./Projects";
import Toolkit from "./Toolkit";
import Journey from "./Journey";
import Contact from "./Contact";

export default function Portfolio() {
  const [ready, setReady] = useState(false);
  useMotion(ready);
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Loader onDone={() => setReady(true)} />
      <Nav />
      <main id="main" tabIndex={-1}>
        <Hero ready={ready} />
        <About />
        <Projects />
        <Toolkit />
        <Journey />
        <Contact />
      </main>
      <div className="cursor" aria-hidden="true"><span /></div>
    </>
  );
}
