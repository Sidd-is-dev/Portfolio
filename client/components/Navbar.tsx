import { NAV_ITEMS } from "@/data/navbar";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/5 bg-zinc-950/75 backdrop-blur-md">
      <div className="site-container">
        <nav
          aria-label="Primary navigation"
          className="flex h-16 items-center justify-between"
        >
          <a
            href="#top"
            className="font-mono text-sm font-semibold tracking-tight text-foreground"
          >
            siddhant<span className="text-muted">.dev</span>
          </a>

          <ul className="hidden items-center gap-7 text-sm text-muted md:flex">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="transition-colors hover:text-foreground"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <a
            href="#contact"
            className="rounded-md border border-white/10 px-3.5 py-1.5 text-sm font-medium text-foreground transition-colors hover:border-white/20 hover:bg-white/5"
          >
            Get in Touch
          </a>
        </nav>
      </div>
    </header>
  );
}
