interface TechBadgeProps {
  label: string;
}

/** Etiqueta monoespaciada para una tecnología o punto clave. */
export function TechBadge({ label }: TechBadgeProps) {
  return (
    <span className="rounded border border-line bg-bg px-2 py-0.5 font-mono text-[11px] leading-5 text-muted">
      {label}
    </span>
  );
}
