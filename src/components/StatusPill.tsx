import { profile } from "@/data/profile";

/** Badge verde pulsante con el estado actual. */
export function StatusPill() {
  return (
    <p className="inline-flex max-w-full items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-3 py-1 font-mono text-xs text-accent-bright">
      <span className="relative flex size-2 shrink-0" aria-hidden>
        <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent-bright opacity-75" />
        <span className="relative inline-flex size-2 rounded-full bg-accent-bright" />
      </span>
      {profile.status}
    </p>
  );
}
