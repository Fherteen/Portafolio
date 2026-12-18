import { STATUS_LABELS, type ProjectStatus } from "@/data/projects";

const STYLES: Record<ProjectStatus, { box: string; dot: string }> = {
  live: {
    box: "border-accent/40 bg-accent/10 text-accent-bright",
    dot: "bg-accent-bright",
  },
  "in-progress": {
    box: "border-primary/40 bg-primary/10 text-primary",
    dot: "bg-primary animate-pulse",
  },
  planned: {
    box: "border-line bg-surface text-muted",
    dot: "bg-muted",
  },
};

export function StatusBadge({ status }: { status: ProjectStatus }) {
  const style = STYLES[status];
  return (
    <span
      className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[11px] leading-5 ${style.box}`}
    >
      <span className={`size-1.5 rounded-full ${style.dot}`} aria-hidden />
      {STATUS_LABELS[status]}
    </span>
  );
}
