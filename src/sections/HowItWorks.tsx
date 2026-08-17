import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Search, PencilRuler, Cpu, CheckCircle2, TrendingUp } from 'lucide-react'
import SectionHeading from '../components/ui/SectionHeading'
import { EASE } from '../lib/motion'

type Step = {
  index: string
  icon: typeof Search
  label: string
  title: string
  copy: string
  accent: string
}

const STEPS: Step[] = [
  {
    index: '01',
    icon: Search,
    label: 'Discover',
    title: 'Read the system',
    copy: 'Multi-omic profiling and literature mining map the biological landscape before a single design decision is made.',
    accent: '#1fd3b0',
  },
  {
    index: '02',
    icon: PencilRuler,
    label: 'Design',
    title: 'Compile biology',
    copy: 'Generative models turn intent into editable DNA, mRNA and protein files — billions of candidates, ranked by predicted function.',
    accent: '#4c7bff',
  },
  {
    index: '03',
    icon: Cpu,
    label: 'Simulate',
    title: 'Predict before we build',
    copy: 'Whole-cell and molecular simulations stress-test each design, surfacing the cheapest disconfirming experiment first.',
    accent: '#9682ff',
  },
  {
    index: '04',
    icon: CheckCircle2,
    label: 'Validate',
    title: 'Prove it in the lab',
    copy: 'Autonomous wet-lab lines synthesize and assay the design, matching every prediction to a physical measurement.',
    accent: '#1fd3b0',
  },
  {
    index: '05',
    icon: TrendingUp,
    label: 'Scale',
    title: 'Compound the learning',
    copy: 'Each result sharpens the next model. The platform gets cheaper and more accurate with every completed cycle.',
    accent: '#4c7bff',
  },
]

export default function HowItWorks() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.7', 'end 0.65'],
  })
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1])

  return (
    <section id="how-it-works" aria-labelledby="hiw-heading" ref={ref} className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          id="hiw-heading"
          eyebrow="How it works"
          title={
            <>
              One method. <span className="text-gradient">Five moves.</span>
            </>
          }
          description="Every program moves through the same disciplined cycle — and the platform compounds what it learns each time it completes."
        />

        <div className="relative mt-16">
          {/* progress spine */}
          <div
            aria-hidden="true"
            className="absolute left-[1.4rem] top-2 bottom-2 w-px bg-white/10 sm:left-1/2 sm:-translate-x-1/2"
          />
          <motion.div
            aria-hidden="true"
            style={{ scaleY: lineScale }}
            className="absolute left-[1.4rem] top-2 bottom-2 w-px origin-top bg-gradient-to-b from-bio-500 via-ion-500 to-helix-500 sm:left-1/2 sm:-translate-x-1/2"
          />

          <ol className="relative space-y-10 sm:space-y-14">
            {STEPS.map((step, i) => {
              const Icon = step.icon
              const left = i % 2 === 0
              return (
                <motion.li
                  key={step.index}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-80px' }}
                  transition={{ duration: 0.6, ease: EASE }}
                  className={`relative flex items-start gap-5 sm:items-center ${
                    left
                      ? 'sm:w-1/2 sm:gap-0 sm:pr-14 sm:text-right sm:flex-row-reverse sm:ml-0'
                      : 'sm:w-1/2 sm:gap-0 sm:pl-14 sm:ml-auto'
                  }`}
                >
                  {/* node */}
                  <span
                    className="relative z-10 grid h-12 w-12 shrink-0 place-items-center rounded-full border border-white/15 bg-ink-900 text-mist-100 shadow-[0_0_24px_-6px_rgba(0,0,0,0.8)] sm:absolute sm:top-1/2 sm:left-1/2 sm:-translate-x-1/2 sm:-translate-y-1/2"
                    style={{ boxShadow: `0 0 0 4px #04060b, 0 0 22px -4px ${step.accent}` }}
                  >
                    <Icon className="h-5 w-5" style={{ color: step.accent }} aria-hidden="true" />
                  </span>

                  <div className="min-w-0 flex-1 pt-1 sm:pt-0 sm:max-w-sm">
                    <span className="font-mono text-[0.66rem] uppercase tracking-[0.24em] text-mist-500">
                      {step.index} · {step.label}
                    </span>
                    <h3 className="mt-2 font-display text-xl font-semibold text-mist-50">{step.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-mist-400">{step.copy}</p>
                  </div>
                </motion.li>
              )
            })}
          </ol>
        </div>
      </div>
    </section>
  )
}
