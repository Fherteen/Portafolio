/**
 * LABORATORIO — EL FOLDER MODULAR
 * ==================================================================
 * CÓMO AGREGAR UNA NUEVA "HOJA" (PROYECTO) AL FOLDER
 *
 *  1. Copia el objeto de ejemplo de abajo y pégalo al final del arreglo
 *     `projects`.
 *  2. Cambia `id` y `slug` por valores únicos (ej. "p-02", "mi-api").
 *  3. Llena `title`, `problem`, `architecture`, `stack` y `date`.
 *  4. Elige `status`: "live" | "in-progress" | "planned".
 *  5. Si ya tienes demo o repositorio, pon sus URLs en `demoUrl` /
 *     `repoUrl`. Si todavía no existen, déjalos en `null`.
 *
 * Guarda el archivo y listo: la tarjeta aparece sola en la grilla y los
 * filtros por estado y tecnología se actualizan automáticamente (salen
 * de los valores de `status` y `stack`). No hay que tocar componentes.
 *
 * Los "slots disponibles" de borde punteado se controlan con
 * `EMPTY_SLOTS`: bájalo conforme llenes el folder, o ponlo en 0.
 * ==================================================================
 */

export type ProjectStatus = "live" | "in-progress" | "planned";

export interface Project {
  id: string;
  title: string;
  /** Identificador legible y único, en minúsculas y con guiones. */
  slug: string;
  status: ProjectStatus;
  /** Qué problema resuelve. */
  problem: string;
  /** Cómo está construido por dentro. */
  architecture: string;
  /** Tecnologías usadas. Cada valor se vuelve un filtro. */
  stack: string[];
  demoUrl: string | null;
  repoUrl: string | null;
  /** Formato AAAA-MM (ej. "2026-12"). */
  date: string;
}

/** Cuántas tarjetas "Slot disponible" se muestran al final de la grilla. */
export const EMPTY_SLOTS = 2;

export const projects: Project[] = [
  {
    id: "p-01",
    title: "Proyecto #01 — Laboratorio (este sitio)",
    slug: "laboratorio",
    status: "in-progress",
    problem:
      "Necesito un solo lugar donde mostrar mis demos y documentar cómo están construidas, que pueda crecer sin rediseñar nada cada vez que termino un proyecto.",
    architecture:
      "Sitio estático con Next.js (App Router). Todo el contenido vive en archivos de datos tipados dentro de src/data; los componentes solo leen esos arreglos y renderizan la grilla, los filtros y la bitácora. Sin base de datos ni variables de entorno.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
    demoUrl: null,
    repoUrl: "https://github.com/Fherteen/Portafolio",
    date: "2026-12",
  },
];

/** Etiquetas y orden de los estados, usados por badges y filtros. */
export const STATUS_LABELS: Record<ProjectStatus, string> = {
  live: "En producción",
  "in-progress": "En construcción",
  planned: "Planeado",
};
