import {
  LEARNING_KIND_LABELS,
  LEARNING_STATUS_LABELS,
  learningLog,
  type LearningStatus,
} from "@/data/learning";
import { TechBadge } from "./TechBadge";

const STATUS_STYLES: Record<LearningStatus, string> = {
  exploring: "text-muted",
  practicing: "text-primary",
  consolidated: "text-accent-bright",
};

/** Notas de ingeniería ordenadas de la más reciente a la más antigua. */
export function LearningLog() {
  const entries = [...learningLog].sort((a, b) => b.date.localeCompare(a.date));

  if (entries.length === 0) {
    return (
      <p className="rounded-xl border border-dashed border-zinc-800 px-4 py-8 text-center text-sm text-muted">
        La bitácora está vacía. Agrega tu primera entrada en{" "}
        <code className="font-mono text-accent">src/data/learning.ts</code>.
      </p>
    );
  }

  return (
    <ol className="space-y-4">
      {entries.map((entry) => (
        <li
          key={entry.id}
          className="card card-hover p-5 sm:grid sm:grid-cols-[10rem_1fr] sm:gap-6"
        >
          <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 font-mono text-xs sm:flex-col sm:items-start sm:justify-start sm:gap-1.5">
            <span className="text-muted">{entry.date}</span>
            <span className="text-ink/80">{LEARNING_KIND_LABELS[entry.kind]}</span>
            <span className={STATUS_STYLES[entry.status]}>
              ● {LEARNING_STATUS_LABELS[entry.status]}
            </span>
          </div>
          <div className="mt-3 sm:mt-0">
            <p className="font-mono text-[11px] uppercase tracking-widest text-primary">
              {entry.category}
            </p>
            <h3 className="mt-1 text-lg font-semibold">{entry.topic}</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink/80">
              {entry.summary}
            </p>
            <ul className="mt-4 flex flex-wrap gap-1.5">
              {entry.keyPoints.map((point) => (
                <li key={point}>
                  <TechBadge label={point} />
                </li>
              ))}
            </ul>
          </div>
        </li>
      ))}
    </ol>
  );
}
