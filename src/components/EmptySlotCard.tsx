import { Plus } from "lucide-react";

/** Espacio reservado para la próxima hoja del folder. */
export function EmptySlotCard({ slotNumber }: { slotNumber: number }) {
  return (
    <div className="flex h-full min-h-56 flex-col items-center justify-center rounded-xl border border-dashed border-primary/35 bg-surface/40 p-6 text-center">
      <span className="flex size-10 items-center justify-center rounded-full border border-dashed border-primary/50 text-primary">
        <Plus className="size-5" aria-hidden />
      </span>
      <p className="mt-4 font-mono text-xs text-muted">
        hoja #{String(slotNumber).padStart(2, "0")}
      </p>
      <p className="mt-1 font-medium">Slot disponible</p>
      <p className="mt-1 max-w-52 text-sm text-muted">
        Próxima hoja del folder. Espacio listo para una futura demo.
      </p>
    </div>
  );
}
