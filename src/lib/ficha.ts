import { educationItems } from "@/data/education";
import { learningLog } from "@/data/learning";
import { projects } from "@/data/projects";

export type FichaTabId = "laboratorio" | "repositorios" | "formacion" | "bitacora";

export interface FichaTab {
  id: FichaTabId;
  href: string;
  label: string;
  /** Etiqueta secundaria en monospace. */
  sublabel: string;
  description: string;
  /** Contador fijo; `null` = se calcula en vivo (repositorios). */
  count: number | null;
}

/** Las 4 pestañas de la ficha técnica. Navbar, tabs e inicio leen de aquí. */
export const fichaTabs: FichaTab[] = [
  {
    id: "laboratorio",
    href: "/ficha-tecnica/laboratorio",
    label: "Laboratorio",
    sublabel: "Proyectos & Demos",
    description: "Proyectos destacados con su problema, arquitectura y stack.",
    count: projects.length,
  },
  {
    id: "repositorios",
    href: "/ficha-tecnica/repositorios",
    label: "Repositorios GitHub",
    sublabel: "Código Abierto",
    description: "Repositorios públicos leídos en vivo desde la API de GitHub.",
    count: null,
  },
  {
    id: "formacion",
    href: "/ficha-tecnica/formacion",
    label: "Formación & Stack",
    sublabel: "Certificaciones y Herramientas",
    description: "Estudios, herramientas y tecnologías organizadas por área.",
    count: educationItems.length,
  },
  {
    id: "bitacora",
    href: "/ficha-tecnica/bitacora",
    label: "Arquitectura & Bitácora",
    sublabel: "Notas de Ingeniería",
    description: "Apuntes técnicos y pruebas de concepto.",
    count: learningLog.length,
  },
];

export const FICHA_HOME = fichaTabs[0].href;
