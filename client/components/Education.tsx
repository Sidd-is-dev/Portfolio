import { EDUCATION } from "@/data/education";
import LinkIcon from "@/components/LinkIcon";

export default function Education() {
  return (
    <section
      id="education"
      className="section-spacing border-t border-border/60 py-8 sm:py-20"
    >
      <div className="site-container space-y-8">
        <div className="space-y-2">
          <p className="font-mono text-xs uppercase tracking-widest text-zinc-500">
            04 / Education
          </p>
        </div>

        <div className="border-t border-white/5">
          {EDUCATION.map((edu) => (
            <article
              key={edu.degree}
              className="grid gap-2 border-b border-white/5 py-4 sm:grid-cols-[1fr_auto]"
            >
              <div>
                <h3 className="inline-flex items-center gap-2 text-base text-foreground">
                  <LinkIcon name="education" className="h-4 w-4 text-zinc-500" />
                  {edu.degree}
                </h3>
                <p className="mt-1 text-sm text-zinc-400">{edu.institution}</p>
              </div>
              <p className="shrink-0 font-mono text-xs text-zinc-500 sm:text-right">
                {edu.year} · {edu.score}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
