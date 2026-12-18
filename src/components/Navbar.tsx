"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { githubUrl, profile } from "@/data/profile";
import { FICHA_HOME } from "@/lib/ficha";
import { GitHubIcon } from "./Icons";

const LINKS = [
  { href: "/", label: "Inicio", match: (path: string) => path === "/", mobile: true },
  {
    href: FICHA_HOME,
    label: "Ficha Técnica",
    match: (path: string) => path.startsWith("/ficha-tecnica"),
    mobile: true,
  },
  { href: "/#metodologia", label: "Cómo trabajo", match: () => false, mobile: false },
];

const initials = profile.shortName
  .split(" ")
  .map((word) => word[0])
  .join("")
  .toLowerCase();

/** Barra de navegación superior fija. */
export function Navbar() {
  const pathname = usePathname();

  return (
    <header className="fixed inset-x-0 top-0 z-50 h-14 border-b border-line bg-bg/80 backdrop-blur-md">
      <nav
        aria-label="Principal"
        className="mx-auto flex h-full w-full max-w-6xl items-center justify-between gap-3 px-4 sm:px-6"
      >
        <Link href="/" className="flex items-center gap-2 font-mono text-sm">
          <span className="rounded border border-primary/40 bg-primary/10 px-1.5 py-0.5 text-primary">
            {initials}
          </span>
          <span className="hidden text-ink sm:inline">{profile.shortName}</span>
        </Link>

        <div className="flex items-center gap-1">
          {LINKS.map((link) => {
            const active = link.match(pathname);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`rounded-md px-3 py-1.5 text-sm transition-colors ${
                  link.mobile ? "" : "hidden md:block"
                } ${
                  active
                    ? "bg-primary/10 text-ink"
                    : "text-muted hover:text-ink"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="ml-1 flex size-9 items-center justify-center rounded-md border border-line text-muted transition-colors hover:border-primary/60 hover:text-ink"
          >
            <GitHubIcon className="size-4" />
          </a>
        </div>
      </nav>
    </header>
  );
}
