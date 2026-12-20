"use client";

import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { Loader2, Mail, Phone, Send } from "lucide-react";
import { GithubIcon, LinkedinIcon, WhatsappIcon } from "./Icons";
import { emailjs as cfg, profile } from "../data/portfolio";

const field = "w-full rounded-lg border border-line bg-panel px-3.5 py-3 text-sm outline-none transition-colors placeholder:text-muted/70 focus:border-signal aria-[invalid=true]:border-red-500";

const channels = [
  { label: "Email", href: `mailto:${profile.email}`, text: profile.email, Icon: Mail },
  { label: "LinkedIn", href: profile.linkedin, text: "linkedin.com/in/ishan-ekanayaka", Icon: LinkedinIcon },
  { label: "GitHub", href: profile.github, text: "github.com/Ishan123888", Icon: GithubIcon },
  { label: "WhatsApp", href: profile.whatsapp, text: profile.phone, Icon: WhatsappIcon },
];

type Errors = Partial<Record<"name" | "email" | "subject" | "message", string>>;

function validate(f: FormData): Errors {
  const e: Errors = {};
  const get = (k: string) => String(f.get(k) ?? "").trim();
  if (get("from_name").length < 2) e.name = "Please enter your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(get("reply_to"))) e.email = "Please enter a valid email address.";
  if (get("subject").length < 3) e.subject = "Please add a short subject.";
  if (get("message").length < 10) e.message = "Message should be at least 10 characters.";
  return e;
}

export default function Contact() {
  const ref = useRef<HTMLFormElement>(null);
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [errors, setErrors] = useState<Errors>({});
  const [mailtoHref, setMailtoHref] = useState("");

  async function send(ev: React.FormEvent) {
    ev.preventDefault();
    const form = ref.current;
    if (!form) return;
    const data = new FormData(form);
    const name = String(data.get("from_name") ?? "").trim();
    const email = String(data.get("reply_to") ?? "").trim();
    const subject = String(data.get("subject") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    const phone = String(data.get("contact_number") ?? "").trim();
    setMailtoHref(
      `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
        `From: ${name} <${email}>${phone ? `\nPhone: ${phone}` : ""}\n\n${message}`
      )}`
    );
    if (data.get("company")) return; // honeypot
    const found = validate(data);
    setErrors(found);
    if (Object.keys(found).length) {
      setState("idle");
      setMailtoHref("");
      return;
    }
    if (!cfg.serviceId || !cfg.templateId || !cfg.publicKey) {
      setState("error");
      return;
    }
    setState("sending");
    try {
      await emailjs.sendForm(cfg.serviceId, cfg.templateId, form, {
        publicKey: cfg.publicKey,
      });
      setState("sent");
      setMailtoHref("");
      form.reset();
    } catch {
      setState("error");
    }
  }

  const err = (k: keyof Errors) => (errors[k] ? <p id={`err-${k}`} className="mt-1 text-xs text-red-500">{errors[k]}</p> : null);
  const aria = (k: keyof Errors) => ({ "aria-invalid": errors[k] ? true : undefined, "aria-describedby": errors[k] ? `err-${k}` : undefined }) as const;

  return (
    <div className="grid gap-10 md:grid-cols-[1fr_1.1fr]">
      <div>
        <p className="text-muted">Hiring, or have something to build? Let&apos;s talk. Email is the fastest way to reach me.</p>
        <ul className="mt-6 space-y-4">
          {channels.map(({ label, href, text, Icon }) => (
            <li key={label}>
              <a href={href} {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="group flex items-center gap-4">
                <span className="grid size-10 place-items-center rounded-lg border border-line bg-panel text-signal transition-colors group-hover:border-signal">
                  <Icon size={18} />
                </span>
                <span className="leading-tight">
                  <span className="block text-xs text-muted">{label}</span>
                  <span className="block text-sm group-hover:underline">{text}</span>
                </span>
              </a>
            </li>
          ))}
          <li className="flex items-center gap-4 text-sm text-muted">
            <span className="grid size-10 place-items-center rounded-lg border border-line bg-panel text-signal">
              <Phone size={18} aria-hidden="true" />
            </span>
            {profile.phone}
          </li>
        </ul>
      </div>

      <form ref={ref} onSubmit={send} noValidate className="card-3d space-y-3 rounded-xl border border-line bg-panel/80 p-5 md:p-6">
        <input name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
        <div>
          <input name="from_name" placeholder="Name" aria-label="Name" autoComplete="name" className={field} {...aria("name")} />
          {err("name")}
        </div>
        <div>
          <input name="reply_to" type="email" placeholder="Email" aria-label="Email" autoComplete="email" className={field} {...aria("email")} />
          {err("email")}
        </div>
        <input name="contact_number" type="tel" placeholder="Phone (optional)" aria-label="Phone (optional)" autoComplete="tel" className={field} />
        <div>
          <input name="subject" placeholder="Subject" aria-label="Subject" className={field} {...aria("subject")} />
          {err("subject")}
        </div>
        <div>
          <textarea name="message" rows={5} placeholder="Message" aria-label="Message" className={field} {...aria("message")} />
          {err("message")}
        </div>
        <button disabled={state === "sending"} className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-signal px-5 py-3 text-sm font-semibold text-on-signal transition-opacity hover:opacity-90 disabled:opacity-60">
          {state === "sending" ? (
            <>
              <Loader2 size={16} className="spin" aria-hidden="true" /> Sending…
            </>
          ) : (
            <>
              Send Message <Send size={16} aria-hidden="true" />
            </>
          )}
        </button>
        <p role="status" aria-live="polite" className={`text-sm ${state === "error" ? "text-red-500" : "text-signal"}`}>
          {state === "sent" && "Message sent. I'll reply soon."}
          {state === "error" && (
            <>
              Couldn&apos;t send through the form.{" "}
              {mailtoHref ? (
                <a href={mailtoHref} className="underline underline-offset-2">
                  Open in your email app
                </a>
              ) : (
                <a href={`mailto:${profile.email}`} className="underline underline-offset-2">
                  Email me directly
                </a>
              )}
              .
            </>
          )}
        </p>
      </form>
    </div>
  );
}
