import { ArrowUpRight } from "lucide-react";
import { GitHubIcon } from "./Icons";
import type { Project } from "@/data/projects";
import { StatusBadge } from "./StatusBadge";
import { TechBadge } from "./TechBadge";

const linkClass =
  "inline-flex items-center gap-1.5 font-mono text-xs text-ink transition-colors hover:text-primary";

/** Una "hoja" del folder: problema, arquitectura, stack y enlaces. */
export function ProjectCard({ project }: { project: Project }) {
  const hasLinks = project.demoUrl || project.repoUrl;

  return (
    <article className="card card-hover flex h-full flex-col p-5">
      <div className="flex items-start justify-between gap-3">
        <span className="font-mono text-xs text-muted">
          /{project.slug} · {project.date}
        </span>
        <StatusBadge status={project.status} />
      </div>

      <h3 className="mt-3 text-lg font-semibold leading-snug">{project.title}</h3>

      <dl className="mt-4 flex-1 space-y-4 text-sm">
        <div>
          <dt className="font-mono text-[11px] uppercase tracking-widest text-primary">
            Problema
          </dt>
          <dd className="mt-1 leading-relaxed text-ink/80">{project.problem}</dd>
        </div>
        <div>
          <dt className="font-mono text-[11px] uppercase tracking-widest text-primary">
            Arquitectura
          </dt>
          <dd className="mt-1 leading-relaxed text-ink/80">
            {project.architecture}
          </dd>
        </div>
      </dl>

      <ul className="mt-5 flex flex-wrap gap-1.5">
        {project.stack.map((tech) => (
          <li key={tech}>
            <TechBadge label={tech} />
          </li>
        ))}
      </ul>

      <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-line pt-4">
        {project.demoUrl ? (
          <a
            href={project.demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={linkClass}
          >
            <ArrowUpRight className="size-3.5" aria-hidden />
            Ver demo
          </a>
        ) : null}
        {project.repoUrl ? (
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={linkClass}
          >
            <GitHubIcon className="size-3.5" />
            Repositorio
          </a>
        ) : null}
        {!hasLinks ? (
          <span className="font-mono text-xs text-muted">
            Demo y repositorio próximamente
          </span>
        ) : null}
      </div>
    </article>
  );
}
