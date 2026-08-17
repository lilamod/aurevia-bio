import type { LucideIcon } from 'lucide-react'
import { ArrowUpRight, Dna, Syringe, Layers, Activity, ScanLine, Factory } from 'lucide-react'
import SectionHeading from '../components/ui/SectionHeading'
import ScrollReveal from '../components/ui/ScrollReveal'
import TiltCard from '../components/ui/TiltCard'
import MagneticWrapper from '../components/ui/MagneticWrapper'

type Capability = {
  index: string
  icon: LucideIcon
  title: string
  copy: string
  tags: string[]
  glow: string
}

const CAPABILITIES: Capability[] = [
  {
    index: 'CP-01',
    icon: Dna,
    title: 'Genome engineering',
    copy: 'CRISPR 2.0 base and prime editors rewrite single nucleotides without cutting DNA — at scale, in any organism.',
    tags: ['base.edit', 'prime.edit', 'epigenome'],
    glow: 'from-bio-500/25',
  },
  {
    index: 'CP-02',
    icon: Syringe,
    title: 'mRNA & lipid delivery',
    copy: 'Tissue-targeted LNP formulations built on ionizable lipids we design and manufacture entirely in-house.',
    tags: ['ionizable.lipids', 'targeted.lnp'],
    glow: 'from-ion-500/25',
  },
  {
    index: 'CP-03',
    icon: Layers,
    title: 'Protein & antibody design',
    copy: 'Machine-learned antibody discovery and de novo protein scaffolds validated end-to-end before they ever leave the lab.',
    tags: ['de.novo', 'cdr.mining', 'cryo-em'],
    glow: 'from-helix-500/25',
  },
  {
    index: 'CP-04',
    icon: Activity,
    title: 'Cell therapy platforms',
    copy: 'Engineered immune cells that persist, self-regulate and take on solid tumors — the hardest frontier in oncology.',
    tags: ['carp-t', 'solid.tumor', 'switchable'],
    glow: 'from-bio-500/20',
  },
  {
    index: 'CP-05',
    icon: ScanLine,
    title: 'Bioimage & assay analytics',
    copy: 'High-content imaging and automated assays wired straight into our ML training loops — phenotypes become labels.',
    tags: ['live.cell', '10m+ images'],
    glow: 'from-ion-500/20',
  },
  {
    index: 'CP-06',
    icon: Factory,
    title: 'CMC & manufacturing',
    copy: 'Automated fermentation, purification and GMP fill-finish to carry programs from benchmark to bedside without a handoff.',
    tags: ['solo-gmp', 'scale-out'],
    glow: 'from-helix-500/20',
  },
]

export default function Capabilities() {
  return (
    <section id="capabilities" aria-labelledby="capabilities-heading" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          id="capabilities-heading"
          eyebrow="Capabilities"
          title={
            <>
              Full-stack <span className="text-gradient">synthetic biology.</span>
            </>
          }
          description="Six integrated service lines — one contract, one lab, one feedback loop. From a single gene to a commercial product."
        />

        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {CAPABILITIES.map((cap, i) => {
            const Icon = cap.icon
            return (
              <ScrollReveal key={cap.index} variant="fadeUp" stagger={0.08} delay={(i % 3) * 0.08} className="h-full">
                <TiltCard maxTilt={5} className="h-full">
                  <article className="card-surface group relative flex h-full flex-col overflow-hidden rounded-3xl p-7">
                    {/* hover glow */}
                    <div
                      aria-hidden="true"
                      className={`pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full bg-gradient-to-br ${cap.glow} to-transparent opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100`}
                    />

                    <div className="flex items-start justify-between">
                      <span className="grid h-12 w-12 place-items-center rounded-2xl border border-white/10 bg-white/5 text-bio-400 transition-transform duration-500 group-hover:-translate-y-1 group-hover:scale-110">
                        <Icon className="h-6 w-6" aria-hidden="true" />
                      </span>
                      <span className="font-mono text-[0.65rem] tracking-[0.24em] text-mist-500">
                        {cap.index}
                      </span>
                    </div>

                    <h3 className="mt-6 font-display text-xl font-semibold text-mist-50">{cap.title}</h3>
                    <p className="mt-3 flex-1 text-[0.92rem] leading-relaxed text-mist-400">{cap.copy}</p>

                    <div className="mt-6 flex flex-wrap items-center gap-2">
                      {cap.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-white/8 bg-white/[0.03] px-2.5 py-1 font-mono text-[0.64rem] text-mist-400"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <MagneticWrapper strength={0.3} radius={100} scaleOnHover>
                      <a
                        href="#contact"
                        className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-bio-400 transition-colors hover:text-bio-300"
                      >
                        Discuss a project
                        <ArrowUpRight
                          className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </a>
                    </MagneticWrapper>
                  </article>
                </TiltCard>
              </ScrollReveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}