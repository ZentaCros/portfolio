import Link from "next/link";
import { ArrowUp, Mark } from "@/components/icons";
import { nav, site } from "@/data/site";

export function Footer() {
  return (
    <footer data-ink className="tone-ink border-t border-line">
      <div className="container-x grid gap-10 py-12 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end">
        <div>
          <Link href="/" className="inline-flex items-center gap-3" aria-label="Home">
            <Mark className="size-7 text-fg" />
            <span className="font-medium tracking-tight">{site.name}</span>
          </Link>
          <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="link-u hover:text-fg">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted">
          <span>© {new Date().getFullYear()} {site.name}</span>
          <a href="https://github.com/ZentaCros/portfolio" target="_blank" rel="noopener" className="link-u hover:text-fg">
            Source on GitHub
          </a>
          <a href="#main" className="inline-flex items-center gap-1.5 hover:text-fg">
            Back to top <ArrowUp className="size-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
