export type LinkIconName =
  | "projects"
  | "resume"
  | "github"
  | "linkedin"
  | "email"
  | "instagram"
  | "phone"
  | "ai"
  | "location"
  | "company"
  | "globe"
  | "layout"
  | "layers"
  | "external"
  | "check"
  | "code"
  | "database"
  | "tools"
  | "education";

type LinkIconProps = {
  name: LinkIconName;
  className?: string;
};

export default function LinkIcon({ name, className = "h-4 w-4" }: LinkIconProps) {
  const sharedProps = {
    "aria-hidden": true,
    className,
    fill: "none",
    focusable: false,
    viewBox: "0 0 24 24",
  } as const;

  switch (name) {
    case "projects":
      return (
        <svg {...sharedProps} stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3.75 6.75h6l2 2h8.5v9.5h-16.5z" />
          <path d="M3.75 6.75v-1.5h6l2 2" />
        </svg>
      );
    case "resume":
      return (
        <svg {...sharedProps} stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <path d="M6.75 3.75h7.5l4.5 4.5v12h-12z" />
          <path d="M14.25 3.75v4.5h4.5M9.75 12h6M9.75 15.75h6" />
        </svg>
      );
    case "github":
      return (
        <svg {...sharedProps} fill="currentColor">
          <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.1c-3.1.67-3.76-1.32-3.76-1.32-.5-1.28-1.23-1.62-1.23-1.62-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15 1 1.7 2.61 1.2 3.25.92.1-.72.39-1.2.71-1.48-2.48-.28-5.09-1.24-5.09-5.52 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.05 1.15a10.6 10.6 0 0 1 5.55 0c2.11-1.45 3.05-1.15 3.05-1.15.61 1.54.23 2.68.11 2.96.72.78 1.15 1.78 1.15 3 0 4.29-2.61 5.24-5.1 5.51.4.35.76 1.03.76 2.08v3.08c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />
        </svg>
      );
    case "linkedin":
      return (
        <svg {...sharedProps} fill="currentColor">
          <path d="M5.2 3.5a1.8 1.8 0 1 0 0 3.6 1.8 1.8 0 0 0 0-3.6ZM3.65 8.6h3.1v11.8h-3.1zM9 8.6h2.97v1.61h.04a3.26 3.26 0 0 1 2.94-1.62c3.14 0 3.72 2.07 3.72 4.76v7.05h-3.1v-6.25c0-1.49-.03-3.4-2.07-3.4-2.07 0-2.39 1.62-2.39 3.29v6.36H9z" />
        </svg>
      );
    case "email":
      return (
        <svg {...sharedProps} stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3.5" y="5.5" width="17" height="13" rx="2" />
          <path d="m4.5 7 7.5 5.5L19.5 7" />
        </svg>
      );
    case "instagram":
      return (
        <svg {...sharedProps} stroke="currentColor" strokeWidth="1.7">
          <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.8" r=".8" fill="currentColor" stroke="none" />
        </svg>
      );
    case "phone":
      return (
        <svg {...sharedProps} stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <path d="M7.1 3.75h2.4l1.2 4.1-1.8 1.8a15 15 0 0 0 5.45 5.45l1.8-1.8 4.1 1.2v2.4a2 2 0 0 1-2.2 2A16.3 16.3 0 0 1 5.1 5.95a2 2 0 0 1 2-2.2Z" />
        </svg>
      );
    case "ai":
      return (
        <svg {...sharedProps} stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <path d="m12 3 1.75 5.25L19 10l-5.25 1.75L12 17l-1.75-5.25L5 10l5.25-1.75L12 3Z" />
          <path d="m19 15 .9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9L19 15Z" />
          <path d="m5 2 .7 1.3L7 4l-1.3.7L5 6l-.7-1.3L3 4l1.3-.7L5 2Z" />
        </svg>
      );
    case "location":
      return (
        <svg {...sharedProps} stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z" />
          <circle cx="12" cy="10" r="2.25" />
        </svg>
      );
    case "company":
      return (
        <svg {...sharedProps} stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3.5" y="7" width="17" height="13" rx="2" />
          <path d="M9 7V5a1.5 1.5 0 0 1 1.5-1.5h3A1.5 1.5 0 0 1 15 5v2M3.5 12h17M10 12v2h4v-2" />
        </svg>
      );
    case "globe":
      return (
        <svg {...sharedProps} stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18" />
        </svg>
      );
    case "layout":
      return (
        <svg {...sharedProps} stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="4" width="18" height="16" rx="2" />
          <path d="M3 9h18M9 9v11" />
        </svg>
      );
    case "layers":
      return (
        <svg {...sharedProps} stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <path d="m12 3 9 5-9 5-9-5 9-5Z" />
          <path d="m3 12 9 5 9-5M3 16l9 5 9-5" />
        </svg>
      );
    case "external":
      return (
        <svg {...sharedProps} stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <path d="M14 4h6v6M20 4l-9 9" />
          <path d="M18 13v5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h5" />
        </svg>
      );
    case "check":
      return (
        <svg {...sharedProps} stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <path d="m5 12 4 4L19 6" />
        </svg>
      );
    case "code":
      return (
        <svg {...sharedProps} stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <path d="m8 8-4 4 4 4m8-8 4 4-4 4m-3-11-2 14" />
        </svg>
      );
    case "database":
      return (
        <svg {...sharedProps} stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <ellipse cx="12" cy="5" rx="8" ry="3" />
          <path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3" />
        </svg>
      );
    case "tools":
      return (
        <svg {...sharedProps} stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <path d="M14.5 6.5a5 5 0 0 0-6.7 6.7l-4.6 4.6a2.1 2.1 0 0 0 3 3l4.6-4.6a5 5 0 0 0 6.7-6.7l-3.1 3.1-3-3 3.1-3.1Z" />
        </svg>
      );
    case "education":
      return (
        <svg {...sharedProps} stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <path d="m2.5 9 9.5-5 9.5 5-9.5 5-9.5-5Z" />
          <path d="M6.5 11v5c3.4 2.5 7.6 2.5 11 0v-5M21.5 9v6" />
        </svg>
      );
  }
}
