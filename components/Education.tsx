import { ArrowUpRight, Award, GraduationCap } from "lucide-react";
import Reveal from "./Reveal";
import { activities, certifications, education } from "../data/portfolio";

const chip = "rounded-md border border-line bg-paper px-2.5 py-1 text-sm text-muted";

export default function Education() {
  return (
    <div className="grid gap-5 lg:grid-cols-[1fr_1.1fr]">
      <Reveal>
        <div className="card-3d h-full rounded-xl border border-line bg-panel/80 p-6">
          <div className="flex items-center gap-3">
            <span className="grid size-10 place-items-center rounded-lg bg-signal/15 text-signal">
              <GraduationCap size={20} aria-hidden="true" />
            </span>
            <h3 className="font-semibold">Education</h3>
          </div>
          <p className="mt-4 font-medium">
            {education.degree} – {education.school}
          </p>
          <p className="mt-1 text-sm text-muted">{education.period}</p>
          <p className="mt-5 text-sm font-medium">Relevant coursework</p>
          <ul className="mt-2 flex flex-wrap gap-2">
            {education.coursework.map((c) => (
              <li key={c} className={chip}>
                {c}
              </li>
            ))}
          </ul>
          <div className="mt-5 border-t border-line pt-4">
            <p className="font-medium">{education.alevel}</p>
            <p className="mt-1 text-sm text-muted">{education.alevelSubjects}</p>
          </div>
          <p className="mt-5 text-sm font-medium">Leadership and activities</p>
          <p className="mt-1 text-sm text-muted">{activities.join(" · ")}</p>
        </div>
      </Reveal>

      <Reveal delay={80}>
        <div className="card-3d h-full rounded-xl border border-line bg-panel/80 p-6">
          <div className="flex items-center gap-3">
            <span className="grid size-10 place-items-center rounded-lg bg-signal/15 text-signal">
              <Award size={20} aria-hidden="true" />
            </span>
            <h3 className="font-semibold">Certifications</h3>
          </div>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {certifications.map((c) => (
              <li key={c.title} className="flex flex-col rounded-lg border border-line bg-paper p-3.5">
                <span className="text-sm font-medium leading-snug">{c.title}</span>
                <span className="mt-1 flex-1 text-xs text-muted">{c.issuer}</span>
                {c.url && (
                  <a href={c.url} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-signal hover:underline">
                    View Certificate <ArrowUpRight size={12} aria-hidden="true" />
                  </a>
                )}
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </div>
  );
}
