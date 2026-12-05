import { PROFILE } from "@/data/profile";

export default function Contact() {
  return (
    <section id="contact" className="section-spacing border-t border-border/60">
      <div className="site-container">
        <div className="flex flex-col justify-between gap-6 rounded-lg border border-white/10 bg-zinc-900/40 p-6 md:flex-row md:items-center">
          <div className="space-y-2">
            <p className="font-mono text-xs uppercase tracking-widest text-zinc-500">
              05 / Contact
            </p>
            <h2 className="text-2xl sm:text-3xl">Let&apos;s Connect</h2>
            <p className="text-sm text-muted">
              {PROFILE.location} ·{" "}
              <a
                href={`tel:${PROFILE.phone.replace(/\s+/g, "")}`}
                className="text-foreground transition-colors hover:text-zinc-300"
              >
                {PROFILE.phone}
              </a>
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href={PROFILE.links.email}
              className="rounded-md bg-zinc-50 px-5 py-2.5 text-sm font-medium text-zinc-950 transition-colors hover:bg-zinc-200"
            >
              Email
            </a>
            <a
              href={PROFILE.links.github}
              target="_blank"
              rel="noreferrer"
              className="rounded-md border border-white/10 px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-white/20"
            >
              GitHub
            </a>
            <a
              href={PROFILE.links.linkedin}
              target="_blank"
              rel="noreferrer"
              className="rounded-md border border-white/10 px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-white/20"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
