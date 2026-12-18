/**
 * FORMACIÓN & STACK
 * ------------------------------------------------------------------
 * Para agregar un curso, certificación o herramienta, añade un objeto
 * al arreglo `educationItems` con la `category` que corresponda.
 * La tarjeta aparece sola dentro de su categoría y el contador de la
 * pestaña se actualiza.
 *
 * Categorías disponibles: "backend" | "frontend" | "tools" | "academic".
 *
 * Los ítems iniciales de stack salen de lo que hay en tus repositorios
 * públicos y de este mismo proyecto. Ajusta estados y textos a tu
 * realidad.
 */

export type EducationCategoryId = "backend" | "frontend" | "tools" | "academic";

export type EducationStatus =
  | "in-use"
  | "learning"
  | "in-progress"
  | "completed"
  | "planned";

export interface EducationItem {
  id: string;
  title: string;
  category: EducationCategoryId;
  /** Institución o emisor (para cursos, certificaciones y estudios). */
  issuer?: string;
  status: EducationStatus;
  detail: string;
  /** Fecha o periodo en texto libre (ej. "2026" o "2026-03"). */
  date?: string;
  /** Enlace a la credencial o al curso, si existe. */
  url?: string;
}

export interface EducationCategory {
  id: EducationCategoryId;
  title: string;
  description: string;
}

export const EDUCATION_STATUS_LABELS: Record<EducationStatus, string> = {
  "in-use": "En uso",
  learning: "Aprendiendo",
  "in-progress": "En curso",
  completed: "Completado",
  planned: "Planeado",
};

export const educationCategories: EducationCategory[] = [
  {
    id: "backend",
    title: "Backend & Bases de Datos",
    description: "Lenguajes, frameworks y motores de datos del lado del servidor.",
  },
  {
    id: "frontend",
    title: "Frontend & UI",
    description: "Interfaces, maquetación y frameworks de cliente.",
  },
  {
    id: "tools",
    title: "Herramientas & DevOps",
    description: "Control de versiones, despliegue y flujo de trabajo.",
  },
  {
    id: "academic",
    title: "Formación Académica",
    description: "Estudios formales, cursos y certificaciones.",
  },
];

export const educationItems: EducationItem[] = [
  // --- Backend & Bases de Datos ---
  {
    id: "java",
    title: "Java",
    category: "backend",
    status: "in-use",
    detail: "Lenguaje usado en proyectos académicos publicados en GitHub.",
  },

  // --- Frontend & UI ---
  {
    id: "typescript",
    title: "TypeScript",
    category: "frontend",
    status: "in-use",
    detail: "Tipado estático para JavaScript. Base de este portafolio.",
  },
  {
    id: "html-css",
    title: "HTML & CSS",
    category: "frontend",
    status: "in-use",
    detail: "Maquetación y estilos de páginas web.",
  },
  {
    id: "nextjs",
    title: "Next.js & React",
    category: "frontend",
    status: "learning",
    detail: "Framework con el que está construido este laboratorio.",
  },
  {
    id: "tailwind",
    title: "Tailwind CSS",
    category: "frontend",
    status: "learning",
    detail: "Estilos utilitarios para el diseño de este sitio.",
  },

  // --- Herramientas & DevOps ---
  {
    id: "git-github",
    title: "Git & GitHub",
    category: "tools",
    status: "in-use",
    detail: "Control de versiones y publicación de repositorios.",
  },

  // --- Formación Académica ---
  {
    id: "perito-kinal",
    title: "Perito en Informática",
    category: "academic",
    issuer: "Centro Educativo Técnico Laboral Kinal",
    status: "in-progress",
    detail: "Formación técnica en informática y desarrollo de software.",
  },
];
