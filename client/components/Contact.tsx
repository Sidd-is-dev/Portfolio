import { PROFILE } from "@/data/profile";
import LinkIcon from "@/components/LinkIcon";

export default function Contact() {
  return (
    <section id="contact" className="py-8 sm:py-20 section-spacing border-t border-border/60">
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
                className="inline-flex items-center gap-2 transition-colors hover:text-zinc-100"
              >
                <LinkIcon name="phone" />
                {PROFILE.phone}
              </a>
            </p>
          </div>

          <div className="flex flex-wrap gap-5 text-sm text-zinc-400">
            <a
              href={PROFILE.links.email}
              className="inline-flex items-center gap-2 transition-colors hover:text-zinc-100"
            >
              <LinkIcon name="email" />
              Email
            </a>
            <a
              href={PROFILE.links.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 transition-colors hover:text-zinc-100"
            >
              <LinkIcon name="github" />
              GitHub
            </a>
            <a
              href={PROFILE.links.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 transition-colors hover:text-zinc-100"
            >
              <LinkIcon name="linkedin" />
              LinkedIn
            </a>
            {/* <a
              href={PROFILE.links.instagram}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 transition-colors hover:text-zinc-100"
            >
              <LinkIcon name="instagram" />
              Instagram
            </a> */}
          </div>
        </div>
      </div>
    </section>
  );
}
