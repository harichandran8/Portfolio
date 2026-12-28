"use client";
import { useState } from "react";
import { me } from "@/content/portfolio";
import { goTo } from "@/lib/scroll";

const endpoint = process.env.NEXT_PUBLIC_FORM_ENDPOINT;
const fields = [["name", "Name", "text", "name"], ["email", "Email", "email", "email"], ["subject", "Subject", "text", "off"]] as const;
type State = "idle" | "sending" | "sent" | "opened" | "failed";

function gmailComposeHref(to: string, subject?: string, body?: string) {
  const params = new URLSearchParams({ view: "cm", fs: "1", to });
  if (subject) params.set("su", subject);
  if (body) params.set("body", body);
  return `https://mail.google.com/mail/?${params.toString()}`;
}

export default function Contact() {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [state, setState] = useState<State>("idle");

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    const next: Record<string, string> = {};
    if (!data.name?.trim()) next.name = "Enter your name.";
    if (!/^\S+@\S+\.\S+$/.test(data.email ?? "")) next.email = "Enter an email address like name@company.com.";
    if (!data.subject?.trim()) next.subject = "Add a subject.";
    if ((data.message?.trim().length ?? 0) < 10) next.message = "Write at least 10 characters.";
    setErrors(next);
    const bad = Object.keys(next)[0];
    if (bad) { (form.elements.namedItem(bad) as HTMLElement).focus(); return; }

    if (!endpoint) {
      const body = `${data.message}\n\n${data.name}\n${data.email}`;
      window.open(gmailComposeHref(me.email, data.subject, body), "_blank", "noopener,noreferrer");
      setState("opened");
      return;
    }
    setState("sending");
    try {
      const res = await fetch(endpoint, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(data) });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      setState("sent");
    } catch {
      setState("failed");
    }
  }

  const message = {
    idle: endpoint ? "" : "This opens a Gmail draft with your message filled in.",
    sending: "Sending your message.",
    sent: "Message sent. Thank you, I'll reply by email.",
    opened: `Your Gmail draft should be open. If it isn't, write to ${me.email}.`,
    failed: `The message didn't send. Email ${me.email} instead.`,
  }[state];
  const err = (k: string) => errors[k] && <small id={`${k}-err`}>{errors[k]}</small>;
  const aria = (k: string) => ({ "aria-invalid": !!errors[k], "aria-describedby": errors[k] ? `${k}-err` : undefined });

  return (
    <section id="contact" className="contact">
      <p className="quote" data-reveal>I understand the problem first, build for real needs and keep the code maintainable, so ideas become working products.</p>
      <h2 data-reveal>Have an idea?<br />Let&apos;s make it real.</h2>
      <div className="cols">
        <div className="who" data-reveal>
          <p>A project, a technical challenge or a role on your team: I&apos;m glad to hear about it.</p>
          <a className="mail" data-magnetic href={gmailComposeHref(me.email)} target="_blank" rel="noreferrer">{me.email}</a>
          <div className="row">
            <a className="text" href={`tel:${me.phone.replace(/\s/g, "")}`}>{me.phone}</a>
            <a className="text" href={me.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            <a className="text" href={me.github} target="_blank" rel="noreferrer">GitHub</a>
            {me.leetcode && <a className="text" href={me.leetcode} target="_blank" rel="noreferrer">LeetCode</a>}
            {me.resume && <a className="text" href={me.resume} download>Download resume</a>}
          </div>
        </div>
        <form onSubmit={submit} noValidate data-reveal>
          {fields.map(([k, label, type, auto]) => (
            <label key={k}>{label}<input name={k} type={type} autoComplete={auto} {...aria(k)} />{err(k)}</label>
          ))}
          <label>Message<textarea name="message" rows={4} {...aria("message")} />{err("message")}</label>
          <button className="pill solid" data-magnetic disabled={state === "sending"}>{endpoint ? "Send message" : "Write the email"}</button>
          <p role="status">{message}</p>
        </form>
      </div>
      <footer>
        <p>{me.name}, {me.role}</p>
        <p>Built with curiosity. Powered by code.</p>
        <p suppressHydrationWarning>© {new Date().getFullYear()}</p>
        <button className="text" onClick={() => goTo("home")}>Back to top</button>
      </footer>
    </section>
  );
}
