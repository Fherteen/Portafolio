/**
 * ARQUITECTURA & BITÁCORA — NOTAS DE INGENIERÍA
 * ------------------------------------------------------------------
 * Para registrar una nota o prueba de concepto, agrega un objeto al
 * arreglo `learningLog`. Las entradas se muestran de la más reciente a
 * la más antigua según `date`.
 *
 * Las tres entradas iniciales son de EJEMPLO: edítalas con tus propias
 * notas o bórralas.
 */

export type LearningStatus = "exploring" | "practicing" | "consolidated";

/** "note" = apunte técnico · "poc" = prueba de concepto. */
export type LearningKind = "note" | "poc";

export interface LearningEntry {
  id: string;
  topic: string;
  kind: LearningKind;
  /** Área general (ej. "Bases de datos", "Backend"). */
  category: string;
  status: LearningStatus;
  /** Qué estás estudiando y por qué. */
  summary: string;
  /** Puntos concretos que estás trabajando dentro del tema. */
  keyPoints: string[];
  /** Formato AAAA-MM. */
  date: string;
}

export const LEARNING_STATUS_LABELS: Record<LearningStatus, string> = {
  exploring: "Explorando",
  practicing: "Practicando",
  consolidated: "Consolidado",
};

export const LEARNING_KIND_LABELS: Record<LearningKind, string> = {
  note: "Nota técnica",
  poc: "Prueba de concepto",
};

export const learningLog: LearningEntry[] = [
  {
    id: "l-01",
    topic: "Bases de datos relacionales",
    kind: "note",
    category: "Bases de datos",
    status: "exploring",
    summary:
      "Entrada de ejemplo. Reemplaza este texto con lo que estás estudiando: cómo modelar los datos de un sistema y consultarlos de forma eficiente.",
    keyPoints: ["Modelado y normalización", "Índices", "Transacciones"],
    date: "2026-12",
  },
  {
    id: "l-02",
    topic: "Concurrencia",
    kind: "poc",
    category: "Fundamentos",
    status: "exploring",
    summary:
      "Entrada de ejemplo. Describe aquí qué problema de concurrencia estás analizando y qué aprendiste al resolverlo.",
    keyPoints: ["Hilos y procesos", "Condiciones de carrera", "Asincronía"],
    date: "2026-12",
  },
  {
    id: "l-03",
    topic: "Diseño de sistemas backend",
    kind: "note",
    category: "Arquitectura",
    status: "exploring",
    summary:
      "Entrada de ejemplo. Anota las decisiones de diseño que vas entendiendo: cómo separar responsabilidades y exponer una API clara.",
    keyPoints: ["Capas y responsabilidades", "Diseño de APIs REST", "Manejo de errores"],
    date: "2026-12",
  },
];
