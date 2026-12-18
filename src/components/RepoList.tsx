"use client";

import { githubUrl, profile } from "@/data/profile";
import { useGithubRepos } from "@/lib/useGithubRepos";
import { GitHubIcon } from "./Icons";
import { RepoCard } from "./RepoCard";

/** Repositorios públicos: API de GitHub en vivo con respaldo estático. */
export function RepoList() {
  const { repos, source, loading } = useGithubRepos();

  const sourceLabel = loading
    ? "Sincronizando con la API de GitHub…"
    : source === "api"
      ? "En vivo desde la API de GitHub"
      : "Copia local: la API de GitHub no respondió o alcanzó su límite";
  const dotClass = loading
    ? "bg-muted animate-pulse"
    : source === "api"
      ? "bg-accent-bright"
      : "bg-amber-400";

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="flex items-center gap-2 font-mono text-xs text-muted" aria-live="polite">
          <span className={`size-2 shrink-0 rounded-full ${dotClass}`} aria-hidden />
          {sourceLabel}
        </p>
        <a
          href={githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 font-mono text-xs text-ink transition-colors hover:text-primary"
        >
          <GitHubIcon className="size-4" />@{profile.githubUsername}
        </a>
      </div>

      {repos.length === 0 ? (
        <p className="rounded-xl border border-dashed border-zinc-800 px-4 py-8 text-center text-sm text-muted">
          Todavía no hay repositorios públicos para mostrar.
        </p>
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {repos.map((repo) => (
            <li key={repo.id}>
              <RepoCard repo={repo} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
