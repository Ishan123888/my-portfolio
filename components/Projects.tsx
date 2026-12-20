"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Cloud, Cpu, Heart, Network, ShieldCheck, ShoppingBag, Users, Workflow, X, type LucideIcon } from "lucide-react";
import { GithubIcon } from "./Icons";
import Reveal from "./Reveal";
import { profile, projects, type Project } from "../data/portfolio";

const icons: Record<Project["icon"], LucideIcon> = {
  cloud: Cloud,
  network: Network,
  shield: ShieldCheck,
  heart: Heart,
  shop: ShoppingBag,
  users: Users,
  workflow: Workflow,
  iot: Cpu,
};

const visualNames: Record<Project["icon"], string> = {
  workflow: "PIPELINE / RUN 042",
  cloud: "ERP / OPERATIONS",
  network: "CAMPUS / SERVICES",
  shield: "FLOWLOG / LIVE",
  heart: "MEDICURA / CARE",
  shop: "STORE / INVENTORY",
  users: "EMPLOYEE / ADMIN",
  iot: "PARKING / IOT",
};

function Thumb({ icon, large }: { icon: Project["icon"]; large?: boolean }) {
  const Icon = icons[icon];
  return (
    <div className={`project-thumb project-thumb-${icon} grid-dots relative overflow-hidden rounded-lg border border-line bg-paper ${large ? "h-40" : "h-32"}`} aria-hidden="true">
      <div className="project-thumb-glow absolute inset-0" />
      <div className="project-window absolute inset-[12%] rounded-md border border-signal/30 bg-[#071a28]/85 p-2 shadow-[0_0_18px_rgba(25,230,178,.12)]">
        <div className="flex items-center justify-between border-b border-signal/15 pb-1.5">
          <span className="flex gap-1"><i className="size-1.5 rounded-full bg-signal" /><i className="size-1.5 rounded-full bg-signal/40" /><i className="size-1.5 rounded-full bg-signal/20" /></span>
          <span className="text-[6px] tracking-[.16em] text-signal/80">{visualNames[icon]}</span>
        </div>
        <div className="mt-2 grid grid-cols-[1.1fr_.9fr] gap-1.5">
          <div className="space-y-1 rounded-sm border border-signal/15 p-1.5">
            <span className="block h-1 w-2/3 rounded bg-signal/70" />
            <span className="block h-1 w-full rounded bg-signal/20" />
            <span className="block h-1 w-4/5 rounded bg-signal/30" />
            <span className="block h-1 w-1/2 rounded bg-signal/50" />
            <div className="mt-2 flex items-end gap-1"><i className="h-3 w-1.5 rounded-t bg-signal/40" /><i className="h-5 w-1.5 rounded-t bg-signal/70" /><i className="h-4 w-1.5 rounded-t bg-signal/50" /><i className="h-7 w-1.5 rounded-t bg-signal" /></div>
          </div>
          <div className="flex items-center justify-center rounded-sm border border-signal/15">
            <Icon size={large ? 42 : 34} className="text-signal drop-shadow-[0_0_10px_var(--signal)]" strokeWidth={1.5} />
          </div>
        </div>
        <div className="mt-1.5 flex gap-1"><span className="h-1 flex-1 rounded bg-signal/40" /><span className="h-1 w-1/4 rounded bg-signal/20" /></div>
      </div>
    </div>
  );
}

const linkCls = "inline-flex items-center gap-1 text-sm text-muted transition-colors hover:text-signal";

function Modal({ project, onClose }: { project: Project | null; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (project && !d.open) d.showModal();
    if (!project && d.open) d.close();
  }, [project]);

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
      aria-labelledby="project-title"
      className="m-auto w-[min(92vw,640px)] rounded-2xl border border-line bg-panel p-0 text-ink backdrop:bg-black/60 backdrop:backdrop-blur-sm"
    >
      {project && (
        <div className="p-6 md:p-8">
          <div className="flex items-start justify-between gap-4">
            <div>
              <span className="rounded-full bg-signal/15 px-2.5 py-0.5 text-xs font-medium text-signal">{project.tag}</span>
              <h3 id="project-title" className="mt-3 text-xl font-semibold">
                {project.name}
              </h3>
            </div>
            <button type="button" onClick={onClose} aria-label="Close details" className="grid size-9 shrink-0 place-items-center rounded-md border border-line text-muted hover:text-ink">
              <X size={18} />
            </button>
          </div>

          <p className="mt-4 leading-relaxed text-muted">{project.text}</p>

          {project.contribution && (
            <div className="mt-5">
              <h4 className="text-sm font-semibold">My contribution</h4>
              <p className="mt-1 text-sm text-muted">{project.contribution}</p>
            </div>
          )}

          <div className="mt-5">
            <h4 className="text-sm font-semibold">Key features</h4>
            <ul className="mt-2 space-y-1.5 text-sm text-muted">
              {project.features.map((f) => (
                <li key={f} className="flex gap-2.5">
                  <span className="mt-2 size-1.5 shrink-0 rounded-full bg-signal" aria-hidden="true" />
                  {f}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-5 flex flex-wrap gap-2">
            {project.stack.map((s) => (
              <span key={s} className="rounded-md border border-line bg-paper px-2.5 py-1 text-xs text-muted">
                {s}
              </span>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            {project.demo && (
              <a href={project.demo} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-lg bg-signal px-4 py-2.5 text-sm font-semibold text-on-signal">
                Live demo <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            )}
            <a
              href={project.github ?? `${profile.github}?tab=repositories`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-line px-4 py-2.5 text-sm font-semibold transition-colors hover:border-signal hover:text-signal"
            >
              <GithubIcon size={15} />
              {project.github ? "Source on GitHub" : "Browse my GitHub"}
            </a>
          </div>
        </div>
      )}
    </dialog>
  );
}

export default function Projects() {
  const [selected, setSelected] = useState<Project | null>(null);

  return (
    <>
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((p, i) => (
          <li key={p.name}>
            <Reveal delay={(i % 3) * 70} className="h-full">
              <article className="group flex h-full flex-col rounded-xl border border-line bg-panel/75 p-4 shadow-[0_10px_35px_rgba(0,0,0,.12)] transition-all hover:-translate-y-1 hover:border-signal hover:shadow-[0_12px_36px_rgba(25,230,178,.12)]">
                <Thumb icon={p.icon} />
                <div className="mt-4 flex items-start justify-between gap-3">
                  <h3 className="font-semibold leading-snug">{p.name}</h3>
                  <span className="shrink-0 rounded-full bg-signal/15 px-2 py-0.5 text-xs font-medium text-signal">{p.tag}</span>
                </div>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{p.text}</p>
                <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Technologies">
                  {p.stack.slice(0, 4).map((s) => (
                    <li key={s} className="rounded-md bg-paper px-2 py-0.5 text-xs text-muted">
                      {s}
                    </li>
                  ))}
                  {p.stack.length > 4 && <li className="rounded-md bg-paper px-2 py-0.5 text-xs text-muted">+{p.stack.length - 4}</li>}
                </ul>
                <div className="mt-4 flex items-center justify-between gap-3 border-t border-line pt-3">
                  <button type="button" onClick={() => setSelected(p)} className="text-sm font-medium text-signal hover:underline" aria-label={`View details of ${p.name}`}>
                    View Details
                  </button>
                  <div className="flex gap-3">
                    {p.demo && (
                      <a href={p.demo} target="_blank" rel="noopener noreferrer" className={linkCls} aria-label={`Live demo of ${p.name}`}>
                        Live Demo <ArrowUpRight size={14} aria-hidden="true" />
                      </a>
                    )}
                    {p.github && (
                      <a href={p.github} target="_blank" rel="noopener noreferrer" className={linkCls} aria-label={`${p.name} on GitHub`}>
                        GitHub <ArrowUpRight size={14} aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            </Reveal>
          </li>
        ))}
      </ul>
      <Modal project={selected} onClose={() => setSelected(null)} />
    </>
  );
}
