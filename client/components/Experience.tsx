import { EXPERIENCE } from "@/data/experience";

export default function Experience() {
  return (
    <section
      id="experience"
      className="section-spacing border-t border-border/60"
    >
      <div className="site-container space-y-8">
        <div className="space-y-2">
          <p className="font-mono text-xs uppercase tracking-widest text-zinc-500">
            02 / Experience
          </p>
          <h2 className="text-2xl sm:text-3xl">Work History</h2>
        </div>

        <div className="space-y-6">
          {EXPERIENCE.map((item) => (
            <article
              key={`${item.company}-${item.role}`}
              className="border border-white/10 bg-zinc-900/40 p-5 transition-colors hover:border-white/20"
            >
              <div className="flex flex-col justify-between gap-2 border-b border-border/70 pb-5 sm:flex-row sm:items-center">
                <div>
                  <h3 className="text-xl text-foreground">{item.role}</h3>
                  <p className="mt-1 text-sm font-medium text-zinc-400">
                    {item.company}
                  </p>
                </div>
                <span className="inline-flex w-fit items-center rounded-md border border-white/10 px-2 py-1 font-mono text-xs text-zinc-400">
                  {item.period}
                </span>
              </div>

              <ul className="mt-5 space-y-3 text-sm leading-relaxed text-muted sm:text-base">
                {item.highlights.map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-zinc-600" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
