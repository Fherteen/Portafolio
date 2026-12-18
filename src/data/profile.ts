/**
 * FICHA DE IDENTIDAD
 * ------------------------------------------------------------------
 * Único archivo que necesitas editar para cambiar tus datos personales.
 * El Navbar, el Hero, la ficha técnica y los metadatos leen de aquí.
 */

export interface Profile {
  name: string;
  /** Nombre corto para el Navbar. */
  shortName: string;
  role: string;
  location: string;
  /** Titular grande del Hero. */
  headline: string;
  /** Subtítulo técnico del Hero. */
  tagline: string;
  /** Bio corta que aparece en la ficha técnica. */
  bio: string;
  /** Texto del badge verde de estado. */
  status: string;
  /**
   * Usuario de GitHub. De aquí salen el enlace al perfil y la pestaña
   * "Repositorios", que consulta la API pública de GitHub.
   */
  githubUsername: string;
  /** Correo de contacto (se convierte en enlace mailto:). */
  contactEmail: string;
  /** Opcional: URL de LinkedIn. Si lo dejas vacío no se muestra. */
  linkedinUrl?: string;
  /** Áreas en las que te estás enfocando (no es experiencia laboral). */
  focus: string[];
  /** Versión de la ficha: súbela cuando hagas cambios importantes. */
  version: string;
}

export const profile: Profile = {
  name: "Fernando Eliseo Herrarte Pulex",
  shortName: "Fernando Herrarte",
  role: "Desarrollador de Software & Automatización",
  location: "Guatemala",
  headline: "Desarrollo de Software, Automatización & Arquitectura Backend",
  tagline:
    "Estudiante de Perito en Informática en Kinal. Construyo software claro y mantenible, y documento cada proyecto con el problema que resuelve, su arquitectura y su código.",
  bio: "Desarrollador de software enfocado en construir soluciones claras y mantenibles, y en automatizar tareas repetitivas. Este laboratorio es mi folder de trabajo: aquí documento cada demo, las decisiones de arquitectura detrás de ella y lo que voy aprendiendo en el camino.",
  status: "En desarrollo activo / Construyendo laboratorio",
  githubUsername: "fernandoherrarte-2021072",
  contactEmail: "fherrate-2021072@kinal.edu",
  linkedinUrl: "",
  focus: [
    "Desarrollo de software",
    "Automatización de procesos",
    "Arquitectura backend",
    "Bases de datos",
  ],
  version: "v0.2.0",
};

export const githubUrl = `https://github.com/${profile.githubUsername}`;
