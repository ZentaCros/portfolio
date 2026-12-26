import { FaDiscord, FaGithub, FaInstagram, FaLinkedin } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { CopyButton } from "@/components/copy-button";
import { CopyLink } from "@/components/copy-link";
import { LocalTime } from "@/components/local-time";
import { ArrowUpRight } from "@/components/icons";
import { ResumeButtons } from "@/components/resume-buttons";
import { site, socials } from "@/data/site";

const links = [
  { ...socials.linkedin, Icon: FaLinkedin },
  { ...socials.github, Icon: FaGithub },
  { ...socials.x, Icon: FaXTwitter },
  { ...socials.instagram, Icon: FaInstagram },
];

export function Contact() {
  return (
    <section id="contact" data-ink className="tone-ink relative min-h-[80dvh] overflow-hidden pb-20 pt-32 sm:pb-28 sm:pt-36">
      <div className="grid-bg pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="glow pointer-events-none absolute -left-40 top-20 size-[42rem] opacity-60" aria-hidden="true" />
      <div className="container-x relative">
        <div className="flex items-center gap-3">
          <span className="module-tag">
            <b>06</b>
            <span className="text-faint">/</span>
            Contact
          </span>
          <CopyLink id="contact" label="page" />
        </div>
        <h1 className="rise-soft mt-6 font-display text-[clamp(3rem,10vw,7.5rem)] leading-[0.95]">
          Let&apos;s <em className="text-accent-ink">talk</em>.
        </h1>

        <div id="email" className="rise-soft mt-10 flex scroll-mt-24 flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center" style={{ "--rise-delay": "120ms" } as React.CSSProperties}>
          <a
            href={`mailto:${site.email}`}
            className="link-u font-display text-[clamp(1.25rem,3.4vw,2.3rem)] leading-tight text-fg [overflow-wrap:anywhere]"
          >
            {site.email}
          </a>
          <div className="flex flex-wrap gap-2">
            <CopyButton value={site.email} label="Copy email" className="btn btn-ghost h-10 text-sm" />
            <ResumeButtons size="md" />
          </div>
        </div>

        <ul id="elsewhere" className="rise-soft mt-12 grid scroll-mt-24 gap-px overflow-hidden rounded-[1.25rem] border border-line bg-line sm:mt-16 sm:grid-cols-2 lg:grid-cols-5" style={{ "--rise-delay": "200ms" } as React.CSSProperties}>
          {links.map(({ label, handle, href, Icon }) => (
            <li key={href} className="bg-bg">
              <a href={href} target="_blank" rel="noopener" className="group flex h-full items-center justify-between gap-4 p-5 transition-colors hover:bg-surface">
                <span className="flex items-center gap-3">
                  <Icon className="size-5 text-fg" aria-hidden="true" />
                  <span>
                    <span className="block text-sm text-fg">{label}</span>
                    <span className="block text-xs text-muted">{handle}</span>
                  </span>
                </span>
                <ArrowUpRight className="size-4 text-muted transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-fg" />
              </a>
            </li>
          ))}
          <li className="bg-bg sm:col-span-2 lg:col-span-1">
            <CopyButton
              value={socials.discord.handle}
              className="flex h-full w-full items-center gap-4 p-5 text-left transition-colors hover:bg-surface"
            >
              <span className="flex items-center gap-3">
                <FaDiscord className="size-5 text-fg" aria-hidden="true" />
                <span>
                  <span className="block text-sm text-fg">{socials.discord.label}</span>
                  <span className="block text-xs text-muted">{socials.discord.handle} · copy</span>
                </span>
              </span>
            </CopyButton>
          </li>
        </ul>

        <p className="rise-soft mt-14 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted" style={{ "--rise-delay": "260ms" } as React.CSSProperties}>
          <span className="pulse-dot size-1.5 rounded-full bg-accent" aria-hidden="true" />
          Based in {site.location}
          <span className="text-faint">·</span>
          <span>
            <LocalTime timeZone={site.timeZone} /> local time (UTC+5)
          </span>
        </p>
      </div>
    </section>
  );
}
