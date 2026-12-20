import { Award, Settings, ShieldCheck, Smartphone } from "lucide-react";
import Section from "./Section";
import Reveal from "./Reveal";
import { about, impact } from "../data/portfolio";

const icons = { shield: ShieldCheck, settings: Settings, phone: Smartphone, award: Award };

export default function About() {
  return (
    <Section id="about" title="About Me">
      <div className="grid gap-10 md:grid-cols-[1.2fr_1fr] md:items-start">
        <Reveal>
          <h3 className="text-xl font-semibold leading-snug md:text-2xl">Developer with a DevOps and cloud mindset</h3>
          <div className="mt-4 space-y-4 leading-relaxed text-muted">
            {about.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </Reveal>
        <ul className="grid grid-cols-2 gap-3">
          {impact.map((i, idx) => {
            const Icon = icons[i.icon];
            return (
              <li key={i.label}>
                <Reveal delay={idx * 70} className="h-full">
                  <div className="card-3d h-full rounded-xl border border-line bg-panel/80 p-4">
                    <Icon size={22} className="text-signal" aria-hidden="true" />
                    <span className="mt-3 block text-3xl font-semibold">{i.value}</span>
                    <span className="mt-1 block text-sm leading-snug text-muted">{i.label}</span>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </Section>
  );
}
