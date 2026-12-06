import { PROFILE } from "@/data/profile";
import LinkIcon from "@/components/LinkIcon";

export default function Footer() {
  return (
    <footer className="border-t border-white/10">
      <div className="site-container flex flex-col items-start justify-between gap-4 py-8 font-mono text-xs text-zinc-500 sm:flex-row sm:items-center">
        <p>{PROFILE.name}</p>
        <p>{PROFILE.location}</p>
        <nav aria-label="Social links" className="flex items-center gap-4">
          <a
            href={PROFILE.links.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="transition-colors hover:text-zinc-100"
          >
            <LinkIcon name="github" />
          </a>
          <a
            href={PROFILE.links.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="transition-colors hover:text-zinc-100"
          >
            <LinkIcon name="linkedin" />
          </a>
        </nav>
      </div>
    </footer>
  );
}
