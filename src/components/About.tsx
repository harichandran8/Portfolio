import { me } from "@/content/portfolio";

const cards = [
  { title: "Problem first", text: "I work out what needs solving before I write code." },
  { title: "End to end", text: "Interface, API, database and deployment." },
  { title: "400+ problems", text: "Solved on LeetCode while practising data structures and algorithms." },
  { title: "Learning now", text: "LLMs, retrieval-augmented generation and AI agents." },
];

export default function About() {
  return (
    <section id="about" className="about">
      <h2 data-reveal>Behind<br /><em>the code.</em></h2>
      <div className="orbit" data-reveal>
        <svg viewBox="0 0 1000 620" preserveAspectRatio="none" aria-hidden="true">
          <path d="M175 140 C 180 270, 300 230, 390 250" />
          <path d="M180 460 C 200 380, 300 420, 390 390" />
          <path d="M825 170 C 820 280, 700 240, 610 270" />
          <path d="M815 480 C 800 400, 700 450, 610 420" />
        </svg>
        <figure className="code" data-tilt>
          <figcaption>developer.ts</figcaption>
          <pre>
            <code>
              <b>const</b> developer = {"{"}{"\n"}
              {"  "}name: <i>&quot;{me.first}&quot;</i>,{"\n"}
              {"  "}stack: [<i>&quot;MERN&quot;</i>, <i>&quot;TypeScript&quot;</i>],{"\n"}
              {"  "}shipped: <i>&quot;L.MARK&quot;</i>,{"\n"}
              {"  "}building: <i>&quot;R&amp;PMS&quot;</i>,{"\n"}
              {"  "}learning: [<i>&quot;RAG&quot;</i>, <i>&quot;agents&quot;</i>],{"\n"}
              {"  "}openToWork: <b>true</b>,{"\n"}
              {"};"}
            </code>
          </pre>
        </figure>
        <ul>
          {cards.map((c) => (
            <li key={c.title} data-drift="18"><h3>{c.title}</h3><p>{c.text}</p></li>
          ))}
        </ul>
      </div>
      <div className="bio" data-reveal>
        <p>I&apos;m {me.first}, a full-stack developer from Kerala. I like taking an idea from a rough concept to something people can actually use, and making it work well while it is at it.</p>
        <p>I&apos;ve built and deployed an e-commerce application, and I&apos;m now building a recruitment platform in TypeScript with Clean Architecture. Alongside that I&apos;m exploring how AI fits into real products.</p>
      </div>
    </section>
  );
}
