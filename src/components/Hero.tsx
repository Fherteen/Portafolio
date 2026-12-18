import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { githubUrl, profile } from "@/data/profile";
import { FICHA_HOME, fichaTabs } from "@/lib/ficha";
import { GitHubIcon } from "./Icons";
import { RepoCount } from "./RepoCount";
import { StatusPill } from "./StatusPill";

/** Propuesta de valor: titular, acciones y resumen de la ficha. */
export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-line">
      <div className="violet-glow pointer-events-none absolute inset-0" aria-hidden />
      <div className="tech-grid pointer-events-none absolute inset-0" aria-hidden />

      <div className="relative mx-auto grid w-full max-w-6xl gap-10 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-[1.4fr_1fr] lg:items-center">
        <div>
          <StatusPill />

          <h1 className="mt-6 text-4xl font-semibold leading-[1.1] tracking-tight text-balance sm:text-5xl lg:text-6xl">
            {profile.headline}
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink/75">
            {profile.tagline}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href={FICHA_HOME}
              className="inline-flex items-center justify-center gap-2 rounded-md bg-primary-strong px-5 py-3 text-sm font-medium text-white shadow-[0_0_32px_-8px] shadow-primary transition-colors hover:bg-primary"
            >
              Explorar Ficha Técnica
              <ArrowRight className="size-4" aria-hidden />
            </Link>
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-md border border-zinc-800 bg-bg/60 px-5 py-3 text-sm font-medium transition-colors hover:border-primary/60"
            >
              <GitHubIcon className="size-4" />
              Ver GitHub
            </a>
          </div>
        </div>

        {/* Resumen tipo terminal */}
        <div className="card overflow-hidden bg-surface/80 backdrop-blur">
          <div className="flex items-center justify-between border-b border-line px-4 py-2.5 font-mono text-xs text-muted">
            <span>
              <span className="text-primary">~</span>/ficha-tecnica
            </span>
            <span>{profile.version}</span>
          </div>
          <div className="p-5">
            <p className="font-semibold">{profile.name}</p>
            <p className="mt-1 text-sm text-primary">{profile.role}</p>
            <p className="mt-2 flex items-center gap-1.5 font-mono text-xs text-muted">
              <MapPin className="size-3.5" aria-hidden />
              {profile.location}
            </p>

            <ul className="mt-5 grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-line bg-line">
              {fichaTabs.map((tab) => (
                <li key={tab.id} className="bg-bg">
                  <Link
                    href={tab.href}
                    className="group block h-full p-4 transition-colors hover:bg-primary/5"
                  >
                    <span className="block font-mono text-2xl font-semibold text-ink">
                      {tab.count ?? <RepoCount />}
                    </span>
                    <span className="mt-1 block font-mono text-[11px] leading-4 text-muted group-hover:text-ink">
                      {tab.label}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
