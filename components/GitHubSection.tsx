"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Loader2, Star } from "lucide-react";
import { GithubIcon } from "./Icons";
import { profile } from "../data/portfolio";

type Repo = { id: number; name: string; html_url: string; description: string | null; language: string | null; stargazers_count: number; fork: boolean; pushed_at: string };
type User = { public_repos: number; followers: number; name: string | null; bio: string | null };

type State = { status: "loading" } | { status: "error" } | { status: "ready"; user: User; repos: Repo[] };

export default function GitHubSection() {
  const [state, setState] = useState<State>({ status: "loading" });
  const [graphFailed, setGraphFailed] = useState(false);

  useEffect(() => {
    const ctrl = new AbortController();
    const api = `https://api.github.com/users/${profile.githubUser}`;
    Promise.all([
      fetch(api, { signal: ctrl.signal }).then((r) => (r.ok ? (r.json() as Promise<User>) : Promise.reject(new Error(String(r.status))))),
      fetch(`${api}/repos?per_page=100&sort=pushed`, { signal: ctrl.signal }).then((r) => (r.ok ? (r.json() as Promise<Repo[]>) : Promise.reject(new Error(String(r.status))))),
    ])
      .then(([user, all]) => {
        const repos = all.filter((r) => !r.fork).sort((a, b) => +new Date(b.pushed_at) - +new Date(a.pushed_at)).slice(0, 6);
        setState({ status: "ready", user, repos });
      })
      .catch((e: unknown) => {
        if (!(e instanceof DOMException && e.name === "AbortError")) setState({ status: "error" });
      });
    return () => ctrl.abort();
  }, []);

  return (
    <div className="card-3d rounded-xl border border-line bg-panel/75 p-5 shadow-[0_10px_35px_rgba(0,0,0,.12)] md:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="grid size-11 place-items-center rounded-full bg-signal/15 text-signal">
            <GithubIcon size={22} />
          </span>
          <div className="leading-tight">
            <p className="font-semibold">{profile.githubUser}</p>
            <p className="text-sm text-muted">{state.status === "ready" ? `${state.user.public_repos} public repositories · ${state.user.followers} followers` : "Open source and project work"}</p>
          </div>
        </div>
        <a href={profile.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-sm font-medium text-signal hover:underline">
          View Profile <ArrowUpRight size={14} aria-hidden="true" />
        </a>
      </div>

      <div aria-live="polite" className="mt-5">
        {state.status === "loading" && (
          <p className="flex items-center gap-2 text-sm text-muted">
            <Loader2 size={16} className="spin" aria-hidden="true" />
            Loading repositories…
          </p>
        )}
        {state.status === "error" && (
          <p className="text-sm text-muted">
            Couldn&apos;t load repositories from GitHub right now. You can browse them{" "}
            <a href={`${profile.github}?tab=repositories`} target="_blank" rel="noopener noreferrer" className="text-signal underline underline-offset-4">
              on GitHub
            </a>
            .
          </p>
        )}
        {state.status === "ready" && state.repos.length === 0 && <p className="text-sm text-muted">No public repositories to show yet.</p>}
        {state.status === "ready" && state.repos.length > 0 && (
          <ul className="grid gap-3 sm:grid-cols-2">
            {state.repos.map((r) => (
              <li key={r.id}>
                <a href={r.html_url} target="_blank" rel="noopener noreferrer" className="block h-full rounded-lg border border-line bg-paper p-3.5 transition-colors hover:border-signal">
                  <span className="flex items-center justify-between gap-2">
                    <span className="truncate text-sm font-semibold">{r.name}</span>
                    {r.stargazers_count > 0 && (
                      <span className="flex shrink-0 items-center gap-1 text-xs text-muted">
                        <Star size={12} aria-hidden="true" />
                        {r.stargazers_count}
                      </span>
                    )}
                  </span>
                  <span className="mt-1 line-clamp-2 block text-xs leading-relaxed text-muted">{r.description ?? "No description provided."}</span>
                  {r.language && (
                    <span className="mt-2 flex items-center gap-1.5 text-xs text-muted">
                      <span className="size-2 rounded-full bg-signal" aria-hidden="true" />
                      {r.language}
                    </span>
                  )}
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>

      {!graphFailed && (
        <div className="mt-5 overflow-x-auto">
          <p className="mb-2 text-xs text-muted">Contribution graph</p>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`https://ghchart.rshah.org/2fe0a5/${profile.githubUser}`}
            alt={`GitHub contribution graph for ${profile.githubUser}`}
            width={720}
            height={112}
            loading="lazy"
            onError={() => setGraphFailed(true)}
            className="min-w-[560px] max-w-full"
          />
        </div>
      )}
    </div>
  );
}
