import type { Metadata } from "next";
import Link from "next/link";
import ChatWidget from "@/components/chat/ChatWidget";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { getAllPosts } from "@/data/blog";

export const metadata: Metadata = {
  title: "Blog | Siddhant Mishra",
  description: "Notes on building thoughtful, useful web applications.",
};

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <div className="relative min-h-screen overflow-x-clip bg-background text-foreground">
      <Navbar />

      <main id="top" className="site-container min-h-[70vh] py-16 sm:py-24">
        <header className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.24em] text-zinc-500">
            Notes &amp; ideas
          </p>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-6xl">
            The blog<span className="text-zinc-500">.</span>
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-zinc-400 sm:text-lg">
            Thoughts on software, product details, and the small decisions that
            make the web a little better.
          </p>
          <p className="mt-5 font-mono text-[11px] uppercase tracking-widest text-zinc-600">
            Sample posts — content will be updated
          </p>
        </header>

        <section aria-label="Blog posts" className="mt-12 border-t border-white/10">
          {posts.map((post, index) => (
            <article
              key={post.slug}
              className="group grid gap-5 border-b border-white/10 py-8 sm:grid-cols-[120px_1fr] sm:gap-10 sm:py-10"
            >
              <div className="font-mono text-xs text-zinc-500">
                <time dateTime={post.date}>
                  {new Date(`${post.date}T00:00:00`).toLocaleDateString(
                    "en-US",
                    { month: "short", day: "numeric", year: "numeric" },
                  )}
                </time>
                <span className="mt-2 block text-zinc-700">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>

              <div>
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
                <h2 className="mt-4 text-xl font-medium tracking-tight sm:text-2xl">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="transition-colors group-hover:text-zinc-300"
                  >
                    {post.title}
                  </Link>
                </h2>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-400 sm:text-base">
                  {post.summary}
                </p>
                <div className="mt-5 flex items-center gap-4">
                  {post.readingTime ? (
                    <span className="font-mono text-[11px] text-zinc-600">
                      {post.readingTime}
                    </span>
                  ) : null}
                  <Link
                    href={`/blog/${post.slug}`}
                    className="inline-flex items-center gap-2 text-sm text-zinc-200 transition-colors hover:text-white"
                  >
                    Read article
                    <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">
                      &rarr;
                    </span>
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </section>
      </main>

      <Footer />
      <ChatWidget />
    </div>
  );
}
