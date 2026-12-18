import type { Metadata } from "next";
import { RepoList } from "@/components/RepoList";

export const metadata: Metadata = { title: "Repositorios GitHub — Código Abierto" };

export default function RepositoriosPage() {
  return <RepoList />;
}
