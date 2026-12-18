"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ComponentType, SVGProps } from "react";
import { fichaTabs, type FichaTabId } from "@/lib/ficha";
import { EducationIcon, GitHubIcon, LabIcon, NotesIcon } from "./Icons";
import { RepoCount } from "./RepoCount";

const ICONS: Record<FichaTabId, ComponentType<SVGProps<SVGSVGElement>>> = {
  laboratorio: LabIcon,
  repositorios: GitHubIcon,
  formacion: EducationIcon,
  bitacora: NotesIcon,
};

/** Las 4 pestañas de la ficha, cada una con su ruta y su contador. */
export function FichaTabs() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Secciones de la ficha técnica"
      className="-mx-4 overflow-x-auto px-4 sm:mx-0 sm:px-0"
    >
      <ul className="flex min-w-max gap-1 border-b border-line">
        {fichaTabs.map((tab) => {
          const active = pathname === tab.href;
          const Icon = ICONS[tab.id];
          return (
            <li key={tab.id}>
              <Link
                href={tab.href}
                scroll={false}
                aria-current={active ? "page" : undefined}
                className={`-mb-px flex items-center gap-2.5 border-b-2 px-3 py-3 transition-colors sm:px-4 ${
                  active
                    ? "border-primary text-ink"
                    : "border-transparent text-muted hover:text-ink"
                }`}
              >
                <Icon className={`size-4 shrink-0 ${active ? "text-primary" : ""}`} aria-hidden />
                <span className="text-left">
                  <span className="block text-sm font-medium">{tab.label}</span>
                  <span className="hidden font-mono text-[10px] text-muted lg:block">
                    {tab.sublabel}
                  </span>
                </span>
                <span
                  className={`rounded px-1.5 py-0.5 font-mono text-[11px] ${
                    active ? "bg-primary/20 text-primary" : "bg-line text-muted"
                  }`}
                >
                  {tab.count ?? <RepoCount />}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
