/**
 * REPOSITORIOS — RESPALDO ESTÁTICO
 * ------------------------------------------------------------------
 * La pestaña "Repositorios" lee en vivo la API pública de GitHub
 * (usuario definido en src/data/profile.ts → githubUsername).
 *
 * Esta lista solo se usa si la API falla o se alcanza su límite de
 * peticiones (60 por hora por IP, sin token). Actualízala de vez en
 * cuando para que el respaldo no quede viejo.
 */

export interface Repo {
  id: number;
  name: string;
  description: string | null;
  url: string;
  /** Lenguaje principal según GitHub. */
  language: string | null;
  stars: number;
  forks: number;
  /** Fecha ISO del último push. */
  updatedAt: string;
}

/** Si es true, los forks no se muestran. */
export const EXCLUDE_FORKS = true;

const base = "https://github.com/fernandoherrarte-2021072";

export const fallbackRepos: Repo[] = [
  { id: 1362698301, name: "ACT3-BIM4", description: null, url: `${base}/ACT3-BIM4`, language: "TypeScript", stars: 0, forks: 0, updatedAt: "2026-09-11T23:01:12Z" },
  { id: 1272470654, name: "ProyectoTypescript_BIM3", description: "UniComparth - Proyecto Personal para el Bimestre 3", url: `${base}/ProyectoTypescript_BIM3`, language: null, stars: 0, forks: 0, updatedAt: "2026-07-28T14:41:31Z" },
  { id: 1307756969, name: "Hoja-de-Trabajo-Teams", description: null, url: `${base}/Hoja-de-Trabajo-Teams`, language: null, stars: 0, forks: 0, updatedAt: "2026-07-24T01:50:07Z" },
  { id: 1292494347, name: "ACT-4-BIM3", description: "Actividad 4 para el bimestre 3 Informática", url: `${base}/ACT-4-BIM3`, language: null, stars: 0, forks: 0, updatedAt: "2026-07-18T05:29:56Z" },
  { id: 1204955801, name: "ProyectoTienda", description: null, url: `${base}/ProyectoTienda`, language: "HTML", stars: 0, forks: 0, updatedAt: "2026-04-15T22:59:28Z" },
  { id: 1155546245, name: "ProyectoRepuestos", description: null, url: `${base}/ProyectoRepuestos`, language: "Java", stars: 0, forks: 0, updatedAt: "2026-02-18T03:11:18Z" },
  { id: 1154655864, name: "ProyectoTaller", description: null, url: `${base}/ProyectoTaller`, language: null, stars: 0, forks: 0, updatedAt: "2026-02-11T13:51:17Z" },
  { id: 1144729267, name: "Practica", description: "Practica", url: `${base}/Practica`, language: null, stars: 0, forks: 0, updatedAt: "2026-01-29T03:10:56Z" },
  { id: 1144260600, name: "HTML", description: "hache te eme ele", url: `${base}/HTML`, language: "HTML", stars: 0, forks: 0, updatedAt: "2026-01-28T15:01:46Z" },
  { id: 1144242843, name: "Ejemplo2026", description: "ejemplo", url: `${base}/Ejemplo2026`, language: null, stars: 0, forks: 0, updatedAt: "2026-01-28T13:49:13Z" },
];
