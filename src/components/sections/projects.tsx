import Image from "next/image";
import { CopyLink } from "@/components/copy-link";
import { ExpandItem, ExpandList } from "@/components/expand-list";
import { ArrowUpRight } from "@/components/icons";
import { featuredProjects, moreProjects, type Project } from "@/data/site";

const projects = [...featuredProjects, ...moreProjects];

function ExtLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener" className="btn btn-ghost h-11 text-sm">
      {children} <ArrowUpRight />
    </a>
  );
}

function Stack({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-1.5" aria-label="Tools used">
      {items.map((s) => (
        <li key={s} className="chip">
          {s}
        </li>
      ))}
    </ul>
  );
}

/** Right-hand tile of a closed row: the screenshot, or the headline number, or the tools. */
function SummaryTile({ project, eager }: { project: Project; eager: boolean }) {
  if (project.image) {
    return (
      <div className="relative order-first aspect-[16/9] overflow-hidden rounded-2xl border border-line bg-bg md:order-none md:aspect-auto md:min-h-full">
        <Image
          src={project.image.src}
          alt={project.image.alt}
          fill
          loading={eager ? "eager" : "lazy"}
          fetchPriority={eager ? "high" : "auto"}
          sizes="(min-width: 1024px) 19rem, (min-width: 768px) 15rem, 90vw"
          className="object-cover object-top"
        />
      </div>
    );
  }
  return (
    <div className="relative hidden flex-col justify-end overflow-hidden rounded-2xl border border-line bg-bg-2 p-5 md:flex">
      <div className="grid-bg pointer-events-none absolute inset-0 opacity-70" aria-hidden="true" />
      {project.stat ? (
        <p className="relative">
          <span className="block font-display text-[2.4rem] leading-none text-accent-ink">{project.stat.value}</span>
          <span className="mt-2 block text-xs leading-snug text-muted">{project.stat.label}</span>
        </p>
      ) : (
        <p className="relative">
          <span className="label">Built with</span>
          <span className="mt-2 block font-mono text-[0.8125rem] leading-relaxed text-fg">{project.stack.join(" · ")}</span>
        </p>
      )}
    </div>
  );
}

function ProjectSummary({ project, number, eager }: { project: Project; number: string; eager: boolean }) {
  return (
    <div className="grid gap-6 md:grid-cols-[minmax(0,1fr)_15rem] md:gap-8 lg:grid-cols-[minmax(0,1fr)_19rem]">
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <span className="font-display text-[2.2rem] leading-none text-accent">{number}</span>
          <span className="label !text-accent-ink">{project.kicker}</span>
        </div>
        <h2 className="mt-4 font-display text-[clamp(1.4rem,2.4vw,1.9rem)] leading-[1.12]">{project.title}</h2>
        <p className="mt-3 max-w-[40rem] text-[1rem] leading-relaxed text-muted">{project.tagline}</p>
        <div className="mt-5">
          <Stack items={project.stack} />
        </div>
      </div>
      <SummaryTile project={project} eager={eager} />
    </div>
  );
}

/** Everything about one project, shown when its row is open. */
function ProjectDetails({ project }: { project: Project }) {
  return (
    <div className={`grid gap-8 ${project.image ? "lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-12" : ""}`}>
      <div className="max-w-[46rem]">
        <p className="label">About this project</p>
        <p className="mt-3 text-[1.0625rem] leading-relaxed text-muted">{project.description}</p>
        {project.stat ? (
          <p className="mt-6 flex items-baseline gap-3 rounded-2xl border border-line bg-surface p-4">
            <span className="font-display text-3xl leading-none text-accent-ink">{project.stat.value}</span>
            <span className="text-sm leading-snug text-muted">{project.stat.label}</span>
          </p>
        ) : null}
        <p className="label mt-8">Tools</p>
        <div className="mt-3">
          <Stack items={project.stack} />
        </div>
        {project.links.length ? (
          <>
            <p className="label mt-8">Links</p>
            <div className="mt-3 flex flex-wrap gap-3">
              {project.links.map((l) => (
                <ExtLink key={l.href} href={l.href}>
                  {l.label}
                </ExtLink>
              ))}
            </div>
          </>
        ) : null}
      </div>
      {project.image ? (
        <div className="overflow-hidden rounded-[1.25rem] border border-line bg-bg">
          <Image
            src={project.image.src}
            alt={project.image.alt}
            width={project.image.width}
            height={project.image.height}
            sizes="(min-width: 1240px) 40rem, 100vw"
            className="h-auto w-full"
          />
        </div>
      ) : null}
    </div>
  );
}

export function ProjectList() {
  return (
    <section id="all-projects" className="pb-20 pt-10 sm:pb-28 sm:pt-14">
      <div className="container-x">
        <ExpandList ids={projects.map((p) => p.id)} noun="projects">
          {projects.map((p, i) => {
            const firstLink = p.links[0];
            return (
              <ExpandItem
                key={p.id}
                id={p.id}
                label={p.title}
                summary={<ProjectSummary project={p} number={String(i + 1).padStart(2, "0")} eager={i === 0} />}
                actions={
                  <>
                    {firstLink ? <ExtLink href={firstLink.href}>{firstLink.label}</ExtLink> : null}
                    <CopyLink id={p.id} label="project" />
                  </>
                }
              >
                <ProjectDetails project={p} />
              </ExpandItem>
            );
          })}
        </ExpandList>
      </div>
    </section>
  );
}
