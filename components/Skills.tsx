import { BarChart3, Box, Cloud, Code2, Database, ShieldCheck, type LucideIcon } from "lucide-react";
import Reveal from "./Reveal";
import { skills } from "../data/portfolio";

const icons: Record<(typeof skills)[number]["icon"], LucideIcon> = {
  code: Code2,
  box: Box,
  cloud: Cloud,
  shield: ShieldCheck,
  chart: BarChart3,
  database: Database,
};

export default function Skills() {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {skills.map((g, i) => {
        const Icon = icons[g.icon];
        return (
          <li key={g.group}>
            <Reveal delay={(i % 3) * 70} className="h-full">
              <div className="card-3d h-full rounded-xl border border-line bg-panel/80 p-5">
                <div className="flex items-center gap-3">
                  <span className="grid size-10 place-items-center rounded-lg bg-signal/15 text-signal">
                    <Icon size={20} aria-hidden="true" />
                  </span>
                  <h3 className="font-semibold">{g.group}</h3>
                </div>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {g.items.map((s) => (
                    <li key={s} className="rounded-md border border-line bg-paper px-2.5 py-1 text-sm text-muted">
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </li>
        );
      })}
    </ul>
  );
}
