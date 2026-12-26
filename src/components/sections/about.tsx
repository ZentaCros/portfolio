import Image from "next/image";
import { FaYoutube } from "react-icons/fa";
import { CopyLink } from "@/components/copy-link";
import { ArrowUpRight } from "@/components/icons";
import { socials, timeline, toolbox } from "@/data/site";

const extras = [
  "Led a team of 8 at a free medical camp with Qarshi Foundation (Jan 2026): registration, data entry and a documentary video, for 200+ patients.",
  "Led a six-person Software Engineering project: an AI-based medicine recommendation system.",
  "IELTS Academic 6.5 (CEFR B2), December 2026. English, Urdu and Punjabi.",
];

export function AboutContent() {
  return (
    <section id="about-me" className="pb-20 pt-12 sm:pb-28 sm:pt-16">
      <div className="container-x">
        <div id="story" className="grid scroll-mt-24 gap-12 lg:grid-cols-[minmax(0,0.78fr)_minmax(0,1.22fr)] lg:gap-16">
          <div data-reveal>
            <div className="relative overflow-hidden rounded-[1.5rem] border border-line">
              <Image
                src="/images/profile.webp"
                alt="Muhammad Hamza Azeem"
                width={960}
                height={938}
                sizes="(min-width: 1024px) 34vw, 100vw"
                className="aspect-[4/5] h-auto w-full object-cover object-[50%_20%]"
                loading="eager"
                fetchPriority="high"
              />
              <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-3 bg-gradient-to-t from-black/70 to-transparent p-4 pt-12">
                <span className="whitespace-nowrap font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-white/90">Muhammad Hamza Azeem</span>
                <span className="hidden whitespace-nowrap font-mono text-[0.6875rem] text-white/70 sm:inline">BS (Hons) Data Science</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-12">
            <div className="prose-site max-w-[40rem] text-[1.125rem] leading-relaxed text-muted" data-reveal>
              <div className="mb-5 flex items-center gap-3">
                <p className="label">My story</p>
                <CopyLink id="story" label="story" />
              </div>
              <p>
                I grew up in Gujranwala and graduated with a BS (Hons) in Data Science from GIFT University in 2026. I
                led our five-person final-year project on deforestation detection and land-cover mapping, then kept
                going after it was graded: the domain adaptation part grew into the 108-run study above.
              </p>
              <p>
                I care about numbers being right. In my papers, every figure and table is generated from the result
                files, and the repositories include the scripts that check them.
              </p>
              <p>
                <span className="text-fg">Now:</span> a follow-up study on domain adaptation for deforestation
                detection.
              </p>
            </div>

            <div id="experience" className="scroll-mt-24" data-reveal>
            <div className="mb-4 flex items-center gap-3">
              <p className="label">Experience and education</p>
              <CopyLink id="experience" label="experience" />
            </div>
            <ol className="border-t border-line">
              {timeline.map((t) => (
                <li key={t.what} className="grid gap-2 border-b border-line py-6 sm:grid-cols-[10rem_minmax(0,1fr)] sm:gap-8">
                  <span className="font-mono text-xs text-muted sm:pt-1">{t.when}</span>
                  <div>
                    <p className="text-[1.0625rem] font-medium tracking-tight text-fg">
                      {t.what} <span className="font-normal text-muted">· {t.where}</span>
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted">{t.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
            </div>

            <ul className="grid gap-3" data-reveal>
              {extras.map((e) => (
                <li key={e} className="flex gap-3 text-sm leading-relaxed text-muted">
                  <span className="mt-[0.55rem] size-1 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                  {e}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* ------------------------------------------------------------ toolbox */}
        <div id="toolbox" className="mt-16 scroll-mt-24 sm:mt-24" data-reveal>
          <div className="flex items-center gap-3">
            <p className="label">Toolbox</p>
            <CopyLink id="toolbox" label="toolbox" />
          </div>
          <div className="mt-6 grid gap-px overflow-hidden rounded-[1.25rem] border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {toolbox.map((g) => (
              <div key={g.group} className="bg-surface p-6">
                <p className="text-sm font-medium text-fg">{g.group}</p>
                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {g.items.map((it) => (
                    <li key={it} className="chip">
                      {it}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* ------------------------------------------------------------ beyond code */}
        <div id="off-the-clock" className="mt-16 grid scroll-mt-24 gap-10 border-t border-line pt-12 sm:mt-24 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16" data-reveal>
          <div>
            <div className="flex items-center gap-3">
              <p className="label">Off the clock</p>
              <CopyLink id="off-the-clock" label="section" />
            </div>
            <h3 className="mt-4 font-display text-[clamp(1.8rem,3.2vw,2.6rem)] leading-[1.06]">
              I also <em className="text-accent-ink">make videos</em>.
            </h3>
            <p className="mt-5 max-w-[32rem] text-[1.0625rem] leading-relaxed text-muted">
              I&apos;ve edited videos for clients on Fiverr, and I run two YouTube channels: a personal one where I talk
              about all kinds of things, and a gaming one.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              { ...socials.youtube, logo: "/images/yt-personal.webp", blurb: "Personal channel, all kinds of videos. Its own tagline: “I yap a lot (on camera).”" },
              { ...socials.youtubeGaming, logo: "/images/yt-gaming.webp", blurb: "Gaming channel." },
            ].map((ch) => (
              <a
                key={ch.href}
                href={ch.href}
                target="_blank"
                rel="noopener"
                className="card group flex flex-col justify-between gap-8 p-6 transition-colors hover:border-line-strong"
              >
                <div className="flex items-start justify-between">
                  <span className="relative">
                    <Image src={ch.logo} alt={`${ch.handle} channel logo`} width={240} height={240} className="size-20 rounded-full border border-line-strong object-cover" />
                    <span className="absolute -bottom-1 -right-1 grid size-7 place-items-center rounded-full border-2 border-surface bg-[#ff0033]">
                      <FaYoutube className="size-3.5 text-white" aria-hidden="true" />
                    </span>
                  </span>
                  <ArrowUpRight className="size-4 text-muted transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-fg" />
                </div>
                <div>
                  <p className="text-lg font-medium tracking-tight">{ch.handle}</p>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{ch.blurb}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
