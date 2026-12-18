interface FilterChipProps {
  label: string;
  active: boolean;
  onClick: () => void;
}

/** Botón de filtro tipo "chip" con estado activo. */
export function FilterChip({ label, active, onClick }: FilterChipProps) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`rounded-full border px-3 py-1 font-mono text-xs transition-colors ${
        active
          ? "border-primary bg-primary/15 text-ink"
          : "border-line text-muted hover:border-primary/50 hover:text-ink"
      }`}
    >
      {label}
    </button>
  );
}
