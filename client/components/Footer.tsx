import { PROFILE } from "@/data/profile";

export default function Footer() {
  return (
    <footer className="border-t border-white/10">
      <div className="site-container flex flex-col items-start justify-between gap-2 py-8 font-mono text-xs text-zinc-500 sm:flex-row">
        <p>{PROFILE.name}</p>
        <p>{PROFILE.location}</p>
      </div>
    </footer>
  );
}
