import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { fichaTabs } from "@/lib/ficha";
import { RepoCount } from "./RepoCount";

/** Accesos directos a las 4 pestañas de la ficha desde el inicio. */
export function FichaPreview() {
  return (
    <section className="border-t border-line bg-surface/30">
      <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <p className="font-mono text-xs uppercase tracking-widest text-primary">
          Ficha técnica
        </p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
          Todo el detalle, en un solo panel
        </h2>

        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {fichaTabs.map((tab, index) => (
            <Link key={tab.id} href={tab.href} className="card card-hover group flex gap-5 p-5">
              <span className="w-10 font-mono text-3xl font-semibold text-primary">
                {tab.count ?? <RepoCount />}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-mono text-[11px] uppercase tracking-widest text-muted">
                  {String(index + 1).padStart(2, "0")} · {tab.sublabel}
                </span>
                <span className="mt-1 block font-semibold">{tab.label}</span>
                <span className="mt-1 block text-sm text-ink/70">
                  {tab.description}
                </span>
              </span>
              <ArrowRight
                className="size-4 shrink-0 self-center text-muted transition-transform group-hover:translate-x-1 group-hover:text-primary"
                aria-hidden
              />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
