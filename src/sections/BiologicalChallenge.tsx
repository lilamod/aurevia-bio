import { motion } from 'framer-motion'
import { Boxes, RotateCcw, EyeOff } from 'lucide-react'
import SectionHeading from '../components/ui/SectionHeading'
import ScrollReveal from '../components/ui/ScrollReveal'
import { EASE, VIEWPORT } from '../lib/motion'

const CHALLENGES = [
  {
    index: '01',
    icon: Boxes,
    title: 'Complex biological systems',
    copy: 'Living systems are dense, non-linear and deeply entangled — a single edit can ripple across a thousand downstream interactions we still cannot predict.',
    accent: 'bio',
  },
  {
    index: '02',
    icon: RotateCcw,
    title: 'Slow experimental iteration',
    copy: 'Wet-lab cycles take weeks and burn six-figure budgets, so only a sliver of the design space is ever actually explored before a decision has to be made.',
    accent: 'ion',
  },
  {
    index: '03',
    icon: EyeOff,
    title: 'Limited visibility into behavior',
    copy: 'Most of what biology does is invisible to today’s instruments. We’re designing in the dark and discovering only what our assays happen to measure.',
    accent: 'helix',
  },
]

const ACCENT = {
  bio: { text: 'text-bio-400', border: 'border-bio-500/30', bar: 'from-bio-500 to-helix-500' },
  ion: { text: 'text-ion-400', border: 'border-ion-500/30', bar: 'from-ion-500 to-bio-500' },
  helix: { text: 'text-helix-400', border: 'border-helix-500/30', bar: 'from-helix-500 to-ion-500' },
} as const

export default function BiologicalChallenge() {
  return (
    <section id="challenge" aria-labelledby="challenge-heading" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          id="challenge-heading"
          eyebrow="The challenge"
          title={
            <>
              The biological problems <span className="text-gradient">worth solving.</span>
            </>
          }
          description="Before we talk about our platform, the honest baseline: biology is hard in three specific, stubborn ways. Everything we build is a response to one of them."
        />

        <div className="mt-16 grid gap-5 md:grid-cols-3">
          {CHALLENGES.map((c, i) => {
            const Icon = c.icon
            const a = ACCENT[c.accent]
            return (
              <ScrollReveal key={c.index} variant="fadeUp" delay={i * 0.1} className="h-full">
                <article className="card-surface relative flex h-full flex-col overflow-hidden rounded-3xl p-7 sm:p-8">
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute left-0 top-0 h-1 w-full bg-gradient-to-r opacity-70 ${a.bar}`}
                  />
                  <div className="flex items-center gap-4">
                    <span className="font-mono text-[0.7rem] uppercase tracking-[0.24em] text-mist-500">
                      0{c.index === '01' ? '1' : c.index === '02' ? '2' : '3'}
                    </span>
                    <span
                      className={`grid h-11 w-11 place-items-center rounded-xl border ${a.border} bg-white/[0.03] ${a.text}`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                  </div>

                  <h3 className="mt-6 font-display text-xl font-semibold text-mist-50">{c.title}</h3>
                  <p className="mt-3 flex-1 text-[0.92rem] leading-relaxed text-mist-400">{c.copy}</p>

                  <div className="mt-6 h-1 overflow-hidden rounded-full bg-white/6">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${100 - i * 22}%` }}
                      viewport={VIEWPORT}
                      transition={{ duration: 1.2, ease: EASE, delay: 0.2 }}
                      className={`h-full rounded-full bg-gradient-to-r ${a.bar}`}
                    />
                  </div>
                </article>
              </ScrollReveal>
            )
          })}
        </div>

        {/* Resolution strip */}
        <ScrollReveal variant="fadeUp" delay={0.15} className="mt-10">
          <div className="flex flex-wrap items-center justify-center gap-3 rounded-2xl border border-white/8 bg-white/[0.02] px-6 py-5 text-center sm:gap-6">
            {['DATA', 'DESIGN', 'VALIDATION'].map((t, i) => (
              <span key={t} className="flex items-center gap-3">
                <span className="font-display text-base font-semibold text-mist-50 sm:text-lg">{t}</span>
                {i < 2 && <span className="text-mist-500" aria-hidden="true">→</span>}
              </span>
            ))}
            <span className="block w-full font-mono text-[0.66rem] uppercase tracking-[0.24em] text-mist-500 sm:w-auto sm:ml-2">
              the loop that closes all three
            </span>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
