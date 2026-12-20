"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";
import { navLinks, profile } from "../data/portfolio";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  const [imageOpen, setImageOpen] = useState(false);

  useEffect(() => {
    const sections = navLinks.map((l) => document.getElementById(l.id)).filter((el): el is HTMLElement => !!el);
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: [0, 0.25, 0.5, 1] },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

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
    <header className="nav-glow sticky top-0 z-50 border-b border-line bg-paper/75 backdrop-blur-xl">
      <nav aria-label="Primary" className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <div className="flex items-center gap-2.5 font-semibold tracking-tight">
          <button
            type="button"
            onClick={() => setImageOpen(true)}
            aria-label="Open a larger profile image"
            className="relative size-9 cursor-zoom-in overflow-hidden rounded-full border border-signal/70 bg-panel shadow-[0_0_14px_rgba(25,230,178,.28)]"
          >
            <Image src="/profile.png" alt="" fill sizes="36px" className="object-cover object-top" />
          </button>
          <Link href="#home">{profile.name}</Link>
        </div>
        <div className="flex items-center gap-1 text-sm">
          {navLinks.map((l) => (
            <Link
              key={l.id}
              href={`#${l.id}`}
              aria-current={active === l.id ? "true" : undefined}
              className={`relative hidden px-3 py-2 transition-colors lg:block ${active === l.id ? "text-signal" : "text-muted hover:text-ink"}`}
            >
              {l.label}
              {active === l.id && <span className="absolute inset-x-3 -bottom-[13px] h-0.5 bg-signal" aria-hidden="true" />}
            </Link>
          ))}
          <ThemeToggle />
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen(!open)}
            className="grid size-9 place-items-center rounded-md text-ink lg:hidden"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>
      {open && (
        <div id="mobile-menu" className="border-t border-line bg-paper px-5 py-2 lg:hidden">
          {navLinks.map((l) => (
            <Link
              key={l.id}
              href={`#${l.id}`}
              onClick={() => setOpen(false)}
              className={`block rounded-md px-2 py-3 text-base ${active === l.id ? "text-signal" : ""}`}
            >
              {l.label}
            </Link>
          ))}
        </div>
      )}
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
    </header>
  );
}
