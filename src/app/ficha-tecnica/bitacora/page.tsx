import type { Metadata } from "next";
import { LearningLog } from "@/components/LearningLog";

export const metadata: Metadata = { title: "Arquitectura & Bitácora — Notas de Ingeniería" };

export default function BitacoraPage() {
  return <LearningLog />;
}
