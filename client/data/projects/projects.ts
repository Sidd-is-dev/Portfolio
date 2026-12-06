// lib/projects.ts
export type CaseStudy = {
  problem: string;
  built: string[];
  decisions: { title: string; detail: string }[];
  challenges?: { issue: string; fix: string }[];
  learnings: string[];
  improvements?: string[];
};

export type Project = {
  slug: string;
  name: string;
  url: string;
  role: string;
  period?: string;
  category: "marketing" | "application";
  summary: string;
  tech: string[];
  metrics?: { label: string; value: string }[];
  featured?: boolean;
  image: string;
  caseStudy: CaseStudy;
};

export const PROJECTS: Project[] = [
  {
    slug: "getnorthpath",
    name: "GetNorthPath",
    url: "https://getnorthpath.com",
    role: "Frontend Developer",
    category: "marketing",
    summary:
      "An immigration guidance website with 100+ marketing and informational pages, built to be easy to navigate and easy to search.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "SEO", "Discord Webhooks"],
    metrics: [
      { label: "Marketing pages", value: "100+" },
      { label: "Discovery layers", value: "SEO · AEO · GEO" },
    ],
    featured: true,
    image: "/projects/getnorthpath.png",
    caseStudy: {
      problem:
        "Immigration information is spread across many programs, regions, and eligibility rules. Visitors need to find the right page quickly, and search engines and AI assistants need clear, structured content to understand and recommend it.",
      built: [
        "Built over 100 marketing and informational pages on a shared component system, so new pages reuse layout, navigation, and SEO patterns.",
        "Implemented SEO, AEO, and GEO foundations: sitemap, robots.txt, llms.txt, structured metadata, and on-page content hierarchy.",
        "Optimized images and split the page tree into server and client components to keep content pages light.",
        "Connected form submissions to Discord webhooks so the team gets lead notifications in real time.",
      ],
      decisions: [
        {
          title: "Shared page templates over one-off pages",
          detail:
            "Most pages follow the same structure, so I built a few reusable templates driven by content. This keeps pages consistent and means a change to the layout or metadata logic applies across the whole site instead of page by page.",
        },
        {
          title: "Server components for content, client components for interaction",
          detail:
            "Informational content renders on the server so it is fully indexable and fast on first load. Only interactive pieces, such as filters and forms, ship JavaScript to the browser.",
        },
        {
          title: "Machine-readable files for AI discovery",
          detail:
            "Added llms.txt alongside the sitemap and robots.txt so AI assistants can find the most important pages without parsing the full site.",
        },
      ],
      challenges: [
        {
          issue: "Keeping hundreds of pages consistent as content grew.",
          fix: "Moved repeated structure into components and kept page-specific content separate, so editing copy did not require touching layout code.",
        },
      ],
      learnings: [
        "For content-heavy sites, the template is the real product. Getting the component boundaries right early saved more time than any single optimization.",
        "SEO work is easier when metadata is generated from the same data that renders the page, so the two cannot drift apart.",
      ],
      // improvements: [
      //   "Add automated checks in CI to catch missing metadata, broken internal links, and sitemap drift.",
      //   "Measure Core Web Vitals per template to find which layouts need more optimization.",
      // ],
    },
  },
  {
    slug: "hiveradar",
    name: "HiveRadar",
    url: "https://hiveradar.com",
    role: "Frontend Developer",
    category: "marketing",
    summary:
      "A B2B marketing website for an edge data center and security product, with 32+ marketing pages, 3 legal pages, and multilingual support.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "i18n", "JSON-LD", "Discord Webhooks"],
    metrics: [
      { label: "Marketing pages", value: "32+" },
        {label:"SEO", value:"AEO · GEO · structured data"},
      { label: "i18n", value: "EN · ES · FR" },
    ],
    featured: true,
    image: "/projects/hiveradar.png",
    caseStudy: {
      problem:
        "Enterprise buyers evaluating edge data center security need to understand a technical product quickly, in their own language, and find it through search and AI-driven research tools.",
      built: [
        "Built 32+ marketing pages and 3 legal pages on a component-based architecture with a single source of design tokens for colors, type scale, and spacing.",
        "Implemented internationalization for English, Spanish, and French, with localized routes and metadata for each language.",
        "Added JSON-LD structured data, FAQ sections, and llms.txt so product pages are understood by search engines and AI assistants.",
        "Optimized images across all pages and connected contact and demo request forms to Discord webhooks.",
      ],
      decisions: [
        {
          title: "Design tokens as the single source of styling",
          detail:
            "Colors, spacing, and typography live in one token file that Tailwind reads. Brand changes and dark-mode adjustments are made in one place rather than across dozens of components.",
        },
        {
          title: "Locale-based routing for translations",
          detail:
            "Each language gets its own route prefix with localized content and metadata. This keeps translated pages indexable and avoids serving the wrong language to crawlers.",
        },
        {
          title: "Webhook calls through server-side route handlers",
          detail:
            "Discord webhook URLs are kept on the server and called from a route handler, so the secret is never exposed to the browser and the form logic stays in one place.",
        },
      ],
      learnings: [
        "Translating marketing copy is mostly a content-structure problem. Keeping strings out of components from the start made adding a language a content task instead of a code change.",
        "For B2B sites, FAQs and structured data are often what surface a product in AI-generated answers, so they deserve as much attention as the hero section.",
      ],
      // improvements: [
      //   "Add hreflang validation to catch missing translations for any page.",
      //   "Introduce a content preview workflow so non-developers can review translated pages before release.",
      // ],
    },
  },
  {
    slug: "eprocureai",
    name: "EProcureAI",
    url: "https://eprocureai.com",
    role: "Full Stack Developer",
    category: "application",
    summary:
      "A procurement and vendor management platform with 50+ pages and interfaces, connected to REST APIs, MongoDB, and real-time updates.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Node.js", "Socket.IO", "MongoDB", "REST APIs"],
    metrics: [
      { label: "Pages and interfaces", value: "50+" },
      { label: "Backend", value: "Debouncing · Socket.IO" },
      {label:"SEO", value:"AEO · GEO · Structured Data"},
    ],
    featured: true,
    image: "/projects/eprocureai.png",
    caseStudy: {
      problem:
        "Procurement teams manage vendors, requests, and approvals across many steps. Without live status updates and clear workflows, people chase each other for information and approvals stall.",
      built: [
        "Built over 50 pages and interfaces for vendor management and procurement workflows in Next.js and TypeScript.",
        "Integrated frontend components with REST APIs and MongoDB-backed workflows for creating, updating, and tracking records.",
        "Implemented real-time status updates with Node.js and Socket.IO so changes appear for other users without a page refresh.",
        "Optimized images and video used across marketing and product pages, and connected Discord webhooks for event notifications.",
        "Fixed bugs using jira tickets and GitHub issues, and added unit tests for critical workflows to prevent regressions.",
      ],
      decisions: [
        {
          title: "REST for records, Socket.IO for live changes",
          detail:
            "Standard create, read, and update actions use REST, which is simple to cache and test. Socket.IO is used only for events that other users need to see immediately, which keeps the real-time layer small.",
        },
        {
          title: "Typed API contracts shared between frontend and backend",
          detail:
            "Request and response types are defined once and used on both sides, so a backend change that breaks the UI shows up at compile time instead of in production.",
        },
      ],
      challenges: [
        {
          issue: "Keeping the UI in sync when several users edit related records.",
          fix: "Sent targeted events for each change and refetched only the affected data on the client, instead of reloading whole lists.",
        },
      ],
      learnings: [
        "Real-time features are easier to get right when the event payloads are small and specific. Sending the changed record is safer than sending the whole screen state.",
        "In workflow products, clear status labels and empty states matter as much as features, because users rely on them to know what happens next.",
        "Debouncing saves bandwidth and prevents race conditions when users type or click quickly, but it must be tuned to the expected user behavior so it does not feel sluggish.",
      ],
      // improvements: [
      //   "Add optimistic updates for common actions so the UI responds instantly while the server confirms.",
      //   "Add integration tests for the approval flow, which is the most business-critical path.",
      // ],
    },
  },
  {
    slug: "vycl-ai",
    name: "vycl.ai",
    url: "https://vycl.ai",
    role: "Frontend Developer",
    category: "marketing",
    summary:
      "A 15-page marketing website with SEO, image optimization, and Discord notifications for inbound leads.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "SEO", "Discord Webhooks"],
    metrics: [
      { label: "Pages", value: "15" },
      {label:"SEO", value:"AEO · GEO · structured data"},
    ],
    image: "/projects/vycl-ai.png",
    caseStudy: {
      problem:
        "The site needed to present the product clearly, rank for relevant searches, and get inbound inquiries to the team quickly.",
      built: [
        "Built a 15-page marketing site with a consistent layout and reusable sections.",
        "Added page-level SEO metadata, structured data, and an XML sitemap.",
        "Optimized images for fast loading across all pages.",
        "Set up Discord webhooks so new contact submissions reach the team immediately.",
      ],
      decisions: [
        {
          title: "Keep the site small and fast",
          detail:
            "A limited page count meant I could focus on quality: clear page titles, accurate metadata, and optimized assets rather than a large template system.",
        },
      ],
      learnings: [
        "Small marketing sites benefit most from getting the basics exactly right: titles, descriptions, and clean internal links.",
      ],
    },
  },

 {
  slug: "zyntra-ai",
  name: "Zyntra AI",
  url: "https://app.aizyntra.com",
  role: "Full Stack Developer",
  category: "application",
  summary:
    "A social media automation app that publishes content to Meta, LinkedIn, and TikTok from one place, and tracks the manual time it saves.",
  tech: [
    "Next.js",
    "TypeScript",
    "Tailwind CSS",
    "Node.js",
    "REST APIs",
    "Debouncing",
    "Analytics",
  ],
  metrics: [
    { label: "Platforms", value: "Meta, LinkedIn, TikTok" },
    { label: "Time saved", value: "Tracked per upload" },
  ],
  image: "/projects/zyntra.png",
  caseStudy: {
    problem:
      "Publishing the same content to several social platforms means repeating the same uploads, captions, and checks on each one. Teams lose hours every week to this, and it is hard to see how much time automation actually saves.",
    built: [
      "Implemented a time-saved calculator that estimates manual effort avoided for each upload, so users can see the value of automation.",
      "Added debounced search for comments, so filtering large comment lists stays responsive without firing a request on every keystroke.",
      "Built multi-channel analysis that compares performance and activity across connected social accounts in one view.",
      "Ran manual end-to-end testing and debugging across the upload, publishing, and analysis flows before release.",
    ],
    decisions: [
      {
        title: "Debounced search instead of request-per-keystroke",
        detail:
          "Comment search waits until typing pauses before querying. This cut the number of API calls and kept results from flickering as the user typed.",
      },
      {
        title: "Time-saved value calculated from a per-task estimate",
        detail:
          "Each upload is credited with the manual steps it replaces, such as file preparation, per-platform form filling, and status checks. The estimate is shown to the user, which makes the automation's value visible rather than assumed.",
      },
    ],
    challenges: [
      {
        issue: "Comparing channels that report metrics in different shapes.",
        fix: "Normalized each platform's response into one common shape before aggregating, so the analysis view could treat all channels the same way.",
      },
      {
        issue: "Bugs that only appeared across the full upload-to-analysis path.",
        fix: "Tested the complete flow end to end, not just individual screens, which surfaced state and timing issues that unit-level checks missed.",
      },
    ],
    learnings: [
      "Users trust automation more when it shows its own value. The time-saved view turned a background feature into something people could point to.",
      "Each social platform's API behaves differently. Normalizing responses early kept the rest of the app simple.",
    ],
  },
},
];

export const getProject = (slug: string) => PROJECTS.find((p) => p.slug === slug);