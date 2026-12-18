import { githubUrl, profile } from "@/data/profile";
import { GitHubIcon, LinkedInIcon, MailIcon } from "./Icons";

const iconLink = "text-muted transition-colors hover:text-primary";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-3 px-4 py-6 font-mono text-xs text-muted sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <span>
          {profile.name} · {profile.location}
        </span>
        <div className="flex items-center gap-4">
          <span>ficha {profile.version}</span>
          <a href={githubUrl} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className={iconLink}>
            <GitHubIcon className="size-4" />
          </a>
          {profile.linkedinUrl ? (
            <a href={profile.linkedinUrl} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className={iconLink}>
              <LinkedInIcon className="size-4" />
            </a>
          ) : null}
          <a href={`mailto:${profile.contactEmail}`} aria-label="Correo" className={iconLink}>
            <MailIcon className="size-4" aria-hidden />
          </a>
        </div>
      </div>
    </footer>
  );
}
