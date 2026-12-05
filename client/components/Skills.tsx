import { SKILL_GROUPS } from "@/data/skills";

export default function Skills() {
  return (
    <section id="skills" className="section-spacing border-t border-border/60">
      <div className="site-container space-y-8">
        <div className="space-y-2">
          <p className="font-mono text-xs uppercase tracking-widest text-zinc-500">
            03 / Technical Skills
          </p>
          <h2 className="text-2xl sm:text-3xl">Core Stack</h2>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SKILL_GROUPS.map((group) => (
            <div key={group.category} className="rounded-lg border border-white/10 bg-zinc-900/40 p-5">
              <h3 className="font-mono text-xs uppercase tracking-wider text-zinc-500">
                {group.category}
              </h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-md border border-white/10 px-2.5 py-1 font-mono text-xs text-zinc-400"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
