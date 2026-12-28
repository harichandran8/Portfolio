"use client";
import { useState } from "react";
import { toolkit } from "@/content/portfolio";

export default function Toolkit() {
  const [note, setNote] = useState<[string, string]>(["React", "R&PMS and the user management app"]);
  return (
    <section id="expertise" className="toolkit">
      <h2 className="title" data-reveal>My digital toolkit</h2>
      <p className="sub">Tools I have used. Pick one to see where.</p>
      <p className="note" aria-live="polite"><b>{note[0]}</b>{note[1]}</p>
      {toolkit.map((g) => (
        <div className="group" key={g.group} data-reveal>
          <h3>{g.group}</h3>
          <ul>
            {g.items.map((it) => (
              <li key={it[0]}>
                <button aria-pressed={note[0] === it[0]} onClick={() => setNote(it)} onPointerEnter={() => setNote(it)} onFocus={() => setNote(it)}>{it[0]}</button>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
}
