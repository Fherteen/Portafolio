# Portafolio — Ficha Técnica / Laboratorio

Portafolio personal de Fernando Eliseo Herrarte Pulex. Next.js (App Router), TypeScript y Tailwind CSS. Sin base de datos ni variables de entorno.

## Levantar en local

```bash
npm install
npm run dev
```

Abre http://localhost:3000.

## Rutas

| Ruta                          | Contenido                                        |
| ----------------------------- | ------------------------------------------------ |
| `/`                           | Hero, "Cómo trabajo" y accesos a la ficha        |
| `/ficha-tecnica/laboratorio`  | Proyectos & demos + slots disponibles            |
| `/ficha-tecnica/repositorios` | Repositorios públicos (API de GitHub en vivo)    |
| `/ficha-tecnica/formacion`    | Formación & stack por categorías                 |
| `/ficha-tecnica/bitacora`     | Notas de ingeniería y pruebas de concepto        |

## Dónde editar el contenido

| Qué quieres cambiar                         | Archivo                    |
| ------------------------------------------- | -------------------------- |
| Datos personales, titular, usuario de GitHub | `src/data/profile.ts`      |
| Proyectos del laboratorio                   | `src/data/projects.ts`     |
| Pasos de "Cómo trabajo"                     | `src/data/methodology.ts`  |
| Cursos, certificaciones y herramientas      | `src/data/education.ts`    |
| Notas de la bitácora                        | `src/data/learning.ts`     |
| Respaldo estático de repositorios           | `src/data/repos.ts`        |

### Agregar un proyecto

1. Abre `src/data/projects.ts`.
2. Copia un objeto del arreglo `projects` y pégalo al final.
3. Cambia `id` y `slug` (únicos) y llena el resto de los campos.
4. Guarda: la tarjeta, los filtros y el contador de la pestaña se actualizan solos.
5. Baja `EMPTY_SLOTS` si quieres mostrar menos slots vacíos.

### Repositorios de GitHub

La pestaña consulta `https://api.github.com/users/<githubUsername>/repos` desde el navegador, sin token (límite: 60 peticiones por hora por IP). Si la API falla, se muestra la lista de `src/data/repos.ts`.
