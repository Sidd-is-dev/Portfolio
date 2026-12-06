import { SKILL_GROUPS } from "@/data/skills";
import LinkIcon, { type LinkIconName } from "@/components/LinkIcon";
import {
  siExpress,
  siGit,
  siGithub,
  siJavascript,
  siMongodb,
  siNextdotjs,
  siNodedotjs,
  siPostman,
  siReact,
  siSocketdotio,
  siTailwindcss,
  siTypescript,
  type SimpleIcon,
} from "simple-icons";

const SKILL_ICONS: Record<string, LinkIconName> = {
  Languages: "code",
  Frontend: "layout",
  "Backend & DB": "database",
  "Real-time & Tools": "tools",
  "AI & GenAI": "ai",
};

const BRAND_ICONS: Record<string, SimpleIcon> = {
  JavaScript: siJavascript,
  TypeScript: siTypescript,
  "React.js": siReact,
  "Next.js": siNextdotjs,
  "Tailwind CSS": siTailwindcss,
  "Node.js": siNodedotjs,
  "Express.js": siExpress,
  MongoDB: siMongodb,
  "Git & GitHub": siGit,
   "Socket.IO": siSocketdotio,
  Postman: siPostman,
};

const CONCEPT_ICONS: Record<string, LinkIconName> = {
  "REST APIs": "external",
  RAG: "ai",
  "Vector Search": "database",
  Embeddings: "layers",
  "LLM APIs": "ai",
  "Prompt Engineering": "code",
  "SSE Streaming": "tools",
};

function SkillMark({ name }: { name: string }) {
  const brandIcon = BRAND_ICONS[name];
  if (brandIcon) {
    return (
      <svg
        aria-hidden="true"
        className="h-4 w-4 shrink-0"
        viewBox="0 0 24 24"
        fill={`#${brandIcon.hex}`}
      >
        <path d={brandIcon.path} />
      </svg>
    );
  }

  const conceptIcon = CONCEPT_ICONS[name];
  return conceptIcon ? (
    <LinkIcon name={conceptIcon} className="h-4 w-4 shrink-0 text-zinc-500" />
  ) : null;
}

export default function Skills() {
  return (
    <section
      id="skills"
      className="section-spacing border-t border-border/60 py-8 sm:py-20"
    >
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
                <LinkIcon
                  name={SKILL_ICONS[group.category]}
                  className="h-4 w-4"
                />
                {group.category}
              </h3>
              <ul className="flex flex-wrap gap-x-5 gap-y-3 text-sm text-zinc-400 sm:col-span-2">
                {group.items.map((item) => (
                  <li key={item} className="inline-flex items-center gap-2">
                    <SkillMark name={item} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
