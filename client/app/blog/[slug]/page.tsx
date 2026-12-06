import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import ChatWidget from "@/components/chat/ChatWidget";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { getAllPosts, getPostBySlug } from "@/data/blog";

type BlogPostPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) notFound();

  return {
    title: `${post.title} | Blog`,
    description: post.summary,
  };
}

export default function BlogPostPage({ params }: BlogPostPageProps) {
  return (
    <div className="relative min-h-screen overflow-x-clip bg-background text-foreground">
      <Navbar />

      <main>
        <Suspense fallback={<BlogPostFallback />}>
          <BlogPostContent params={params} />
        </Suspense>
      </main>

      <Footer />
      <ChatWidget />
    </div>
  );
}

async function BlogPostContent({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) notFound();

  return (
    <section className="site-container min-h-[70vh] py-12 sm:py-20">
        <Link
          href="/blog"
          className="font-mono text-xs uppercase tracking-widest text-zinc-500 transition-colors hover:text-zinc-100"
        >
          &larr; All posts
        </Link>

        <article className="mx-auto mt-12 max-w-3xl">
          <header className="border-b border-white/10 pb-8 sm:pb-10">
            <ul className="flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-full border border-white/10 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-zinc-400"
                >
                  {tag}
                </li>
              ))}
            </ul>
            <h1 className="mt-6 text-3xl font-semibold tracking-tight sm:text-5xl sm:leading-tight">
              {post.title}
            </h1>
            <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-xs text-zinc-500">
              <time dateTime={post.date}>
                {new Date(`${post.date}T00:00:00`).toLocaleDateString(
                  "en-US",
                  { month: "long", day: "numeric", year: "numeric" },
                )}
              </time>
              {post.readingTime ? <span>{post.readingTime}</span> : null}
            </div>
            <p className="mt-6 text-base leading-relaxed text-zinc-400 sm:text-lg">
              {post.summary}
            </p>
          </header>

          <div className="space-y-7 py-8 sm:space-y-9 sm:py-10">
            {post.content.map((block, index) => {
              switch (block.type) {
                case "p":
                  return (
                    <p
                      key={index}
                      className="text-base leading-8 text-zinc-300"
                    >
                      {block.text}
                    </p>
                  );
                case "h2":
                  return (
                    <h2
                      key={index}
                      className="pt-3 text-2xl font-semibold tracking-tight"
                    >
                      {block.text}
                    </h2>
                  );
                case "ul":
                  return (
                    <ul
                      key={index}
                      className="space-y-3 text-base leading-relaxed text-zinc-300"
                    >
                      {block.items.map((item) => (
                        <li key={item} className="flex gap-3">
                          <span
                            aria-hidden="true"
                            className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-zinc-500"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  );
                case "code":
                  return (
                    <pre
                      key={index}
                      className="overflow-x-auto rounded-lg border border-white/10 bg-zinc-900/70 p-4 text-sm leading-relaxed text-zinc-300 sm:p-5"
                    >
                      {block.language ? (
                        <span className="mb-3 block font-mono text-[10px] uppercase tracking-widest text-zinc-600">
                          {block.language}
                        </span>
                      ) : null}
                      <code>{block.code}</code>
                    </pre>
                  );
                case "image":
                  return (
                    <figure key={index} className="space-y-3">
                      <Image
                        src={block.src}
                        alt={block.alt}
                        width={1400}
                        height={788}
                        sizes="(max-width: 768px) 100vw, 768px"
                        className="h-auto w-full rounded-lg border border-white/10"
                      />
                      <figcaption className="text-center font-mono text-xs leading-relaxed text-zinc-500">
                        {block.caption}
                      </figcaption>
                    </figure>
                  );
              }
            })}
          </div>

          <footer className="border-t border-white/10 pt-6">
            <Link
              href="/blog"
              className="text-sm text-zinc-400 transition-colors hover:text-white"
            >
              &larr; Back to all posts
            </Link>
          </footer>
        </article>
    </section>
  );
}

function BlogPostFallback() {
  return (
    <section
      aria-busy="true"
      className="site-container min-h-[70vh] py-12 sm:py-20"
    >
      <p
        role="status"
        className="font-mono text-xs uppercase tracking-widest text-zinc-500"
      >
        Loading article...
      </p>
    </section>
  );
}
