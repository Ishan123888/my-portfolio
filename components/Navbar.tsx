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

  return (
    <header className="nav-glow sticky top-0 z-50 border-b border-line bg-paper/75 backdrop-blur-xl">
      <nav aria-label="Primary" className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <Link href="#home" className="flex items-center gap-2.5 font-semibold tracking-tight">
          <span className="relative size-9 overflow-hidden rounded-full border border-signal/70 bg-panel shadow-[0_0_14px_rgba(25,230,178,.28)]" aria-hidden="true">
            <Image src="/profile.png" alt="" fill sizes="36px" className="object-cover object-top" />
          </span>
          {profile.name}
        </Link>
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
    </header>
  );
}
