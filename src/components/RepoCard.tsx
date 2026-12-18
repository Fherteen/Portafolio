import { ArrowUpRight, GitFork, Star } from "lucide-react";
import type { Repo } from "@/data/repos";
import { languageColor } from "@/lib/github";

/** Tarjeta de un repositorio público de GitHub. */
export function RepoCard({ repo }: { repo: Repo }) {
  return (
    <a
      href={repo.url}
      target="_blank"
      rel="noopener noreferrer"
      className="card card-hover group flex h-full flex-col p-5"
    >
      <div className="flex items-start justify-between gap-3">
        <h3 className="min-w-0 break-words font-mono text-sm font-semibold text-ink group-hover:text-primary">
          {repo.name}
        </h3>
        <ArrowUpRight
          className="size-4 shrink-0 text-muted transition-colors group-hover:text-primary"
          aria-hidden
        />
      </div>

      <p className="mt-2 flex-1 text-sm leading-relaxed text-ink/70">
        {repo.description ?? (
          <span className="text-muted">Sin descripción.</span>
        )}
      </p>

      <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-line pt-3 font-mono text-[11px] text-muted">
        <span className="inline-flex items-center gap-1.5">
          <span
            className="size-2.5 rounded-full"
            style={{ backgroundColor: languageColor(repo.language) }}
            aria-hidden
          />
          {repo.language ?? "Sin lenguaje"}
        </span>
        <span className="inline-flex items-center gap-1" title="Estrellas">
          <Star className="size-3.5" aria-hidden />
          {repo.stars}
          <span className="sr-only">estrellas</span>
        </span>
        <span className="inline-flex items-center gap-1" title="Forks">
          <GitFork className="size-3.5" aria-hidden />
          {repo.forks}
          <span className="sr-only">forks</span>
        </span>
        <time dateTime={repo.updatedAt} className="ml-auto">
          act. {repo.updatedAt.slice(0, 10)}
        </time>
      </div>
    </a>
  );
}
