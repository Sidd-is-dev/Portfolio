export type BlockType =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "code"; language?: string; code: string };

export type BlogPost = {
  slug: string;
  title: string;
  date: string;
  summary: string;
  tags: string[];
  readingTime?: string;
  published: boolean;
  content: BlockType[];
};

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "debouncing-comment-search",
    title: "Debouncing comment search without losing responsiveness",
    date: "2026-12-01",
    summary:
      "A sample look at why firing a request on every keystroke can slow down a comment filter, and how a short debounce can help.",
    tags: ["React", "Performance"],
    readingTime: "4 min read",
    published: true,
    content: [
      {
        type: "p",
        text: "Imagine a comment search that sends a request on every keystroke. On a long list, results can flicker while the API receives far more calls than it needs.",
      },
      { type: "h2", text: "What changed" },
      {
        type: "p",
        text: "A debounce lets the search wait until typing pauses before querying. The input still updates immediately, so the interface feels responsive while requests happen less often.",
      },
      {
        type: "code",
        language: "typescript",
        code: "const debouncedQuery = useDebounce(query, 300);\n\nuseEffect(() => {\n  if (debouncedQuery) fetchComments(debouncedQuery);\n}, [debouncedQuery]);",
      },
      { type: "h2", text: "A few things to keep in mind" },
      {
        type: "ul",
        items: [
          "Debounce the value, not the input. The text field should always update immediately.",
          "Pick the delay by testing with realistic typing speed, not by copying a number from a tutorial.",
          "Ignore stale responses so an older result cannot overwrite a newer one.",
        ],
      },
    ],
  },
  {
    slug: "thoughtful-dashboard-empty-states",
    title: "Making dashboard empty states feel helpful",
    date: "2026-11-18",
    summary:
      "A sample walkthrough of turning an empty dashboard panel into a clear next step instead of a dead end.",
    tags: ["UI", "Product thinking"],
    readingTime: "3 min read",
    published: true,
    content: [
      {
        type: "p",
        text: "An empty panel is often the first thing someone sees in a new dashboard. A blank rectangle gives no clue whether data is still loading, nothing exists yet, or something went wrong.",
      },
      { type: "h2", text: "Give the empty state a job" },
      {
        type: "p",
        text: "A useful empty state explains what belongs here and offers a relevant next action. Keep it specific to the panel, and avoid presenting a button that cannot actually move the user forward.",
      },
      {
        type: "code",
        language: "tsx",
        code: "<EmptyState\n  title=\"No reports yet\"\n  description=\"Create a report to see your activity here.\"\n  action={<Button>Create report</Button>}\n/>",
      },
      { type: "h2", text: "Small details that help" },
      {
        type: "ul",
        items: [
          "Use loading, empty, and error states for different situations.",
          "Keep the primary action close to the explanation.",
          "Make sure the message still makes sense on narrow screens.",
        ],
      },
    ],
  },
];

export function getAllPosts(): BlogPost[] {
  return BLOG_POSTS.filter((post) => post.published).sort((a, b) =>
    a.date < b.date ? 1 : -1,
  );
}

export function getPostBySlug(slug: string): BlogPost | undefined {
  return getAllPosts().find((post) => post.slug === slug);
}
