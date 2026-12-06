import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import Image from "next/image";
import ChatWidget from "@/components/chat/ChatWidget";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { getProject, PROJECTS } from "@/data/projects";
import LinkIcon from "@/components/LinkIcon";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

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

      <article className="mt-10 space-y-10">
        <header className="space-y-4">
          <p className="font-mono text-xs uppercase tracking-widest text-zinc-500">
            {project.role}
            {project.period ? ` · ${project.period}` : ""}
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
            <LinkIcon name="globe" className="h-4 w-4" />
            Visit live site
            <LinkIcon name="external" className="h-3.5 w-3.5" />
          </a>
        </header>

        <div className="relative aspect-video overflow-hidden rounded-lg border border-white/10 bg-zinc-900/40">
          <Image
            src={project.image}
            alt={`${project.name} website preview`}
            fill
            priority
            sizes="(max-width: 768px) 100vw, 768px"
            className="object-cover"
          />
        </div>

        {project.metrics?.length ? (
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {project.metrics.map((metric) => (
              <li
                key={metric.label}
                className="rounded-lg border border-white/10 bg-zinc-900/40 p-4"
              >
                <p className="text-xl font-semibold text-foreground">
                  {metric.value}
                </p>
                <p className="mt-1 font-mono text-xs text-zinc-500">
                  {metric.label}
                </p>
              </li>
            ))}
          </ul>
        ) : null}

        <section aria-labelledby="project-problem" className="space-y-4">
          <h2
            id="project-problem"
            className="font-mono text-xs uppercase tracking-widest text-zinc-500"
          >
            The problem
          </h2>
          <p className="text-sm leading-relaxed text-zinc-300 sm:text-base">
            {project.caseStudy.problem}
          </p>
        </section>

        <section aria-labelledby="project-built" className="space-y-4">
          <h2
            id="project-built"
            className="font-mono text-xs uppercase tracking-widest text-zinc-500"
          >
            What I built
          </h2>
          <ul className="space-y-3 text-sm leading-relaxed text-zinc-300 sm:text-base">
            {project.caseStudy.built.map((item) => (
              <li key={item} className="flex gap-3">
                <LinkIcon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-zinc-500" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="project-decisions" className="space-y-4">
          <h2
            id="project-decisions"
            className="font-mono text-xs uppercase tracking-widest text-zinc-500"
          >
            Key decisions
          </h2>
          <div className="space-y-5">
            {project.caseStudy.decisions.map((decision) => (
              <div key={decision.title} className="space-y-2">
                <h3 className="font-medium text-zinc-100">{decision.title}</h3>
                <p className="text-sm leading-relaxed text-zinc-400 sm:text-base">
                  {decision.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        {project.caseStudy.challenges?.length ? (
          <section aria-labelledby="project-challenges" className="space-y-4">
            <h2
              id="project-challenges"
              className="font-mono text-xs uppercase tracking-widest text-zinc-500"
            >
              Challenges
            </h2>
            <div className="space-y-5">
              {project.caseStudy.challenges.map((challenge) => (
                <div key={challenge.issue} className="space-y-2">
                  <h3 className="font-medium text-zinc-100">
                    {challenge.issue}
                  </h3>
                  <p className="text-sm leading-relaxed text-zinc-400 sm:text-base">
                    {challenge.fix}
                  </p>
                </div>
              ))}
            </div>
          </section>
        ) : null}

        <section aria-labelledby="project-learnings" className="space-y-4">
          <h2
            id="project-learnings"
            className="font-mono text-xs uppercase tracking-widest text-zinc-500"
          >
            What I learned
          </h2>
          <ul className="space-y-3 text-sm leading-relaxed text-zinc-300 sm:text-base">
            {project.caseStudy.learnings.map((learning) => (
              <li key={learning} className="flex gap-3">
                <span
                  aria-hidden="true"
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-zinc-500"
                />
                <span>{learning}</span>
              </li>
            ))}
          </ul>
        </section>

        {project.caseStudy.improvements?.length ? (
          <section aria-labelledby="project-improvements" className="space-y-4">
            <h2
              id="project-improvements"
              className="font-mono text-xs uppercase tracking-widest text-zinc-500"
            >
              What I’d improve next
            </h2>
            <ul className="space-y-3 text-sm leading-relaxed text-zinc-300 sm:text-base">
              {project.caseStudy.improvements.map((improvement) => (
                <li key={improvement} className="flex gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-zinc-500"
                  />
                  <span>{improvement}</span>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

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
