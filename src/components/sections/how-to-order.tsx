import { CopyButton } from "@/components/copy-button";
import { CopyLink } from "@/components/copy-link";
import { ArrowUpRight } from "@/components/icons";
import { CUSTOM_CODE } from "@/data/services";
import { site, socials } from "@/data/site";
import { customMailto } from "@/lib/order-mail";

const steps = [
  {
    title: "Pick a package",
    body: (
      <>
        Every package has a code, like <code className="font-mono text-fg">WEB-02-S</code>: Websites, package 02, Standard.
      </>
    ),
  },
  {
    title: "Send me the code",
    body: (
      <>
        Press <b className="font-medium text-fg">Ask for this</b> and an email opens with the code and price filled in. Or
        send the code on Discord, Instagram, X or LinkedIn.
      </>
    ),
  },
  {
    title: "Something else?",
    body: (
      <>
        Send <code className="font-mono text-fg">{CUSTOM_CODE}</code> and a few lines about the job. I reply with a fixed
        price based on the nearest package.
      </>
    ),
  },
];

const dmLinks = [socials.instagram, socials.x, socials.linkedin];

/** A short "how to contact me about a package" box at the top of the Services page. */
export function HowToOrder() {
  return (
    <div id="how-to-order" className="mb-12 scroll-mt-24 rounded-[1.5rem] border border-line bg-bg-2/70 p-5 sm:p-7">
      <div className="flex items-center gap-3">
        <p className="label">How to order</p>
        <CopyLink id="how-to-order" label="how to order" />
      </div>
      <ol className="mt-5 grid gap-5 md:grid-cols-3">
        {steps.map((s, i) => (
          <li key={s.title} className="flex gap-4">
            <span className="grid size-8 shrink-0 place-items-center rounded-xl bg-accent-soft font-display text-sm text-accent-ink">
              {i + 1}
            </span>
            <p className="text-sm leading-relaxed text-muted">
              <b className="block font-semibold text-fg">{s.title}</b>
              {s.body}
            </p>
          </li>
        ))}
      </ol>
      <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-line pt-5">
        <a href={customMailto(site.email)} className="btn btn-primary h-10 text-sm">
          Email a custom request <ArrowUpRight className="size-3.5" />
        </a>
        <CopyButton value={socials.discord.handle} copiedLabel="Discord name copied" className="btn btn-ghost h-10 text-sm">
          Discord <span className="font-mono text-muted">{socials.discord.handle}</span>
        </CopyButton>
        {dmLinks.map((s) => (
          <a key={s.href} href={s.href} target="_blank" rel="noopener" className="btn btn-ghost h-10 text-sm">
            {s.label} <ArrowUpRight className="size-3.5" />
          </a>
        ))}
      </div>
    </div>
  );
}
