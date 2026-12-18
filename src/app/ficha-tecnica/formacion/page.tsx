import type { Metadata } from "next";
import { EducationGrid } from "@/components/EducationGrid";

export const metadata: Metadata = { title: "Formación & Stack" };

export default function FormacionPage() {
  return <EducationGrid />;
}
