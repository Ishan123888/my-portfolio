"use client";

import { useState } from "react";
import { Download } from "lucide-react";
import { roles } from "../data/portfolio";

export default function RoleView() {
  const [id, setId] = useState<string>(roles[0].id);
  const r = roles.find((x) => x.id === id) ?? roles[0];

  return (
    <div>
      <div role="tablist" aria-label="Role" className="flex flex-wrap gap-2">
        {roles.map((x) => (
          <button
            key={x.id}
            role="tab"
            aria-selected={x.id === id}
            onClick={() => setId(x.id)}
            className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors ${x.id === id ? "border-ink bg-ink text-paper" : "border-line bg-panel text-muted hover:text-ink"}`}
          >
            {x.label}
          </button>
        ))}
      </div>

      <div role="tabpanel" className="mt-6 rounded-xl border border-line bg-panel p-6 md:p-8">
        <h3 className="text-xl font-semibold">{r.title}</h3>
        <p className="mt-2 max-w-2xl text-muted">{r.pitch}</p>
        <ul className="mt-6 space-y-3">
          {r.points.map((p) => (
            <li key={p} className="flex gap-3">
              <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-signal" />
              {p}
            </li>
          ))}
        </ul>
        <div className="mt-6 flex flex-wrap gap-2">
          {r.skills.map((s) => (
            <span key={s} className="rounded-md bg-paper px-2.5 py-1 text-sm text-muted">{s}</span>
          ))}
        </div>
        <a href={r.cv} download className="mt-8 inline-flex items-center gap-2 rounded-md bg-signal px-5 py-3 text-sm font-medium text-paper">
          <Download size={16} />
          Download {r.label} CV
        </a>
      </div>
    </div>
  );
}
