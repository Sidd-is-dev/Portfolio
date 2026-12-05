import Image from "next/image";
import { PROFILE } from "@/data/profile";

export default function HeroSection() {
  return (
    <section className="pb-24 pt-20 sm:pt-24">
      <div className="site-container grid grid-cols-1 items-center gap-10 md:grid-cols-[minmax(0,1fr)_280px] md:gap-8">
        <div className="space-y-7">
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-zinc-400">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            <span>{PROFILE.location}</span>
          </div>

          <div className="space-y-3">
            <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
              {PROFILE.name}
            </h1>
            <p className="text-xl font-normal text-zinc-400 sm:text-2xl">
              {PROFILE.role}
            </p>
          </div>

          <p className="max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg">
            {PROFILE.summary}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href="#projects"
              className="rounded-md bg-zinc-50 px-5 py-2.5 text-sm font-medium text-zinc-950 transition-colors hover:bg-zinc-200"
            >
              View Projects
            </a>
            <a
              href={PROFILE.links.resume}
              target="_blank"
              rel="noreferrer"
              className="rounded-md border border-white/10 px-5 py-2.5 text-sm font-medium text-zinc-50 transition-colors hover:border-white/20 hover:bg-white/5"
            >
              Resume
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-sm text-zinc-400">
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
              href={PROFILE.links.email}
              className="transition-colors hover:text-zinc-100"
            >
              Email
            </a>
          </div>
        </div>

        <div className="relative h-72 w-full overflow-hidden rounded-lg border border-white/10 bg-zinc-900/40 md:h-80">
          <Image
            src={PROFILE.profileImage}
            alt={`${PROFILE.name} — ${PROFILE.role}`}
            fill
            priority
            sizes="(max-width: 768px) 280px, 300px"
            className="object-cover object-top"
          />
          <div className="absolute inset-0 bg-zinc-950/10" />
        </div>
      </div>
    </section>
  );
}
