import { CheckCircle2 } from "lucide-react";
import Section from "./Section";
import Reveal from "./Reveal";
import { experience } from "../data/portfolio";

export default function Experience() {
  return (
    <Section id="experience" title="Professional Experience">
      <div className="grid gap-8 md:grid-cols-[minmax(0,320px)_1fr]">
        <Reveal>
          <h3 className="text-lg font-semibold">{experience.org}</h3>
          <ol className="relative mt-5 space-y-6 border-l border-line pl-6">
            {experience.roles.map((r) => (
              <li key={r.title} className="relative">
                <span
                  className={`absolute -left-[31px] top-1.5 size-3 rounded-full border-2 ${r.current ? "border-signal bg-signal" : "border-signal bg-paper"}`}
                  aria-hidden="true"
                />
                <p className="font-medium">{r.title}</p>
                <p className="text-sm text-muted">{r.period}</p>
                {r.current && <span className="mt-1 inline-block rounded-full bg-signal/15 px-2 py-0.5 text-xs font-medium text-signal">Current</span>}
              </li>
            ))}
          </ol>
        </Reveal>
        <Reveal delay={80}>
          <ul className="card-3d space-y-3 rounded-xl border border-line bg-panel/80 p-5 md:p-6">
            {experience.points.map((p) => (
              <li key={p} className="flex gap-3 text-sm leading-relaxed md:text-base">
                <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-signal" aria-hidden="true" />
                {p}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </Section>
  );
}
