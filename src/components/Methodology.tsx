import type { ComponentType, SVGProps } from "react";
import { methodology, type MethodologyIcon } from "@/data/methodology";
import { AnalysisIcon, ArchitectureIcon, BuildIcon, ShipIcon } from "./Icons";

const ICONS: Record<MethodologyIcon, ComponentType<SVGProps<SVGSVGElement>>> = {
  analysis: AnalysisIcon,
  architecture: ArchitectureIcon,
  build: BuildIcon,
  ship: ShipIcon,
};

/** Sección "Cómo trabajo": el proceso de ingeniería paso a paso. */
export function Methodology() {
  return (
    <section id="metodologia" className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
      <p className="font-mono text-xs uppercase tracking-widest text-primary">
        Metodología
      </p>
      <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
        Cómo trabajo
      </h2>
      <p className="mt-3 max-w-2xl text-ink/70">
        El mismo proceso para cada proyecto del laboratorio, del problema al
        código publicado.
      </p>

      <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {methodology.map((step, index) => {
          const Icon = ICONS[step.icon];
          return (
            <li key={step.id} className="card card-hover flex flex-col p-5">
              <div className="flex items-center justify-between">
                <span className="flex size-10 items-center justify-center rounded-lg border border-primary/30 bg-primary/10 text-primary">
                  <Icon className="size-5" aria-hidden />
                </span>
                <span className="font-mono text-2xl font-semibold text-zinc-700">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>
              <h3 className="mt-5 font-semibold leading-snug">{step.title}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-ink/70">
                {step.description}
              </p>
              <p className="mt-5 border-t border-line pt-3 font-mono text-[11px] text-muted">
                <span className="text-accent">→</span> {step.output}
              </p>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
