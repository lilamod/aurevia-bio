import { motion } from 'framer-motion'
import { FlaskConical, Dna, Microscope, Beaker } from 'lucide-react'
import SectionHeading from '../components/ui/SectionHeading'
import ScrollReveal from '../components/ui/ScrollReveal'
import { EASE, VIEWPORT } from '../lib/motion'

type Stage = {
  index: string
  icon: typeof Dna
  title: string
  program: string
  phase: string
  pct: number
  accent: 'bio' | 'ion' | 'helix' | 'bio-soft'
}

const STAGES: Stage[] = [
  {
    index: '01',
    icon: Dna,
    title: 'Molecular Design',
    program: 'Computational research',
    phase: 'Discovery',
    pct: 100,
    accent: 'bio',
  },
  {
    index: '02',
    icon: Microscope,
    title: 'Protein Optimization',
    program: 'Candidate development',
    phase: 'Validation',
    pct: 84,
    accent: 'ion',
  },
  {
    index: '03',
    icon: Beaker,
    title: 'Cellular Systems',
    program: 'Experimental modeling',
    phase: 'Preclinical',
    pct: 66,
    accent: 'helix',
  },
  {
    index: '04',
    icon: FlaskConical,
    title: 'Therapeutic Platform',
    program: 'Translational research',
    phase: 'Development',
    pct: 42,
    accent: 'bio-soft',
  },
]

const BAR = {
  bio: 'from-bio-500 to-helix-500',
  ion: 'from-ion-500 to-bio-500',
  helix: 'from-helix-500 to-ion-500',
  'bio-soft': 'from-bio-400 to-bio-500',
} as const

const TEXT = {
  bio: 'text-bio-400',
  ion: 'text-ion-400',
  helix: 'text-helix-400',
  'bio-soft': 'text-bio-300',
} as const

export default function ResearchPipeline() {
  return (
    <section id="research-pipeline" aria-labelledby="pipeline-heading" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          id="pipeline-heading"
          eyebrow="Research pipeline"
          title={
            <>
              From sequence to <span className="text-gradient">translateable platform.</span>
            </>
          }
          description="A snapshot of how a program moves through the Aurion stack — each stage feeding measurement back into the model before the next begins."
        />

        <ScrollReveal variant="fadeUp" delay={0.1} className="mt-16">
          <ol className="relative space-y-4">
            {/* vertical spine */}
            <div
              aria-hidden="true"
              className="absolute left-[1.65rem] top-4 bottom-4 w-px bg-gradient-to-b from-white/20 via-white/10 to-transparent md:left-[2.1rem]"
            />
            {STAGES.map((s, i) => {
              const Icon = s.icon
              return (
                <motion.li
                  key={s.index}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={VIEWPORT}
                  transition={{ duration: 0.6, ease: EASE, delay: 0.08 * i }}
                  className="relative flex items-center gap-5 rounded-2xl border border-white/8 bg-white/[0.02] p-5 pl-4 sm:gap-6 sm:p-6"
                >
                  <span
                    className={`relative z-10 grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-white/10 bg-ink-900 ${TEXT[s.accent]}`}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                      <h3 className="font-display text-lg font-semibold text-mist-50">
                        <span className="mr-2 font-mono text-[0.7rem] uppercase tracking-[0.24em] text-mist-500">
                          {s.index}
                        </span>
                        {s.title}
                      </h3>
                      <span className={`font-mono text-[0.66rem] uppercase tracking-[0.2em] ${TEXT[s.accent]}`}>
                        {s.phase}
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-mist-400">{s.program}</p>

                    <div className="mt-3 flex items-center gap-3">
                      <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/6">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${s.pct}%` }}
                          viewport={VIEWPORT}
                          transition={{ duration: 1.2, ease: EASE, delay: 0.2 }}
                          className={`h-full rounded-full bg-gradient-to-r ${BAR[s.accent]}`}
                        />
                      </div>
                      <span className="font-mono text-[0.66rem] tabular-nums text-mist-500">{s.pct}%</span>
                    </div>
                  </div>
                </motion.li>
              )
            })}
          </ol>
        </ScrollReveal>
      </div>
    </section>
  )
}
