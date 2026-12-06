export type Project = {
  slug: string;
  name: string;
  url: string;
  role: string;
  summary: string;
  outcomes: string[];
  tech: string[];
  featured?: boolean;
};

export const PROJECTS: Project[] = [
  {
    slug: "getnorthpath",
    name: "GetNorthPath",
    url: "https://getnorthpath.com",
    role: "Frontend Developer",
    summary: "Immigration guidance platform with regional and informational pages.",
    outcomes: [
      "Built and shipped 100+ marketing pages from a shared, reusable component system.",
      "Implemented SEO, AEO, and GEO work: sitemap, robots.txt, llms.txt, and structured data.",
      "Optimized images and split server and client components to keep pages fast.",
    ],
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "SEO"],
    featured: true,
  },
  {
    slug: "hiveradar",
    name: "HiveRadar",
    url: "https://hiveradar.com",
    role: "Frontend Developer",
    summary: "B2B marketing site for an edge data center and security product.",
    outcomes: [
      "Built 32+ marketing pages and 3 legal pages on a component-based architecture with design tokens.",
      "Added multilingual support (English, Spanish, French, and more) using i18n.",
      "Implemented JSON-LD schemas, FAQs, and llms.txt, and connected Discord webhooks for lead notifications.",
    ],
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "i18n"],
    featured: true,
  },
  {
    slug: "eprocureai",
    name: "EProcureAI",
    url: "https://eprocureai.com",
    role: "Full Stack Developer",
    summary: "Procurement and vendor management platform.",
    outcomes: [
      "Built 50+ pages and interfaces for procurement and vendor workflows.",
      "Integrated frontend components with REST APIs and MongoDB-backed workflows.",
      "Implemented real-time updates with Node.js and Socket.IO.",
    ],
    tech: ["Next.js", "TypeScript", "Node.js", "Socket.IO", "MongoDB"],
    featured: true,
  },
  {
    slug: "vycl-ai",
    name: "vycl.ai",
    url: "https://vycl.ai",
    role: "Frontend Developer",
    summary: "Marketing site for an AI product.",
    outcomes: [
      "Built 15 pages with SEO metadata and image optimization.",
      "Set up Discord webhooks for contact and lead notifications.",
    ],
    tech: ["Next.js", "TypeScript", "Tailwind CSS"],
  },
];