import { motion } from 'framer-motion'
import type { ReactNode } from 'react'
import { HeartPulse, Dna, FlaskConical } from 'lucide-react'
import SectionHeading from '../components/ui/SectionHeading'
import ScrollReveal from '../components/ui/ScrollReveal'
import { LazyMolecule3D } from '../components/visual/Lazy3D'
import TiltCard from '../components/ui/TiltCard'
import Sequencer from '../components/visual/Sequencer'
import ExpandableCard from '../components/ui/ExpandableCard'
import { cn } from '../lib/cn'
import { EASE, VIEWPORT } from '../lib/motion'
import StoryFlow from '../components/visual/StoryFlow'

function BentoCard({
  children,
  className,
  tilt = true,
}: {
  children: ReactNode
  className?: string
  tilt?: boolean
}) {
  const content = (
    <article className={cn('card-surface relative h-full overflow-hidden rounded-3xl p-7 sm:p-8', className)}>
      {children}
    </article>
  )

  if (tilt) {
    return (
      <TiltCard maxTilt={6} className="h-full">
        {content}
      </TiltCard>
    )
  }

  return content
}

function MonoTag({ children }: { children: ReactNode }) {
  return (
    <span className="inline-block font-mono text-[0.65rem] uppercase tracking-[0.24em] text-bio-400/80">
      {children}
    </span>
  )
}

const pipeline = [
  { label: 'Design', pct: 100 },
  { label: 'Build', pct: 92 },
  { label: 'Test', pct: 88 },
  { label: 'Learn', pct: 100 },
]

export default function About() {
  return (
    <section id="innovation" aria-labelledby="innovation-heading" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          id="innovation-heading"
          eyebrow="The mission"
          title={
            <>
              We don't just read biology. <span className="text-gradient">We rewrite it.</span>
            </>
          }
          description="Aurion couples generative AI with an in-house wet lab to compress years of discovery into weeks — designing organisms and medicines with the precision of software."
        />

        <div className="mt-16 grid gap-5 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          <ScrollReveal variant="fadeUp" stagger={0.1} className="md:col-span-2 lg:col-span-2">
            <BentoCard>
              <div className="relative flex min-h-[17rem] flex-col justify-between">
                <div>
                  <MonoTag>Research-01</MonoTag>
                  <h3 className="mt-4 font-display text-2xl font-semibold text-mist-50">
                    AI-guided discovery
                  </h3>
                  <p className="mt-3 max-w-md text-[0.95rem] leading-relaxed text-mist-400">
                    Our foundation model learns the grammar of genomes and protein folds,
                    turning raw DNA into editable design files our engineers can compile —
                    not just read.
                  </p>
                </div>
                <div className="mt-8 flex flex-wrap gap-2">
                  {['graph = genome', 'diffusion-fold', 'edit@scale'].map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-[0.68rem] text-mist-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <div className="absolute bottom-0 right-0 w-full sm:w-3/5 h-32" aria-hidden="true">
                  <LazyMolecule3D className="h-full w-full" ariaLabel="Interactive 3D molecular model" />
                </div>
              </div>
            </BentoCard>
          </ScrollReveal>

          <ScrollReveal variant="fadeUp" stagger={0.1} delay={0.08}>
            <BentoCard>
              <div className="flex h-full min-h-[17rem] flex-col justify-between">
                <div>
                  <MonoTag>Therapy-01</MonoTag>
                  <HeartPulse className="mt-5 h-6 w-6 text-bio-400" aria-hidden="true" />
                  <h3 className="mt-4 font-display text-2xl font-semibold text-mist-50">
                    Living therapeutics
                  </h3>
                  <p className="mt-3 text-[0.95rem] leading-relaxed text-mist-400">
                    Immune cells and engineered microbes programmed to hunt disease and
                    self-regulate inside the body.
                  </p>
                </div>
                <div className="mt-8">
                  <div className="mb-1.5 flex items-center justify-between font-mono text-[0.65rem] tracking-widest text-mist-400">
                    <span>edit efficiency</span>
                    <span className="text-bio-400">87%</span>
                  </div>
                  <div className="h-1.5 overflow-hidden rounded-full bg-white/6">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: '87%' }}
                      viewport={VIEWPORT}
                      transition={{ duration: 1.2, ease: EASE, delay: 0.25 }}
                      className="h-full rounded-full bg-gradient-to-r from-bio-500 to-ion-500"
                    />
                  </div>
                </div>
              </div>
            </BentoCard>
          </ScrollReveal>

          <ScrollReveal variant="fadeUp" stagger={0.1} delay={0.16}>
            <BentoCard>
              <div className="flex h-full min-h-[17rem] flex-col justify-between">
                <div>
                  <MonoTag>Synth-01</MonoTag>
                  <Dna className="mt-5 h-6 w-6 text-helix-400" aria-hidden="true" />
                  <h3 className="mt-4 font-display text-2xl font-semibold text-mist-50">
                    Programmable organisms
                  </h3>
                  <p className="mt-3 text-[0.95rem] leading-relaxed text-mist-400">
                    Microbes retrained as precision factories — synthesizing proteins,
                    polymers and fuels without petrochemical feedstocks.
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {['synth-v1', 'bio-polymer', 'zero-carbon'].map((t) => (
                      <span
                        key={t}
                        className="rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-[0.68rem] text-mist-300"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </BentoCard>
          </ScrollReveal>

          <ScrollReveal variant="fadeUp" stagger={0.1} delay={0.24} className="md:col-span-2">
            <BentoCard>
              <div className="flex h-full min-h-[17rem] flex-col justify-between">
                <div>
                  <MonoTag>Automation-01</MonoTag>
                  <FlaskConical className="mt-5 h-6 w-6 text-ion-400" aria-hidden="true" />
                  <h3 className="mt-4 font-display text-2xl font-semibold text-mist-50">
                    An autonomous wet-lab
                  </h3>
                  <p className="mt-3 max-w-lg text-[0.95rem] leading-relaxed text-mist-400">
                    Robotic assay lines and continuous feedback close the loop between
                    prediction and experiment, turning month-long campaigns into overnight
                    runs.
                  </p>
                </div>
                <div className="mt-8 grid gap-x-8 gap-y-4 sm:grid-cols-2">
                  {pipeline.map((step) => (
                    <div key={step.label}>
                      <div className="mb-1.5 flex items-center justify-between font-mono text-[0.65rem] tracking-widest text-mist-400">
                        <span>{step.label}</span>
                        <span>{step.pct}%</span>
                      </div>
                      <div className="h-1.5 overflow-hidden rounded-full bg-white/6">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${step.pct}%` }}
                          viewport={VIEWPORT}
                          transition={{ duration: 1.1, ease: EASE, delay: 0.2 }}
                          className="h-full rounded-full bg-gradient-to-r from-bio-500 to-helix-500"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </BentoCard>
          </ScrollReveal>
        </div>

        {/* ---- Platform story: DNA → mRNA → Protein → Therapeutic ---- */}
        <ScrollReveal variant="fadeUp" delay={0.28} className="mt-16 lg:mt-24">
          <StoryFlow />
        </ScrollReveal>

        {/* ---- Methodology expandable cards ---- */}
        <ScrollReveal variant="fadeUp" delay={0.3} className="mt-16 lg:mt-20">
          <div className="mx-auto max-w-3xl">
            <h3 className="mb-6 text-center font-display text-xl font-semibold text-mist-50">
              How we de-risk every program
            </h3>
            <div className="space-y-3">
              <ExpandableCard
                defaultOpen
                header={
                  <span className="font-mono text-[0.66rem] uppercase tracking-[0.22em] text-bio-400">
                    Principle 01
                  </span>
                }
                summary={<span className="font-display text-lg font-medium text-mist-50">Closed-loop validation</span>}
                detail={
                  <p className="text-sm leading-relaxed text-mist-400">
                    No prediction ships without a physical counterpart. Every in-silico result is
                    matched to a wet-lab measurement within the same cycle, so confidence compounds
                    instead of drifting.
                  </p>
                }
              />
              <ExpandableCard
                header={
                  <span className="font-mono text-[0.66rem] uppercase tracking-[0.22em] text-ion-400">
                    Principle 02
                  </span>
                }
                summary={<span className="font-display text-lg font-medium text-mist-50">Reproducibility by default</span>}
                detail={
                  <p className="text-sm leading-relaxed text-mist-400">
                    Each experiment is captured with full provenance — reagents, conditions, and
                    instrument output — and logged to a searchable record that any teammate can
                    replay in hours, not weeks.
                  </p>
                }
              />
              <ExpandableCard
                header={
                  <span className="font-mono text-[0.66rem] uppercase tracking-[0.22em] text-helix-400">
                    Principle 03
                  </span>
                }
                summary={<span className="font-display text-lg font-medium text-mist-50">Fail fast, learn faster</span>}
                detail={
                  <p className="text-sm leading-relaxed text-mist-400">
                    Negative results are first-class data. Our platform surfaces the cheapest possible
                    disconfirming experiment, turning dead ends into training signal rather than sunk cost.
                  </p>
                }
              />
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal variant="fadeUp" delay={0.35} className="mt-12">
          <Sequencer />
        </ScrollReveal>

        <figure className="mt-20">
          <ScrollReveal variant="clipPath" delay={0.3}>
            <blockquote className="mx-auto max-w-4xl text-center font-display text-2xl font-medium leading-snug text-mist-100 sm:text-3xl lg:text-4xl">
              "Nature writes the first draft.
              <br />
              <span className="text-gradient">We do the final edit.</span>"
            </blockquote>
            <figcaption className="mt-7 text-center">
              <span className="font-mono text-xs uppercase tracking-[0.28em] text-mist-500">
                Dr. Irene Voss · Co-founder &amp; CSO
              </span>
            </figcaption>
          </ScrollReveal>
        </figure>
      </div>
    </section>
  )
}