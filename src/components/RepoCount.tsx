"use client";

import { useGithubRepos } from "@/lib/useGithubRepos";

/** Número de repositorios públicos (en vivo, con respaldo estático). */
export function RepoCount() {
  const { repos } = useGithubRepos();
  return <>{repos.length}</>;
}
