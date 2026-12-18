import { MapPin } from "lucide-react";
import { githubUrl, profile } from "@/data/profile";
import { GitHubIcon, LinkedInIcon, MailIcon } from "./Icons";
import { StatusPill } from "./StatusPill";

const linkClass =
  "inline-flex items-center justify-center gap-2 rounded-md border border-zinc-800 px-3.5 py-2 text-sm transition-colors hover:border-primary/60";

/** Ficha de identidad que encabeza el panel de la ficha técnica. */
export function Header() {
  return (
    <header className="card relative overflow-hidden">
      <div className="violet-glow pointer-events-none absolute inset-0 opacity-60" aria-hidden />

      <div className="relative flex items-center justify-between gap-3 border-b border-line px-4 py-2.5 font-mono text-xs text-muted sm:px-6">
        <span className="truncate">
          <span className="text-primary">~</span>/ficha-tecnica
        </span>
        <span className="shrink-0">{profile.version}</span>
      </div>

      <div className="relative grid gap-6 p-5 sm:p-6 lg:grid-cols-[1.6fr_1fr]">
        <div>
          <StatusPill />
          <h1 className="mt-4 text-2xl font-semibold tracking-tight text-balance sm:text-3xl">
            {profile.name}
          </h1>
          <p className="mt-1 text-primary">{profile.role}</p>
          <p className="mt-2 flex items-center gap-1.5 font-mono text-xs text-muted">
            <MapPin className="size-3.5" aria-hidden />
            {profile.location}
          </p>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-ink/75">
            {profile.bio}
          </p>

          <div className="mt-5 flex flex-col gap-2 sm:flex-row sm:flex-wrap">
            <a href={githubUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>
              <GitHubIcon className="size-4" />
              GitHub
            </a>
            {profile.linkedinUrl ? (
              <a href={profile.linkedinUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>
                <LinkedInIcon className="size-4" />
                LinkedIn
              </a>
            ) : null}
            <a href={`mailto:${profile.contactEmail}`} className={linkClass}>
              <MailIcon className="size-4 shrink-0" aria-hidden />
              <span className="truncate font-mono text-xs">{profile.contactEmail}</span>
            </a>
          </div>
        </div>

        <aside className="rounded-lg border border-line bg-bg/70 p-4">
          <h2 className="font-mono text-xs uppercase tracking-widest text-muted">
            Enfoque técnico
          </h2>
          <ul className="mt-3 space-y-2.5">
            {profile.focus.map((item, index) => (
              <li key={item} className="flex items-baseline gap-3 text-sm">
                <span className="font-mono text-xs text-accent">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </header>
  );
}
