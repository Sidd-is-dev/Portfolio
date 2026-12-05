import { PROJECTS } from "@/data/projects";

export default function Projects() {
  return (
    <section
      id="projects"
      className="section-spacing border-t border-border/60"
    >
      <div className="site-container space-y-8">
        <div className="space-y-2">
          <p className="font-mono text-xs uppercase tracking-widest text-zinc-500">
            01 / Projects
          </p>
          <h2 className="text-2xl sm:text-3xl">Selected Work</h2>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {PROJECTS.map((project) => (
            <article
              key={project.name}
              className="group flex flex-col justify-between rounded-lg border border-white/10 bg-zinc-900/40 p-5 transition-colors hover:border-white/20"
            >
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-xl text-foreground">{project.name}</h3>
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex shrink-0 items-center gap-1 font-mono text-xs text-zinc-400 transition-colors hover:text-zinc-50"
                  >
                    <span>{project.displayUrl}</span>
                    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                      <path d="M5.5 14.5l9-9m-7 0h7v7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </a>
                </div>

                <ul className="space-y-2.5 text-sm leading-relaxed text-muted">
                  {project.highlights.map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-zinc-600" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap gap-2 border-t border-border/70 pt-4">
                {project.tech.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-white/10 px-2 py-0.5 font-mono text-xs text-zinc-400"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
