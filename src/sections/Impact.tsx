import { motion } from 'framer-motion'
import SectionHeading from '../components/ui/SectionHeading'
import ScrollReveal from '../components/ui/ScrollReveal'
import Counter from '../components/ui/Counter'
import InfiniteMarquee from '../components/ui/InfiniteMarquee'
import { EASE, VIEWPORT } from '../lib/motion'

const STATS = [
  { value: 48, suffix: 'M+', label: 'simulated base pairs' },
  { value: 127, suffix: '+', label: 'design iterations' },
  { value: 40, suffix: '+', label: 'research programs' },
  { value: 12, suffix: '×', label: 'faster simulated cycles' },
]

const PIPELINE = [
  { phase: 'Discovery', count: 14, color: 'bg-mist-500' },
  { phase: 'Validation', count: 11, color: 'bg-ion-500' },
  { phase: 'Preclinical', count: 9, color: 'bg-bio-500' },
  { phase: 'Development', count: 4, color: 'bg-helix-500' },
  { phase: 'Translational', count: 2, color: 'bg-bio-400' },
]
const TOTAL = PIPELINE.reduce((sum, p) => sum + p.count, 0)

const PARTNERS = [
  'Nature Medicine',
  'Cell',
  'EMBO Journal',
  'DARPA',
  'BioVerde',
  'Genomix',
  'Nordic Labs',
  'Wellcome Leap',
  'Folding Institute',
]

export default function Impact() {
  return (
    <section id="impact" aria-labelledby="impact-heading" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          id="impact-heading"
          eyebrow="Impact"
          title={
            <>
              Measured in molecules.
              <br />
              <span className="text-gradient">Scaled for humanity.</span>
            </>
          }
          description="Platform metrics are illustrative demonstrations of the Aurion system — not claims about a real clinical entity."
        />

        {/* ---- Counters ---- */}
        <ScrollReveal variant="fadeUp" stagger={0.12} className="mt-16 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {STATS.map((stat) => (
            <div key={stat.label} className="border-t border-white/12 pt-6">
              <div className="font-display text-5xl font-bold tracking-tight text-mist-50 sm:text-6xl">
                <Counter
                  value={stat.value}
                  suffix={stat.suffix}
                  className={stat.suffix ? 'text-gradient' : ''}
                />
              </div>
              <p className="mt-3 font-mono text-[0.7rem] uppercase tracking-[0.16em] text-mist-500">
                {stat.label}
              </p>
            </div>
          ))}
        </ScrollReveal>

        {/* ---- Program pipeline ---- */}
        <ScrollReveal variant="fadeUp" delay={0.1} className="mt-24">
          <div className="rounded-3xl border border-white/8 bg-ink-900/40 p-7 sm:p-9">
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <h3 className="font-display text-xl font-semibold text-mist-50">Research program pipeline</h3>
              <span className="font-mono text-[0.7rem] tracking-widest text-mist-500">
                {TOTAL} programs · illustrative
              </span>
            </div>

            <div className="mt-7 flex h-12 w-full overflow-hidden rounded-full border border-white/8 bg-white/[0.03]">
              {PIPELINE.map((p) => (
                <motion.div
                  key={p.phase}
                  initial={{ width: 0 }}
                  whileInView={{ width: `${(p.count / TOTAL) * 100}%` }}
                  viewport={VIEWPORT}
                  transition={{ duration: 1.3, ease: EASE, delay: 0.25 }}
                  className={`${p.color} flex items-center justify-center overflow-hidden`}
                >
                  <span className="text-xs font-semibold text-ink-950">{p.count}</span>
                </motion.div>
              ))}
            </div>

            <ul className="mt-6 grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-5">
              {PIPELINE.map((p) => (
                <li key={p.phase} className="flex items-center gap-2.5">
                  <span className={`h-2.5 w-2.5 shrink-0 rounded-full ${p.color}`} aria-hidden="true" />
                  <span className="font-mono text-[0.68rem] uppercase tracking-widest text-mist-400">
                    {p.phase}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </ScrollReveal>

        {/* ---- Partner / publication marquee ---- */}
        <ScrollReveal variant="fadeUp" delay={0.08} className="mt-24">
          <p className="text-center font-mono text-[0.68rem] uppercase tracking-[0.3em] text-mist-500">
            Trusted by leading institutions
          </p>
          {/* Screen-reader accessible list (not announced twice by the looping marquee) */}
          <ul className="sr-only" aria-label="Trusted partners">
            {PARTNERS.map((partner) => (
              <li key={partner}>{partner}</li>
            ))}
          </ul>
          <InfiniteMarquee
            items={PARTNERS.map((p) => (
              <span key={p} className="whitespace-nowrap font-display text-lg font-semibold text-mist-500">
                {p}
              </span>
            ))}
            speed={35}
            gap={56}
            showMasks
            direction="left"
          />
        </ScrollReveal>
      </div>
    </section>
  )
}