import Link from "next/link";
import { PROJECTS } from "@/data/projects";
import LinkIcon from "@/components/LinkIcon";

export default function Projects() {
  return (
    <section
      id="projects"
      className="section-spacing border-t border-border/60 py-8 sm:py-20"
    >
      <div className="site-container space-y-8">
        <div className="space-y-2">
          <p className="font-mono text-xs uppercase tracking-widest text-zinc-500">
            02 / Projects
          </p>
        </div>

        <div className="space-y-4">
          {PROJECTS.map((project) => (
            <Link
              key={project.slug}
              href={`/projects/${project.slug}`}
              className="group block rounded-lg border border-white/10 bg-zinc-900/40 p-6 transition-colors hover:border-white/20 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-zinc-400"
            >
              <article>
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-xl text-foreground">{project.name}</h3>
                    <span className="inline-flex shrink-0 items-center gap-1.5 font-mono text-xs text-zinc-500 transition-colors group-hover:text-zinc-200">
                      Case Study
                      <LinkIcon name="external" className="h-3.5 w-3.5" />
                    </span>
                  </div>

                  <p className="inline-flex items-center gap-2 font-mono text-xs text-zinc-500">
                    <LinkIcon
                      name={project.category === "marketing" ? "layout" : "layers"}
                      className="h-4 w-4"
                    />
                    {project.category === "marketing" ? "Marketing site" : "Web application"}
                  </p>

                  <p className="max-w-2xl text-sm leading-relaxed text-zinc-400 sm:text-base">
                    {project.summary}
                  </p>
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
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
