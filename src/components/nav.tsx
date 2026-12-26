"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { CloseIcon, FileIcon, Mark, MenuIcon } from "@/components/icons";
import { ResumeButtons } from "@/components/resume-buttons";
import { nav, site } from "@/data/site";

export function Nav() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [ink, setInk] = useState(true); // the bar takes the tone of the band under it
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        setScrolled(window.scrollY > 12);
        const y = 32;
        let over = false;
        document.querySelectorAll<HTMLElement>("[data-ink]").forEach((el) => {
          const r = el.getBoundingClientRect();
          if (r.top <= y && r.bottom >= y) over = true;
        });
        setInk(over);
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`));

  return (
    <header className={`fixed inset-x-0 top-0 z-50 text-fg ${ink && !open ? "tone-ink !bg-transparent" : ""}`}>
      <div
        className={`transition-[background-color,border-color,backdrop-filter] duration-300 ${
          scrolled || open ? "border-b border-line bg-bg/80 backdrop-blur-xl" : "border-b border-transparent"
        }`}
      >
        <nav className="container-x flex h-16 items-center gap-6" aria-label="Main">
          <Link href="/" className="group mr-auto flex items-center gap-2.5" aria-label={`${site.shortName}, home`} onClick={() => setOpen(false)}>
            <Mark className="size-7 text-fg transition-transform duration-300 group-hover:-rotate-6" />
            <span className="text-[0.9375rem] font-medium tracking-tight">{site.shortName}</span>
          </Link>

          <ul className="hidden items-center gap-1 lg:flex">
            {[{ href: "/", label: "Home" }, ...nav].map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`relative rounded-full px-3 py-1.5 text-sm transition-colors ${
                    isActive(item.href) ? "text-fg" : "text-muted hover:text-fg"
                  }`}
                  aria-current={isActive(item.href) ? "page" : undefined}
                >
                  {item.label}
                  <span
                    className={`absolute inset-x-3 -bottom-0.5 h-px bg-accent transition-transform duration-300 ${
                      isActive(item.href) ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <ResumeButtons size="sm" className="hidden sm:inline-flex" />
            <button
              type="button"
              className="grid size-9 place-items-center rounded-full border border-line text-fg lg:hidden"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
            >
              {open ? <CloseIcon /> : <MenuIcon />}
            </button>
          </div>
        </nav>
      </div>

      <div
        id="mobile-menu"
        className={`fixed inset-x-0 top-16 bottom-0 overflow-y-auto border-t border-line bg-bg transition-opacity duration-300 lg:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        hidden={!open}
      >
        <ul className="container-x flex flex-col pt-4">
          {[{ href: "/", label: "Home" }, ...nav].map((item, i) => (
            <li key={item.href} className="border-b border-line">
              <Link
                href={item.href}
                onClick={() => setOpen(false)}
                className={`flex items-baseline justify-between py-4 font-display text-[1.7rem] ${
                  isActive(item.href) ? "text-accent-ink" : ""
                }`}
              >
                {item.label}
                <span className="label">{String(i).padStart(2, "0")}</span>
              </Link>
            </li>
          ))}
          <li className="pt-8">
            <a href={site.resume} target="_blank" rel="noopener" className="btn btn-primary" onClick={() => setOpen(false)}>
              <FileIcon /> Resume
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
