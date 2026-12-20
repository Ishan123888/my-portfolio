"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Briefcase, Download, Mail, MapPin, X } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./Icons";
import { heroTags, profile } from "../data/portfolio";

const iconBtn = "grid size-11 place-items-center rounded-full border border-line bg-panel text-ink transition-colors hover:border-signal hover:text-signal";

export default function Hero() {
  const [imageOpen, setImageOpen] = useState(false);

  useEffect(() => {
    if (!imageOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => event.key === "Escape" && setImageOpen(false);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [imageOpen]);

  return (
    <section id="home" className="relative overflow-hidden border-b border-line/80">
      <div className="hero-glow pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="grid-dots pointer-events-none absolute right-[7%] top-20 hidden size-32 opacity-60 lg:block" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-40 top-24 hidden h-[30rem] w-[30rem] rounded-full border border-signal/20 lg:block" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-5 pb-16 pt-12 md:grid-cols-[1.35fr_1fr] md:pb-24 md:pt-20">
        <div className="order-2 md:order-1">
          <p className="rise flex w-fit items-center gap-2 rounded-full border border-signal/30 bg-signal/10 px-3 py-1.5 text-sm text-signal shadow-[0_0_24px_rgba(25,230,178,.08)]">
            <span className="blink size-2 rounded-full bg-signal" aria-hidden="true" />
            {profile.status}
          </p>

          <h1 className="mt-6 text-4xl font-bold leading-[1.08] tracking-[-0.035em] md:text-[3.25rem] lg:text-[4rem]">
            {profile.headline.map((line, i) => (
              <span key={line} className={`rise block ${i === 1 ? "text-signal" : ""}`} style={{ animationDelay: `${0.08 * (i + 1)}s` }}>
                {line}
              </span>
            ))}
          </h1>

          <p className="rise mt-6 max-w-xl text-base leading-relaxed text-muted md:text-lg" style={{ animationDelay: ".36s" }}>
            {profile.summary}
          </p>

          <div className="rise mt-8 flex flex-wrap items-center gap-3" style={{ animationDelay: ".44s" }}>
            <a href={profile.cv} download className="inline-flex items-center gap-2 rounded-lg bg-signal px-5 py-3 text-sm font-semibold text-on-signal shadow-[0_0_22px_rgba(25,230,178,.18)] transition-transform hover:-translate-y-0.5 hover:opacity-90">
              <Download size={16} aria-hidden="true" />
              Download CV
            </a>
            <Link href="#contact" className="inline-flex items-center gap-2 rounded-lg border border-signal px-5 py-3 text-sm font-semibold text-signal transition-colors hover:bg-signal hover:text-on-signal">
              <Mail size={16} aria-hidden="true" />
              Contact Me
            </Link>
            <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile" className={iconBtn}>
              <GithubIcon size={18} />
            </a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile" className={iconBtn}>
              <LinkedinIcon size={18} />
            </a>
          </div>

          <ul className="rise mt-6 flex flex-wrap gap-2" style={{ animationDelay: ".52s" }} aria-label="Focus areas">
            {heroTags.map((t) => (
              <li key={t} className="rounded-md border border-line bg-panel px-3 py-1 text-sm text-muted">
                {t}
              </li>
            ))}
          </ul>

          <p className="mt-6 flex items-center gap-2 text-sm text-muted">
            <MapPin size={15} className="text-signal" aria-hidden="true" />
            {profile.location}
          </p>
        </div>

        <div
          className="rise profile-stage relative order-1 mx-auto w-full max-w-[290px] cursor-zoom-in md:order-2 md:max-w-[400px]"
          style={{ animationDelay: ".2s" }}
          role="button"
          tabIndex={0}
          aria-label="Open a larger profile image"
          onClick={() => setImageOpen(true)}
          onKeyDown={(event) => {
            if (event.key === "Enter" || event.key === " ") {
              event.preventDefault();
              setImageOpen(true);
            }
          }}
        >
          <div className="absolute right-0 top-10 z-10 grid-dots size-28 opacity-70" aria-hidden="true" />
          <div className="absolute bottom-20 left-0 size-24 rounded-full border border-signal/30 opacity-70" aria-hidden="true" />
          <div className="absolute inset-x-[8%] bottom-0 top-[3%] overflow-hidden rounded-[3rem] border border-signal/20 bg-transparent">
            <Image src="/profile.png" alt="Portrait of Ishan Ekanayaka" fill priority sizes="(min-width: 768px) 400px, 290px" className="profile-photo object-cover object-top" />
            <div className="profile-shade absolute inset-0" aria-hidden="true" />
          </div>
          <div className="absolute -bottom-1 right-0 flex items-center gap-3 rounded-xl border border-signal/40 bg-[#071a28]/95 px-3.5 py-2.5 shadow-[0_0_28px_rgba(25,230,178,.14)] backdrop-blur md:-right-5">
              <span className="grid size-9 place-items-center rounded-lg bg-signal/15 text-signal">
                <Briefcase size={18} aria-hidden="true" />
              </span>
              <span className="leading-tight">
                <span className="block text-sm font-semibold">{profile.role}</span>
                <span className="block text-xs text-muted">{profile.company}</span>
              </span>
            </div>
          </div>
        </div>
      {imageOpen && (
        <div
          className="fixed inset-0 z-[100] grid place-items-center bg-[#020b12]/90 p-5 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label="Expanded profile image"
          onClick={() => setImageOpen(false)}
        >
          <button
            type="button"
            onClick={() => setImageOpen(false)}
            aria-label="Close expanded profile image"
            className="absolute right-5 top-5 grid size-11 place-items-center rounded-full border border-white/20 bg-white/10 text-white transition-colors hover:border-signal hover:bg-signal hover:text-on-signal"
          >
            <X size={21} />
          </button>
          <div className="relative h-[min(82vh,760px)] w-[min(90vw,560px)] overflow-hidden rounded-3xl border border-signal/50 bg-panel shadow-[0_0_70px_rgba(25,230,178,.22)]" onClick={(event) => event.stopPropagation()}>
            <Image src="/profile.png" alt="Portrait of Ishan Ekanayaka" fill sizes="(min-width: 768px) 560px, 90vw" className="object-cover object-top" priority />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#06131d]/55 via-transparent to-transparent" />
          </div>
        </div>
      )}
    </section>
  );
}
