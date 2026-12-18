import { profile } from "@/data/profile";
import { EXCLUDE_FORKS, fallbackRepos, type Repo } from "@/data/repos";

export interface RepoResult {
  repos: Repo[];
  /** "api" = datos en vivo · "fallback" = lista estática de respaldo. */
  source: "api" | "fallback";
}

/** Forma (parcial) de un repositorio en la respuesta de la API de GitHub. */
interface GithubApiRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  fork: boolean;
  pushed_at: string | null;
  updated_at: string;
}

const byMostRecent = (a: Repo, b: Repo) => b.updatedAt.localeCompare(a.updatedAt);

/**
 * Lee los repositorios públicos desde la API de GitHub (sin token).
 * Si la petición falla o se alcanza el límite, devuelve el respaldo.
 */
export async function fetchRepos(): Promise<RepoResult> {
  try {
    const res = await fetch(
      `https://api.github.com/users/${profile.githubUsername}/repos?per_page=100&sort=pushed`,
      { headers: { Accept: "application/vnd.github+json" } },
    );
    if (!res.ok) throw new Error(`GitHub API respondió ${res.status}`);

    const data = (await res.json()) as GithubApiRepo[];
    const repos = data
      .filter((repo) => !(EXCLUDE_FORKS && repo.fork))
      .map<Repo>((repo) => ({
        id: repo.id,
        name: repo.name,
        description: repo.description,
        url: repo.html_url,
        language: repo.language,
        stars: repo.stargazers_count,
        forks: repo.forks_count,
        updatedAt: repo.pushed_at ?? repo.updated_at,
      }))
      .sort(byMostRecent);

    return { repos, source: "api" };
  } catch {
    return { repos: [...fallbackRepos].sort(byMostRecent), source: "fallback" };
  }
}

/** Colores de lenguaje al estilo GitHub. */
const LANGUAGE_COLORS: Record<string, string> = {
  TypeScript: "#3178c6",
  JavaScript: "#f1e05a",
  HTML: "#e34c26",
  CSS: "#663399",
  Java: "#b07219",
  Python: "#3572a5",
  "C#": "#178600",
  "C++": "#f34b7d",
  C: "#555555",
  PHP: "#4f5d95",
  Go: "#00add8",
  Kotlin: "#a97bff",
  Shell: "#89e051",
};

export function languageColor(language: string | null): string {
  return (language && LANGUAGE_COLORS[language]) || "#9494a8";
}
