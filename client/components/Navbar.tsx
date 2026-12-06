import { NAV_ITEMS } from "@/data/navbar";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/5 bg-zinc-950/75 backdrop-blur-md">
      <div className="site-container">
        <nav
          aria-label="Primary navigation"
          className="flex h-14 items-center justify-between"
        >
          <a
            href="#top"
            className="font-mono text-sm font-semibold tracking-tight text-foreground"
          >
            Siddhant<span className="text-muted">.Developer</span>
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

        </nav>
      </div>
    </header>
  );
}
