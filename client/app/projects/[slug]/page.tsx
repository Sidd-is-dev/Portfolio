import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import ChatWidget from "@/components/chat/ChatWidget";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { PROJECTS } from "@/data/projects";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

function getProject(slug: string) {
  return PROJECTS.find((project) => project.slug === slug);
}

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) notFound();

  return {
    title: `Projects | ${project.name}`,
    description: project.summary,
  };
}

export default function ProjectPage({ params }: ProjectPageProps) {
  return (
    <div className="relative min-h-screen overflow-x-clip bg-background text-foreground">
      <Navbar />

      <main id="top">
        <Suspense fallback={<ProjectDetailsFallback />}>
          <ProjectContent params={params} />
        </Suspense>
      </main>

      <Footer />
      <ChatWidget />
    </div>
  );
}

async function ProjectContent({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) notFound();

  return (
    <section className="site-container section-spacing py-10 sm:py-20">
      <Link
        href="/#projects"
        className="font-mono text-xs uppercase tracking-widest text-zinc-500 transition-colors hover:text-zinc-100"
      >
        &larr; All projects
      </Link>

      <article className="mt-10 max-w-3xl space-y-10">
        <header className="space-y-4">
          <p className="font-mono text-xs uppercase tracking-widest text-zinc-500">
            {project.role}
          </p>
          <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
            {project.name}
          </h1>
          <p className="text-lg leading-relaxed text-zinc-400">
            {project.summary}
          </p>
          <a
            href={project.url}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-sm text-zinc-100 underline decoration-white/30 underline-offset-4 transition-colors hover:decoration-white"
          >
            Visit live site
            <span aria-hidden="true">↗</span>
          </a>
        </header>

        <section aria-labelledby="project-outcomes" className="space-y-4">
          <h2
            id="project-outcomes"
            className="font-mono text-xs uppercase tracking-widest text-zinc-500"
          >
            Work & outcomes
          </h2>
          <ul className="space-y-3 text-sm leading-relaxed text-zinc-300 sm:text-base">
            {project.outcomes.map((outcome) => (
              <li key={outcome} className="flex gap-3">
                <span
                  aria-hidden="true"
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-zinc-500"
                />
                <span>{outcome}</span>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="project-stack" className="space-y-4">
          <h2
            id="project-stack"
            className="font-mono text-xs uppercase tracking-widest text-zinc-500"
          >
            Tech stack
          </h2>
          <ul className="flex flex-wrap gap-2">
            {project.tech.map((tag) => (
              <li
                key={tag}
                className="rounded-md border border-white/10 px-2 py-1 font-mono text-xs text-zinc-400"
              >
                {tag}
              </li>
            ))}
          </ul>
        </section>
      </article>
    </section>
  );
}

function ProjectDetailsFallback() {
  return (
    <section
      aria-busy="true"
      className="site-container section-spacing min-h-[60vh] py-10 sm:py-20"
    >
      <p
        role="status"
        className="font-mono text-xs uppercase tracking-widest text-zinc-500"
      >
        Loading project...
      </p>
    </section>
  );
}
