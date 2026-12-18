import type { Metadata } from "next";
import { Lab } from "@/components/Lab";

export const metadata: Metadata = { title: "Laboratorio — Proyectos & Demos" };

export default function LaboratorioPage() {
  return <Lab />;
}
