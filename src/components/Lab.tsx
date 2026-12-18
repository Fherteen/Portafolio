"use client";

import { useMemo, useState } from "react";
import {
  EMPTY_SLOTS,
  STATUS_LABELS,
  projects,
  type ProjectStatus,
} from "@/data/projects";
import { EmptySlotCard } from "./EmptySlotCard";
import { FilterChip } from "./FilterChip";
import { HowToAddSheet } from "./HowToAddSheet";
import { ProjectCard } from "./ProjectCard";

const STATUS_ORDER: ProjectStatus[] = ["live", "in-progress", "planned"];

/** Grilla del laboratorio con filtros por estado y tecnología. */
export function Lab() {
  const [status, setStatus] = useState<ProjectStatus | null>(null);
  const [tech, setTech] = useState<string | null>(null);

  // Los filtros se derivan de los datos: solo aparecen valores en uso.
  const statuses = useMemo(
    () => STATUS_ORDER.filter((s) => projects.some((p) => p.status === s)),
    [],
  );
  const techs = useMemo(
    () => [...new Set(projects.flatMap((p) => p.stack))].sort(),
    [],
  );

  const visible = projects.filter(
    (p) =>
      (status === null || p.status === status) &&
      (tech === null || p.stack.includes(tech)),
  );
  const isFiltering = status !== null || tech !== null;

  return (
    <div className="space-y-6">
      <div className="space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="w-full font-mono text-[11px] uppercase tracking-widest text-muted sm:w-24">
            Estado
          </span>
          <FilterChip
            label="Todos"
            active={status === null}
            onClick={() => setStatus(null)}
          />
          {statuses.map((s) => (
            <FilterChip
              key={s}
              label={STATUS_LABELS[s]}
              active={status === s}
              onClick={() => setStatus(status === s ? null : s)}
            />
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="w-full font-mono text-[11px] uppercase tracking-widest text-muted sm:w-24">
            Tecnología
          </span>
          <FilterChip
            label="Todas"
            active={tech === null}
            onClick={() => setTech(null)}
          />
          {techs.map((t) => (
            <FilterChip
              key={t}
              label={t}
              active={tech === t}
              onClick={() => setTech(tech === t ? null : t)}
            />
          ))}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
        {/* Los slots vacíos solo se muestran sin filtros activos. */}
        {!isFiltering &&
          Array.from({ length: EMPTY_SLOTS }, (_, i) => (
            <EmptySlotCard key={i} slotNumber={projects.length + i + 1} />
          ))}
      </div>

      {visible.length === 0 ? (
        <p className="rounded-xl border border-zinc-800/80 bg-surface/60 px-4 py-8 text-center text-sm text-muted">
          Ninguna hoja coincide con esos filtros.{" "}
          <button
            type="button"
            className="text-primary underline underline-offset-4"
            onClick={() => {
              setStatus(null);
              setTech(null);
            }}
          >
            Quitar filtros
          </button>
        </p>
      ) : null}

      <HowToAddSheet />
    </div>
  );
}
