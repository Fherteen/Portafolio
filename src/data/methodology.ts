/**
 * CÓMO TRABAJO
 * ------------------------------------------------------------------
 * Pasos de la sección "Cómo trabajo" de la página de inicio.
 * Edita los textos o agrega/quita pasos: la numeración es automática.
 */

export type MethodologyIcon = "analysis" | "architecture" | "build" | "ship";

export interface MethodologyStep {
  id: string;
  title: string;
  description: string;
  /** Entregable concreto del paso. */
  output: string;
  icon: MethodologyIcon;
}

export const methodology: MethodologyStep[] = [
  {
    id: "analisis",
    title: "Análisis del problema y datos",
    description:
      "Antes de escribir código defino qué problema hay que resolver, quién lo usa y qué datos entran y salen del sistema.",
    output: "Requisitos y alcance",
    icon: "analysis",
  },
  {
    id: "arquitectura",
    title: "Arquitectura y modelado",
    description:
      "Diseño el modelo de datos y separo las responsabilidades de cada parte para que el sistema pueda crecer sin reescribirse.",
    output: "Modelo de datos y estructura",
    icon: "architecture",
  },
  {
    id: "desarrollo",
    title: "Desarrollo iterativo y pruebas",
    description:
      "Construyo en entregas pequeñas y verificables, probando cada pieza antes de pasar a la siguiente.",
    output: "Versiones funcionales",
    icon: "build",
  },
  {
    id: "despliegue",
    title: "Despliegue y documentación",
    description:
      "Publico el resultado y dejo por escrito cómo funciona, cómo se ejecuta y qué decisiones se tomaron.",
    output: "Demo, repositorio y notas",
    icon: "ship",
  },
];
