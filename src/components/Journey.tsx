import { journey } from "@/content/portfolio";

export default function Journey() {
  return (
    <section id="journey" className="journey">
      <h2 className="title" data-reveal>The journey so far</h2>
      <div className="track" tabIndex={0} aria-label="Timeline">
        {journey.map((j) => (
          <article className="step" key={j.title}>
            <time>{j.when}</time>
            <h3>{j.title}</h3>
            <p>{j.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
