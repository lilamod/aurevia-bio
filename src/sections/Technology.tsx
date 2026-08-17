import { useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, Dna, FlaskConical, Braces, ScanLine } from 'lucide-react'
import SectionHeading from '../components/ui/SectionHeading'
import Reveal from '../components/ui/Reveal'
import ScrollReveal from '../components/ui/ScrollReveal'
import MagneticWrapper from '../components/ui/MagneticWrapper'
import BeforeAfterSlider from '../components/ui/BeforeAfterSlider'
import { RawCapture, ReconstructedView } from '../components/visual/Microscopy'
import StepReveal from '../components/ui/StepReveal'
import { cn } from '../lib/cn'
import { EASE } from '../lib/motion'

type Metric = { label: string; display: string; pct: number }

type Tab = {
  id: string
  label: string
  title: string
  description: string
  bullets: string[]
  metrics: Metric[]
  accent: 'bio' | 'ion' | 'helix' | 'ion-bio'
  icon: typeof Dna
}

const TABS: Tab[] = [
  {
    id: 'editing',
    label: 'Base & prime editing',
    title: 'Single-nucleotide medicine',
    description:
      'Our editors make surgical changes to DNA — no double-strand breaks, no scars — then verify every edit across the whole cell.',
    bullets: ['PAM-flexible editors for any locus', 'Detect off-target edits before they ship', 'Validated at physiological temperature'],
    metrics: [
      { label: 'edit efficiency (simulated)', display: '87%', pct: 87 },
      { label: 'on-target fidelity (modeled)', display: '99.3%', pct: 99 },
      { label: 'loci covered (demo)', display: '12,400+', pct: 84 },
    ],
    accent: 'bio',
    icon: Dna,
  },
  {
    id: 'mrna',
    label: 'mRNA synthesis',
    title: 'LNP-mRNA at GMP scale',
    description:
      'End-to-end lipid nanoparticle formulation with ionizable lipids designed in-house and ligands that target tissues with mechanical precision.',
    bullets: ['In-house ionizable lipid library', 'Liver → muscle → immune tropism', 'Stable for 18+ months at 4°C'],
    metrics: [
      { label: 'payload fidelity (simulated)', display: '99.2%', pct: 99 },
      { label: 'tissue targeting (modeled)', display: '94%', pct: 94 },
      { label: 'stable at 4°C (demo)', display: '18 mo', pct: 90 },
    ],
    accent: 'ion',
    icon: FlaskConical,
  },
  {
    id: 'protein',
    label: 'Protein design',
    title: 'Folded by diffusion',
    description:
      'Generative diffusion models propose stable, never-before-seen folds that we validate with cryo-EM and deep mutagenesis.',
    bullets: ['De novo scaffolds, zero immunogenicity (demo)', 'Function first: activity-ranked candidates', 'TrueAtom validation in 6 days (simulated)'],
    metrics: [
      { label: 'fold success (modeled)', display: '92%', pct: 92 },
      { label: 'unique folds (demo)', display: '3,200', pct: 78 },
      { label: 'validated in (simulated)', display: '6 days', pct: 96 },
    ],
    accent: 'helix',
    icon: Braces,
  },
  {
    id: 'compute',
    label: 'Bio-compute',
    title: 'Simulation before synthesis',
    description:
      'Whole-cell models and molecular simulation predict function before we spend a single dollar on benchtop reagents.',
    bullets: ['Genome-scale metabolic models', 'Molecular-dynamics on demand', 'Every experiment logged, searchable'],
    metrics: [
      { label: 'predictive hit-rate (modeled)', display: '91%', pct: 91 },
      { label: 'sim resolution (demo)', display: 'ps-level', pct: 88 },
      { label: 'runs/day (simulated)', display: '40k', pct: 100 },
    ],
    accent: 'ion-bio',
    icon: ScanLine,
  },
]

const ACCENT_TEXT = {
  bio: 'text-bio-400',
  ion: 'text-ion-400',
  helix: 'text-helix-400',
  'ion-bio': 'text-bio-400',
} as const

const BASE_PAIRS = ['A·T', 'C·G', 'G·C', 'T·A']

function Tokens() {
  const pairs = [...BASE_PAIRS, ...BASE_PAIRS]
  return (
    <>
      {pairs.map((pair, i) => (
        <span
          key={i}
          className={cn(
            'shrink-0 font-mono text-sm tracking-wide',
            i % 2 === 0 ? 'text-bio-400/90' : 'text-helix-400/90',
          )}
        >
          {pair}
        </span>
      ))}
    </>
  )
}

/** Endlessly scrolling base-pair readout. */
function SequenceStrip({ reverse = false }: { reverse?: boolean }) {
  return (
    <div className="relative h-8 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)] [-webkit-mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
      <div
        aria-hidden="true"
        className={cn(
          'flex w-max items-center gap-6 animate-marquee-fast py-2',
          reverse && '[animation-direction:reverse]',
        )}
      >
        <Tokens />
        <Tokens />
      </div>
    </div>
  )
}

function Waveform() {
  return (
    <svg viewBox="0 0 320 64" className="h-14 w-full" aria-hidden="true">
      <defs>
        <linearGradient id="wave-grad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#1fd3b0" />
          <stop offset="55%" stopColor="#4c7bff" />
          <stop offset="100%" stopColor="#9682ff" />
        </linearGradient>
      </defs>
      <motion.path
        d="M0 40 C16 12, 30 62, 48 34 S 80 8, 100 40 S 132 70, 150 36 S 182 8, 200 42 S 232 72, 250 34 S 282 8, 300 42 S 318 66, 320 44"
        fill="none"
        stroke="url(#wave-grad)"
        strokeWidth="2"
        strokeLinecap="round"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 2.6, ease: 'easeInOut' }}
        style={{ filter: 'drop-shadow(0 0 6px rgba(31,211,176,0.45))' }}
      />
    </svg>
  )
}

export default function Technology() {
  const [activeId, setActiveId] = useState(TABS[0].id)
  const [direction, setDirection] = useState(1)
  const active = TABS.find((t) => t.id === activeId) ?? TABS[0]
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])
  const prevIndexRef = useRef(0)

  // Select a tab and record the direction of travel so the panel slides the
  // matching way (forward when moving down/right, backward when up/left).
  const selectTab = (index: number) => {
    const prev = prevIndexRef.current
    setDirection(index >= prev ? 1 : -1)
    prevIndexRef.current = index
    setActiveId(TABS[index].id)
  }

  // WAI-ARIA Tabs: roving arrow/Home/End focus with automatic activation.
  const onTabKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const last = TABS.length - 1
    const current = TABS.findIndex((t) => t.id === activeId)
    let next = current
    switch (e.key) {
      case 'ArrowDown':
      case 'ArrowRight':
        next = current === last ? 0 : current + 1
        break
      case 'ArrowUp':
      case 'ArrowLeft':
        next = current === 0 ? last : current - 1
        break
      case 'Home':
        next = 0
        break
      case 'End':
        next = last
        break
      default:
        return
    }
    e.preventDefault()
    selectTab(next)
    tabRefs.current[next]?.focus()
  }

  return (
    <section id="technology" aria-labelledby="technology-heading" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          id="technology-heading"
          eyebrow="Research & platform"
          title={
            <>
              A platform that <span className="text-gradient">compiles biology.</span>
            </>
          }
          description="Four integrated engines — editing, synthesis, design and compute — share one feedback loop, so every insight is immediately a buildable blueprint."
        />

        <div className="mt-16 grid items-start gap-8 lg:grid-cols-12 lg:gap-12">
          {/* ---- Tab list ---- */}
          <div
            className="lg:col-span-5"
            role="tablist"
            aria-label="Platform engines"
            aria-orientation="vertical"
            onKeyDown={onTabKeyDown}
          >
            <div className="flex flex-row lg:flex-col overflow-x-auto lg:overflow-visible gap-3 pb-4 lg:pb-0 px-5 sm:px-8 lg:px-0" role="presentation">
              {TABS.map((tab, i) => {
                const isActive = tab.id === activeId
                const Icon = tab.icon
                return (
                  <Reveal key={tab.id} delay={i * 0.06}>
                    <MagneticWrapper strength={0.25} radius={80}>
                      <button
                        ref={(el) => {
                          tabRefs.current[i] = el
                        }}
                        type="button"
                        role="tab"
                        id={`tab-${tab.id}`}
                        aria-selected={isActive}
                        aria-controls={`panel-${tab.id}`}
                        tabIndex={isActive ? 0 : -1}
                        onClick={() => selectTab(i)}
                        className={cn(
                          'group flex w-full shrink-0 lg:w-full items-center gap-4 rounded-2xl border p-5 text-left transition-all duration-400 sm:p-6',
                          isActive
                            ? 'border-bio-500/30 bg-ink-800/70 shadow-[0_20px_50px_-30px_rgba(31,211,176,0.5)]'
                            : 'border-white/8 bg-white/[0.02] hover:border-white/15 hover:bg-white/[0.04]',
                        )}
                      >
                        <span
                          className={cn(
                            'grid h-11 w-11 shrink-0 place-items-center rounded-xl border transition-colors',
                            isActive
                              ? 'border-bio-500/40 bg-bio-500/10 text-bio-400'
                              : 'border-white/10 bg-white/5 text-mist-400 group-hover:text-mist-200',
                          )}
                        >
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <span>
                          <span
                            className={cn(
                              'block font-display text-base font-semibold transition-colors sm:text-lg',
                              isActive ? 'text-mist-50' : 'text-mist-300 group-hover:text-mist-100',
                            )}
                          >
                            {tab.label}
                          </span>
                          <span className="mt-0.5 block font-mono text-[0.65rem] uppercase tracking-widest text-mist-500">
                            engine {String(i + 1).padStart(2, '0')}
                          </span>
                        </span>
                      </button>
                    </MagneticWrapper>
                  </Reveal>
                )
              })}
            </div>
          </div>

          {/* ---- Sequencer HUD ---- */}
          <div className="lg:col-span-7 lg:col-start-6">
            <ScrollReveal variant="fadeUp" delay={0.1}>
              <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-ink-900/60 shadow-[0_50px_140px_-50px_rgba(0,0,0,0.9)] backdrop-blur-xl">
                {/* Ambient accent */}
                <div
                  aria-hidden="true"
                  className={cn(
                    'pointer-events-none absolute -top-32 left-1/2 h-64 w-[120%] -translate-x-1/2 rounded-full blur-3xl',
                    active.accent === 'bio' && 'bg-bio-500/15',
                    active.accent === 'ion' && 'bg-ion-500/15',
                    active.accent === 'helix' && 'bg-helix-500/15',
                    active.accent === 'ion-bio' && 'bg-ion-500/10',
                  )}
                />

                {/* HUD header */}
                <div className="relative flex items-center justify-between border-b border-white/8 px-5 py-3 sm:px-6">
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="h-2.5 w-2.5 rounded-full bg-rose-500/70" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
                    <span className="h-2.5 w-2.5 rounded-full bg-bio-500/70" />
                  </div>
                  <span className="font-mono text-[0.66rem] tracking-[0.22em] text-mist-400">
                    aurion::seq · <span className="text-bio-400">engine-{active.id}</span>
                  </span>
                </div>

                {/* Body */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={active.id}
                    role="tabpanel"
                    id={`panel-${active.id}`}
                    aria-labelledby={`tab-${active.id}`}
                    initial={{ opacity: 0, y: 14 * direction }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 * direction }}
                    transition={{ duration: 0.45, ease: EASE }}
                    className="relative px-5 py-6 sm:px-6"
                  >
                    <div className="space-y-2">
                      <SequenceStrip />
                      <SequenceStrip reverse />
                    </div>
                    {/* Decorative ticker is aria-hidden; expose the sequence once to AT */}
                    <p className="sr-only">
                      Live base-pair sequence: {BASE_PAIRS.join(', ')}.
                    </p>

                    <Waveform />

                    <h3 className="mt-6 font-display text-2xl font-semibold text-mist-50 sm:text-[1.7rem]">
                      {active.title}
                    </h3>
                    <p className="mt-3 max-w-xl text-[0.95rem] leading-relaxed text-mist-400">
                      {active.description}
                    </p>

                    <ul className="mt-5 space-y-2.5">
                      {active.bullets.map((b) => (
                        <li key={b} className="flex items-start gap-3 text-sm text-mist-300">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-bio-400" aria-hidden="true" />
                          {b}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-7 grid gap-5 border-t border-white/8 pt-6 sm:grid-cols-3">
                      {active.metrics.map((m) => (
                        <div key={m.label}>
                          <div className="flex items-baseline justify-between gap-2">
                            <span className="font-mono text-[0.62rem] uppercase tracking-widest text-mist-500">
                              {m.label}
                            </span>
                            <span className={cn('font-display text-lg font-semibold', ACCENT_TEXT[active.accent])}>
                              {m.display}
                            </span>
                          </div>
                          <div className="mt-2 h-1 overflow-hidden rounded-full bg-white/6">
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: `${m.pct}%` }}
                              transition={{ duration: 1.1, ease: EASE, delay: 0.15 }}
                              className="h-full rounded-full bg-gradient-to-r from-bio-500 to-helix-500"
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                </AnimatePresence>

                <div className="relative flex items-center justify-between border-t border-white/8 bg-ink-950/30 px-5 py-3 font-mono text-[0.64rem] tracking-widest text-mist-500 sm:px-6">
                  <span>status: PASS · qc 24/24</span>
                  <span className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 animate-pulse-dot rounded-full bg-bio-500" aria-hidden="true" />
                    syncing labs
                  </span>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>

        {/* ---- Before / After comparison ---- */}
        <ScrollReveal variant="fadeUp" delay={0.1} className="mt-20 lg:mt-28">
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
            <div>
              <SectionHeading
                id="technology-compare"
                eyebrow="Resolution"
                title={
                  <>
                    See the <span className="text-gradient">signal through the noise.</span>
                  </>
                }
                description="Our computational imaging pipeline recovers structure invisible to conventional microscopy — drag the handle to compare raw capture against a model-reconstructed view."
                align="left"
              />
            </div>
            <BeforeAfterSlider
              beforeLabel="raw capture"
              afterLabel="Aurion-reconstructed"
              before={
                <div className="flex h-full w-full items-center justify-center bg-ink-950">
                  <div className="h-full w-full opacity-80 [filter:blur(2.5px)_saturate(0.6)]">
                    <RawCapture />
                  </div>
                </div>
              }
              after={
                <div className="flex h-full w-full items-center justify-center bg-ink-950">
                  <ReconstructedView />
                </div>
              }
            />
          </div>
        </ScrollReveal>

        {/* ---- Platform workflow steps ---- */}
        <ScrollReveal variant="fadeUp" delay={0.15} className="mt-20 lg:mt-28">
          <SectionHeading
            id="technology-workflow"
            eyebrow="How it works"
            title={
              <>
                One loop. <span className="text-gradient">Four moves.</span>
              </>
            }
            description="Every program moves through the same tight cycle — faster each time it completes."
            align="center"
          />
          <div className="mt-12">
            <StepReveal
              steps={[
                {
                  index: 1,
                  label: 'design',
                  title: 'Model proposes',
                  description:
                    'Generative models draft candidate sequences, folds and formulations from first principles — billions explored before one hits the bench.',
                  accent: 'bio',
                  visual: (
                    <div className="flex h-full w-full items-center justify-center">
                      <div className="grid grid-cols-6 gap-1.5 opacity-80">
                        {Array.from({ length: 36 }).map((_, i) => (
                          <div
                            key={i}
                            className="h-3 w-3 rounded-sm bg-bio-500/40"
                            style={{ opacity: 0.3 + ((i * 37) % 70) / 100 }}
                          />
                        ))}
                      </div>
                    </div>
                  ),
                },
                {
                  index: 2,
                  label: 'build',
                  title: 'Lab synthesizes',
                  description:
                    'Robotic lines turn digital designs into physical molecules — DNA, mRNA, proteins — with full provenance and zero manual steps.',
                  accent: 'ion',
                  visual: (
                    <div className="flex h-full w-full items-center justify-center">
                      <div className="flex gap-3">
                        {[0, 1, 2].map((i) => (
                          <div key={i} className="h-16 w-4 rounded-full bg-ion-500/50" style={{ transform: `scaleY(${0.5 + i * 0.25})` }} />
                        ))}
                      </div>
                    </div>
                  ),
                },
                {
                  index: 3,
                  label: 'test',
                  title: 'Assays measure',
                  description:
                    'High-content imaging and sequencing quantify function, feeding structured labels straight back into the training loop.',
                  accent: 'helix',
                  visual: (
                    <div className="flex h-full w-full items-center justify-center">
                      <div className="h-20 w-20 rounded-full border-2 border-helix-500/50 border-t-helix-400 animate-spin" />
                    </div>
                  ),
                },
                {
                  index: 4,
                  label: 'learn',
                  title: 'Model improves',
                  description:
                    'Every result sharpens the next prediction. The platform compounds — each cycle is cheaper and more accurate than the last.',
                  accent: 'bio',
                  visual: (
                    <div className="flex h-full w-full items-center justify-center">
                      <div className="flex items-end gap-2">
                        {[20, 35, 50, 68, 85, 95].map((h, i) => (
                          <div key={i} className="w-5 rounded-t bg-gradient-to-t from-bio-500/40 to-bio-400" style={{ height: `${h}%` }} />
                        ))}
                      </div>
                    </div>
                  ),
                },
              ]}
            />
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}