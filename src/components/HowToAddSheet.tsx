import { FolderOpen } from "lucide-react";

/** Recordatorio visible de cómo agregar un proyecto al folder. */
export function HowToAddSheet() {
  return (
    <details className="group rounded-xl border border-zinc-800/80 bg-surface/60">
      <summary className="flex cursor-pointer list-none items-center gap-2 px-4 py-3 font-mono text-xs text-muted transition-colors hover:text-ink [&::-webkit-details-marker]:hidden">
        <FolderOpen className="size-4 text-primary" aria-hidden />
        <span>¿Cómo agregar una nueva hoja al folder?</span>
        <span className="ml-auto text-primary group-open:hidden">+</span>
        <span className="ml-auto hidden text-primary group-open:inline">−</span>
      </summary>
      <div className="border-t border-line px-4 py-4 text-sm leading-relaxed text-ink/80">
        <ol className="list-decimal space-y-1.5 pl-5">
          <li>
            Abre <code className="font-mono text-accent">src/data/projects.ts</code>.
          </li>
          <li>
            Copia un objeto del arreglo{" "}
            <code className="font-mono text-accent">projects</code> y pégalo al
            final.
          </li>
          <li>
            Cambia <code className="font-mono text-accent">id</code>,{" "}
            <code className="font-mono text-accent">slug</code> y el resto de
            los campos.
          </li>
          <li>
            Guarda: la tarjeta y sus filtros aparecen solos. Ajusta{" "}
            <code className="font-mono text-accent">EMPTY_SLOTS</code> para
            mostrar menos slots vacíos.
          </li>
        </ol>
      </div>
    </details>
  );
}
