import { PROFILE } from "@/data/profile";

export default function Contact() {
  return (
    <section id="contact" className="py-5 sm:py-20 section-spacing border-t border-border/60">
      <div className="site-container">
        <div className="space-y-6">
          <div className="space-y-3">
            <p className="font-mono text-xs uppercase tracking-widest text-zinc-500">
              05 / Contact
            </p>
            <h2 className="text-2xl sm:text-3xl">Let&apos;s Connect</h2>
            <p className="font-mono text-xs uppercase tracking-widest text-zinc-500">
              {PROFILE.location} ·{" "}
              <a
                href={`tel:${PROFILE.phone.replace(/\s+/g, "")}`}
                className="transition-colors hover:text-zinc-100"
              >
                {PROFILE.phone}
              </a>
            </p>
          </div>

          <div className="flex flex-wrap gap-5 text-sm text-zinc-400">
            <a
              href={PROFILE.links.email}
              className="transition-colors hover:text-zinc-100"
            >
              Email
            </a>
            <a
              href={PROFILE.links.github}
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-zinc-100"
            >
              GitHub
            </a>
            <a
              href={PROFILE.links.linkedin}
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-zinc-100"
            >
              LinkedIn
            </a>
            <a
              href={PROFILE.links.instagram}
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-zinc-100"
            >
              Instagram
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
