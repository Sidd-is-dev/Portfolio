import { EXPERIENCE } from "@/data/experience";
import LinkIcon from "@/components/LinkIcon";

export default function Experience() {
  return (
    <section
      id="experience"
      className="section-spacing border-t border-border/60 py-8 sm:py-20"
    >
      <div className="site-container space-y-8">
        <p className="font-mono text-xs uppercase tracking-widest text-zinc-500">
          01 / Experience
        </p>

        <div className="border-t border-white/10 pt-8">
          {EXPERIENCE.map((item) => (
            <article
              key={`${item.company}-${item.role}`}
              className="space-y-5"
            >
              <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
                <div>
                  <h3 className="text-xl text-foreground">{item.role}</h3>
                  <p className="mt-1 inline-flex items-center gap-2 text-sm font-medium text-zinc-400">
                    <LinkIcon name="company" className="h-4 w-4 text-zinc-500" />
                    {item.company}
                  </p>
                </div>
                <span className="shrink-0 font-mono text-xs text-zinc-500">
                  {item.period}
                </span>
              </div>

              <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-zinc-400">
                {item.highlights.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
