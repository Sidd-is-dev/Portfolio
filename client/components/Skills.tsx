import { SKILL_GROUPS } from "@/data/skills";
import LinkIcon, { type LinkIconName } from "@/components/LinkIcon";

const SKILL_ICONS: Record<string, LinkIconName> = {
  Languages: "code",
  Frontend: "layout",
  "Backend & DB": "database",
  "Real-time & Tools": "tools",
  "AI & GenAI": "ai",
};

export default function Skills() {
  return (
    <section id="skills" className="py-8 sm:py-20 section-spacing border-t border-border/60">
      <div className="site-container space-y-8">
        <div className="space-y-2">
          <p className="font-mono text-xs uppercase tracking-widest text-zinc-500">
            03 / Technical Skills
          </p>
        </div>

        <div className="border-t border-white/5">
          {SKILL_GROUPS.map((group) => (
            <div
              key={group.category}
              className="grid grid-cols-1 gap-2 border-b border-white/5 py-3 sm:grid-cols-3"
            >
              <h3 className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-zinc-500">
                <LinkIcon name={SKILL_ICONS[group.category]} className="h-4 w-4" />
                {group.category}
              </h3>
              <p className="text-sm text-zinc-400 sm:col-span-2">
                {group.items.join(", ")}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
