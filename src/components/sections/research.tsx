import Image from "next/image";
import { CopyLink } from "@/components/copy-link";
import { ExpandItem, ExpandList } from "@/components/expand-list";
import { TransferExplorer } from "@/components/transfer-explorer";
import { MapCompare } from "@/components/map-compare";
import { ArrowUpRight } from "@/components/icons";
import paperA from "@/data/paper-a.json";
import prithvi from "@/data/prithvi.json";

function Status({ children, live = false }: { children: React.ReactNode; live?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-line-strong px-3 py-1 text-xs text-fg">
      <span className={`size-1.5 rounded-full ${live ? "pulse-dot bg-accent" : "bg-fg/50"}`} aria-hidden="true" />
      {children}
    </span>
  );
}

function ExtLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener" className="btn btn-ghost h-10 text-sm">
      {children} <ArrowUpRight />
    </a>
  );
}

type StudySummaryProps = {
  number: string;
  place: string;
  title: string;
  tagline: string;
  statuses: React.ReactNode;
  metrics: { value: string; label: string }[];
  thumb: { src: string; alt: string };
};

/** The always-visible part of a study in the list. */
function StudySummary({ number, place, title, tagline, statuses, metrics, thumb }: StudySummaryProps) {
  return (
    <div className="grid gap-6 md:grid-cols-[minmax(0,1fr)_17rem] md:gap-8 lg:grid-cols-[minmax(0,1fr)_21rem]">
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <span className="font-display text-[2.6rem] leading-none text-accent">{number}</span>
          <span className="label !text-accent-ink">
            Study {number} · {place}
          </span>
        </div>
        <h2 className="wdth-mid mt-5 font-display text-[clamp(1.35rem,2.4vw,1.95rem)] leading-[1.15] text-balance">
          {title}
        </h2>
        <p className="mt-3 max-w-[42rem] text-[1rem] leading-relaxed text-muted">{tagline}</p>
        <div className="mt-4 flex flex-wrap items-center gap-2">{statuses}</div>
        <dl className="mt-6 grid max-w-[36rem] grid-cols-3 gap-px overflow-hidden rounded-2xl border border-line bg-line">
          {metrics.map((m) => (
            <div key={m.label} className="bg-surface px-3 py-3 sm:px-4">
              <dt className="sr-only">{m.label}</dt>
              <dd className="font-display text-[1.25rem] leading-none text-fg sm:text-[1.45rem]">{m.value}</dd>
              <dd className="mt-1.5 text-[0.6875rem] leading-snug text-muted">{m.label}</dd>
            </div>
          ))}
        </dl>
      </div>
      <div className="relative order-first aspect-[16/9] overflow-hidden rounded-2xl border border-line bg-bg md:order-none md:aspect-auto md:min-h-full">
        <Image
          src={thumb.src}
          alt={thumb.alt}
          fill
          sizes="(min-width: 1024px) 21rem, (min-width: 768px) 17rem, 90vw"
          className="object-cover"
        />
      </div>
    </div>
  );
}

export function ResearchStudies() {
  const ours = prithvi.models.find((m) => m.name.startsWith("Prithvi"))!;
  const baselines = prithvi.models.filter((m) => m !== ours);
  const bestPatch = Math.max(...baselines.map((m) => m.patchMiou));
  const bestGuj = Math.max(...baselines.map((m) => m.gujMiou));

  const findingsA = [
    {
      title: "Transfer is directional, and seeds matter.",
      body: "Without adaptation, target F1 runs from 0.131 (PA → RO) to 0.711 (MA → PA). Three seeds of the same RO → PA run give 0.130 to 0.487, as wide as most method effects.",
    },
    {
      title: "BN-TTA helps ranking more than thresholded accuracy.",
      body: "It raises average precision in 14 of 18 paired runs (mean +0.077) but F1 in only 12 of 18 (mean +0.004). On pairs trained on MA it trades precision for recall and F1 falls.",
    },
    {
      title: "FDA at β = 0.01 does nothing on 64 × 64 patches.",
      body: "The swap window is empty at that size. On 512 × 512 scene tiles it raises F1 in 5 of 6 paired runs trained on RO (mean +0.214) and lowers it in 5 of 6 trained on MA.",
    },
    {
      title: "No method wins everywhere.",
      body: "For both MA-source pairs, the unadapted model is the best of the six configurations.",
    },
  ];

  return (
    <section id="studies" className="pb-20 pt-10 sm:pb-28 sm:pt-14">
      <div className="container-x">
        <ExpandList ids={["deforestation-da", "land-cover-punjab"]} noun="studies">
          {/* ------------------------------------------------------------ Study A */}
          <ExpandItem
            id="deforestation-da"
            label="study 01"
            className="tint-cyan"
            summary={
              <StudySummary
                number="01"
                place="Amazon and Cerrado, Brazil"
                title="How much do simple domain adaptation methods help cross-biome deforestation detection?"
                tagline={`${paperA.runs} training runs test two cheap fixes on all six transfers between three Brazilian sites, three seeds each.`}
                statuses={
                  <>
                    <Status live>Submitted · PFG (Springer) · Dec 2026</Status>
                    <Status>Code and all results public</Status>
                  </>
                }
                metrics={[
                  { value: String(paperA.runs), label: "training runs" },
                  { value: "6", label: "train → test transfers" },
                  { value: "3", label: "seeds per run" },
                ]}
                thumb={{
                  src: "/images/thumb-study-01.webp",
                  alt: "A Landsat-8 test window in Pará next to the model's prediction",
                }}
              />
            }
            actions={
              <>
                <ExtLink href="https://github.com/ZentaCros/cross-biome-deforestation-da">
                  Code &amp; all {paperA.runs} results
                </ExtLink>
                <CopyLink id="deforestation-da" label="study" />
              </>
            }
          >
            <div className="grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
              <div>
                <p className="mt-3 font-mono text-xs leading-relaxed text-muted">
                  Landsat-8 · Pará, Rondônia, Maranhão (Brazil) · PyTorch · 108 runs
                </p>
                <div className="prose-site mt-6 text-[1.0625rem] leading-relaxed text-muted">
                  <p>
                    A change-detection model trained in one part of the Amazon loses accuracy in another. I tested the two
                    cheapest fixes, re-estimating batch-norm statistics at test time (BN-TTA) and Fourier domain adaptation
                    (FDA), on all six transfers between three sites, with three seeds each.
                  </p>
                  <p>
                    The model is a 9.55M-parameter encoder-decoder with an evidential (Dirichlet) output, so each pixel gets
                    an uncertainty in a single forward pass.
                  </p>
                </div>
              </div>

              <ol className="grid gap-px overflow-hidden rounded-[1.25rem] border border-line bg-line sm:grid-cols-2">
                {findingsA.map((f, i) => (
                  <li key={f.title} className="bg-surface p-5 sm:p-6">
                    <span className="font-mono text-xs text-accent-ink">0{i + 1}</span>
                    <p className="mt-3 text-[0.9375rem] font-medium leading-snug text-fg">{f.title}</p>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{f.body}</p>
                  </li>
                ))}
              </ol>
            </div>

            <div id="results-explorer" className="mt-12 scroll-mt-24">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <p className="label flex items-center gap-3">
                  Explore the results <CopyLink id="results-explorer" label="results table" />
                </p>
                <p className="text-xs text-muted">Pick a method. Each cell is one train → test transfer.</p>
              </div>
              <TransferExplorer />
            </div>

            <figure className="mt-12">
              <div className="overflow-hidden rounded-[1.25rem] border border-line bg-white p-2 sm:p-4">
                <Image
                  src="/images/paper-a-qualitative.webp"
                  alt="Predictions in a Pará test window: the image, the reference, the source-only prediction and the adapted prediction, for two transfers"
                  width={1800}
                  height={1080}
                  sizes="(min-width: 1240px) 1176px, 100vw"
                  className="h-auto w-full"
                />
              </div>
              <figcaption className="mt-3 max-w-[52rem] text-[0.8125rem] leading-relaxed text-muted">
                <span className="font-mono text-fg">Fig.</span> A 9 × 9 km test window in Pará, for the seed with the median
                effect. (a) BN-TTA turns most missed deforestation into detections but adds false alarms. (b) FDA removes
                most of the false alarms, while the misses remain. Drawn in code from the study data.
              </figcaption>
            </figure>
          </ExpandItem>

          {/* ------------------------------------------------------------ Study B */}
          <ExpandItem
            id="land-cover-punjab"
            label="study 02"
            summary={
              <StudySummary
                number="02"
                place="Lahore and Gujranwala, Pakistan"
                title="Fine-tuning an Earth-observation foundation model to map land cover in Punjab"
                tagline={`A ${prithvi.params.totalM}M-parameter model fine-tuned on a 6 GB laptop GPU, then tested on a city it never saw.`}
                statuses={
                  <>
                    <Status>Final-year project · graded A</Status>
                    <Status>Code public</Status>
                  </>
                }
                metrics={[
                  { value: `+${(ours.gujMiou - bestGuj).toFixed(2)} pp`, label: "zero-shot mIoU on Gujranwala" },
                  { value: `${prithvi.params.totalM}M`, label: "parameters in the model" },
                  { value: `${prithvi.params.pct.toFixed(1)}%`, label: "of them trained (LoRA)" },
                ]}
                thumb={{ src: "/images/thumb-study-02.webp", alt: "The model's 2026 land-cover map of Lahore" }}
              />
            }
            actions={
              <>
                <ExtLink href="https://greenwatch-dashboard.vercel.app">Live dashboard</ExtLink>
                <ExtLink href="https://github.com/ZentaCros/prithvi-lulc-punjab">Code</ExtLink>
                <CopyLink id="land-cover-punjab" label="study" />
              </>
            }
          >
            <div className="grid gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-16">
              <div className="lg:order-2">
                <p className="mt-3 font-mono text-xs leading-relaxed text-muted">
                  Sentinel-2 · Lahore &amp; Gujranwala · Prithvi-EO 2.0 + LoRA · one RTX 4050 (6 GB)
                </p>
                <div className="prose-site mt-6 text-[1.0625rem] leading-relaxed text-muted">
                  <p>
                    I adapted NASA and IBM&apos;s Prithvi-EO 2.0 ({prithvi.params.totalM}M parameters) to map five land-cover
                    classes from 11-band Sentinel-2 imagery of Lahore. LoRA (rank 64) on 16 frozen blocks plus 8 unfrozen
                    blocks trains {prithvi.params.trainableM}M parameters ({prithvi.params.pct.toFixed(1)}%), small enough
                    for a 6 GB laptop GPU with mixed precision.
                  </p>
                  <p>
                    I compared it with U-Net, DeepLabV3+ and MiT-B2 + FPN, then ran every model on Gujranwala, a city none of
                    them saw in training.
                  </p>
                </div>

                <div className="mt-8 overflow-hidden rounded-[1.25rem] border border-line">
                  <table className="w-full text-left text-sm">
                    <caption className="sr-only">mIoU of the four models</caption>
                    <thead className="bg-bg-2">
                      <tr className="text-[0.6875rem] uppercase tracking-[0.12em] text-muted">
                        <th scope="col" className="px-4 py-3 font-normal">
                          Model
                        </th>
                        <th scope="col" className="px-4 py-3 text-right font-normal">
                          Lahore test
                          <span className="block normal-case tracking-normal text-faint">mIoU, 3 seeds</span>
                        </th>
                        <th scope="col" className="px-4 py-3 text-right font-normal">
                          Gujranwala
                          <span className="block normal-case tracking-normal text-faint">zero-shot mIoU</span>
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-line">
                      {prithvi.models.map((m) => {
                        const isOurs = m === ours;
                        return (
                          <tr key={m.name} className={isOurs ? "bg-accent-soft" : ""}>
                            <th scope="row" className={`px-4 py-3 font-normal ${isOurs ? "text-fg" : "text-muted"}`}>
                              {m.name}
                              <span className="block text-[0.6875rem] text-faint">{m.encoder}</span>
                            </th>
                            <td className={`px-4 py-3 text-right font-mono ${isOurs ? "text-fg" : "text-muted"}`}>
                              {m.patchMiou.toFixed(2)}
                              <span className="text-[0.6875rem] text-faint"> ±{m.patchMiouSd.toFixed(2)}</span>
                            </td>
                            <td className={`px-4 py-3 text-right font-mono ${isOurs ? "text-fg" : "text-muted"}`}>
                              {m.gujMiou.toFixed(2)}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
                <p className="mt-3 text-[0.75rem] leading-relaxed text-muted">
                  +{(ours.patchMiou - bestPatch).toFixed(2)} pp over the best baseline on Lahore test patches and +
                  {(ours.gujMiou - bestGuj).toFixed(2)} pp zero-shot on Gujranwala (full city, seed 42). Labels are ESA
                  WorldCover 2021 remapped to five classes, so accuracy here means agreement with WorldCover; change areas
                  are model estimates, not yet checked against independent reference points.
                </p>
              </div>

              <div className="lg:order-1">
                <MapCompare />
              </div>
            </div>
          </ExpandItem>
        </ExpandList>
      </div>
    </section>
  );
}
