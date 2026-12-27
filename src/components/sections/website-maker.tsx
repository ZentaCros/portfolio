import Image from "next/image";
import Link from "next/link";
import { FaLinkedin } from "react-icons/fa";
import { ArrowUpRight } from "@/components/icons";
import { socials } from "@/data/site";

/** The photo in this block. Hamza picks it; change the file name here to swap it. */
const photo = { src: "/images/profile.webp", alt: "Muhammad Hamza Azeem" };

/** Short "who I am" block on /websites, for business owners who arrive from a message. */
export function WebsiteMaker() {
  return (
    <section id="who-builds-these" className="scroll-mt-24 pt-10 sm:pt-12">
      <div className="container-x">
        <div className="card flex flex-col gap-5 p-6 sm:flex-row sm:items-center sm:gap-7 sm:p-7" data-reveal>
          <span className="relative size-20 shrink-0 overflow-hidden rounded-full border border-line-strong sm:size-24">
            <Image src={photo.src} alt={photo.alt} fill sizes="6rem" className="object-cover object-[50%_22%]" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="label">Who builds these</p>
            <h2 className="mt-1.5 font-display text-[1.5rem] leading-tight">Hi, I&apos;m Hamza Azeem.</h2>
            <p className="mt-2 max-w-[44rem] text-[0.9375rem] leading-relaxed text-muted">
              I design websites for small businesses, build them with AI coding tools and test every page on real phones.
              It all happens over chat and email, no calls needed. You see the finished site before you pay, and the web
              address is registered in your own name.
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-3 sm:flex-col">
            <a href={socials.linkedin.href} target="_blank" rel="noopener" className="btn btn-ghost h-10 text-sm">
              <FaLinkedin className="size-4" aria-hidden="true" /> LinkedIn
            </a>
            <Link href="/services#web" className="btn btn-ghost h-10 text-sm">
              Website packages <ArrowUpRight className="size-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
