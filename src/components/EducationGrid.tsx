import type { ComponentType, SVGProps } from "react";
import { ArrowUpRight, Plus } from "lucide-react";
import {
  EDUCATION_STATUS_LABELS,
  educationCategories,
  educationItems,
  type EducationCategoryId,
  type EducationItem,
  type EducationStatus,
} from "@/data/education";
import { BackendIcon, EducationIcon, FrontendIcon, ToolsIcon } from "./Icons";

const CATEGORY_ICONS: Record<EducationCategoryId, ComponentType<SVGProps<SVGSVGElement>>> = {
  backend: BackendIcon,
  frontend: FrontendIcon,
  tools: ToolsIcon,
  academic: EducationIcon,
};

const STATUS_STYLES: Record<EducationStatus, string> = {
  "in-use": "border-accent/40 bg-accent/10 text-accent-bright",
  completed: "border-accent/40 bg-accent/10 text-accent-bright",
  learning: "border-primary/40 bg-primary/10 text-primary",
  "in-progress": "border-primary/40 bg-primary/10 text-primary",
  planned: "border-line bg-surface text-muted",
};

function EducationCard({ item }: { item: EducationItem }) {
  return (
    <li className="card card-hover flex flex-col p-4">
      <div className="flex items-start justify-between gap-3">
        <h4 className="font-semibold leading-snug">{item.title}</h4>
        <span
          className={`shrink-0 rounded-full border px-2 py-0.5 font-mono text-[10px] leading-5 ${STATUS_STYLES[item.status]}`}
        >
          {EDUCATION_STATUS_LABELS[item.status]}
        </span>
      </div>
      {item.issuer ? (
        <p className="mt-1 font-mono text-[11px] text-primary">{item.issuer}</p>
      ) : null}
      <p className="mt-2 flex-1 text-sm leading-relaxed text-ink/70">{item.detail}</p>
      {item.date || item.url ? (
        <div className="mt-3 flex items-center justify-between gap-3 border-t border-line pt-3 font-mono text-[11px] text-muted">
          <span>{item.date}</span>
          {item.url ? (
            <a
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-ink hover:text-primary"
            >
              Ver credencial
              <ArrowUpRight className="size-3.5" aria-hidden />
            </a>
          ) : null}
        </div>
      ) : null}
    </li>
  );
}

/** Formación y stack agrupados por categoría, con un slot libre en cada una. */
export function EducationGrid() {
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {educationCategories.map((category) => {
        const items = educationItems.filter((item) => item.category === category.id);
        const Icon = CATEGORY_ICONS[category.id];
        return (
          <section key={category.id} className="rounded-xl border border-zinc-800/80 bg-surface/40 p-4 sm:p-5">
            <div className="flex items-start gap-3">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-primary/30 bg-primary/10 text-primary">
                <Icon className="size-4" aria-hidden />
              </span>
              <div className="min-w-0 flex-1">
                <h3 className="font-semibold">{category.title}</h3>
                <p className="text-sm text-muted">{category.description}</p>
              </div>
              <span className="rounded bg-line px-1.5 py-0.5 font-mono text-[11px] text-muted">
                {items.length}
              </span>
            </div>

            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {items.map((item) => (
                <EducationCard key={item.id} item={item} />
              ))}
              <li className="flex min-h-24 items-center justify-center gap-2 rounded-xl border border-dashed border-primary/30 p-4 font-mono text-xs text-muted">
                <Plus className="size-4 text-primary" aria-hidden />
                Espacio disponible
              </li>
            </ul>
          </section>
        );
      })}
    </div>
  );
}
