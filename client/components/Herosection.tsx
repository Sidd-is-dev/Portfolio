import Image from "next/image";
import { PROFILE } from "@/data/profile";
import LinkIcon from "@/components/LinkIcon";
import HeroTitle from "@/components/HeroTitle";

export default function HeroSection() {
  return (
    <section className="py-8 sm:py-20">
      <div className="site-container items-center grid grid-cols-1 gap-10 md:grid-cols-[60%_40%] md:gap-0">
        <div className="order-2 space-y-7 md:order-1">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs uppercase tracking-widest text-zinc-400">
            <span className="inline-flex items-center gap-2">
              <LinkIcon name="location" className="h-4 w-4 text-zinc-500" />
              {PROFILE.location}
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              Currently at Classy Endeavors
            </span>
          </div>

          <div className="space-y-3">
            <HeroTitle name={PROFILE.name} role={PROFILE.role} />
          </div>

          <p className="max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg">
            {PROFILE.summary}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-md bg-zinc-50 px-5 py-2.5 text-sm font-medium text-zinc-950 transition-colors hover:bg-zinc-200"
            >
              <LinkIcon name="projects" />
              View Projects
            </a>
            <a
              href={PROFILE.links.resume}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-white/10 px-5 py-2.5 text-sm font-medium text-zinc-50 transition-colors hover:border-white/20 hover:bg-white/5"
            >
              <LinkIcon name="resume" />
              Resume
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-sm text-zinc-400">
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
            <a
              href={PROFILE.links.email}
              className="inline-flex items-center gap-2 transition-colors hover:text-zinc-100"
            >
              <LinkIcon name="email" />
              Email
            </a>
          </div>
        </div>

        <div className="relative order-1 h-72 w-full overflow-hidden rounded-lg  sm:h-80 md:order-2 md:h-96">
          <Image
            src={PROFILE.profileImage}
            alt={`${PROFILE.name} — ${PROFILE.role}`}
            fill
            priority
            sizes="(max-width: 768px) 100vw, 40vw"
            className="object-cover md:object-contain object-top"
          />
          <div className="absolute inset-" />
        </div>
      </div>
    </section>
  );
}
