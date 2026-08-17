import { motion } from 'framer-motion'
import { EASE } from '../../lib/motion'
import { cn } from '../../lib/cn'

const STAGES = [
  {
    id: 'dna',
    label: 'DNA',
    description: 'Base & prime editors rewrite single nucleotides without double-strand breaks.',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <path d="M12 8c6 6 12 14 12 24s-6 18-12 24M36 8c-6 6-12 14-12 24s6 18 12 24" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M12 14h24M12 20h24M12 26h24M12 32h24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
    accent: 'bio',
    color: '#1fd3b0',
  },
  {
    id: 'cell',
    label: 'Cell',
    description: 'Engineered cells and microbes become living factories that read and execute the design.',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <circle cx="24" cy="24" r="16" stroke="currentColor" strokeWidth="2.5" />
        <circle cx="24" cy="24" r="8" stroke="currentColor" strokeWidth="2" strokeDasharray="4 3" />
        <circle cx="24" cy="24" r="3" fill="currentColor" fillOpacity="0.25" />
        <path d="M24 8v6M24 34v6M8 24h6M34 24h6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
    accent: 'ion',
    color: '#4c7bff',
  },
  {
    id: 'protein',
    label: 'Protein',
    description: 'Diffusion models propose never-before-seen folds validated by cryo-EM and deep mutagenesis.',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <path d="M8 24c0-8 8-16 16-16s16 8 16 16M8 24c0 8 8 16 16 16s16-8 16-16" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M8 24h32" stroke="currentColor" strokeWidth="2" strokeDasharray="6 4" />
        <circle cx="16" cy="24" r="4" fill="currentColor" fillOpacity="0.15" />
        <circle cx="32" cy="24" r="4" fill="currentColor" fillOpacity="0.15" />
      </svg>
    ),
    accent: 'helix',
    color: '#9682ff',
  },
  {
    id: 'therapeutic',
    label: 'Therapeutic',
    description: 'From engineered cells to bedside — CMC & manufacturing carry programs end-to-end.',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <rect x="10" y="10" width="28" height="28" rx="6" stroke="currentColor" strokeWidth="2.5" />
        <path d="M18 24h12M24 18v12" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M14 40h20M14 40l3-10h8l3 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    accent: 'bio',
    color: '#1fd3b0',
  },
]

const ARROW_STYLE = {
  strokeWidth: 2,
  strokeLinecap: 'round',
  strokeDasharray: '8 6',
  stroke: 'currentColor',
} as const

interface StoryFlowProps {
  className?: string
}

export default function StoryFlow({ className }: StoryFlowProps) {
  return (
    <section aria-labelledby="story-heading" className={cn('relative py-8', className)}>
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <h2 id="story-heading" className="sr-only">
          Aurion platform flow: DNA → Protein → Cell → Therapeutic
        </h2>

        <div className="relative">
          {/* Connecting flow line - desktop only */}
          <div aria-hidden="true" className="hidden lg:block absolute top-[38px] left-0 right-0 -z-10 h-1 w-full">
            <motion.svg
              viewBox="0 0 100 2"
              preserveAspectRatio="none"
              className="h-full w-full"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.8, ease: EASE, delay: 0.2 }}
            >
              <path
                d="M0 1 C20 1, 35 -2, 50 1 S 75 5, 90 1 L100 1"
                fill="none"
                stroke="url(#flow-grad)"
                strokeWidth="1.5"
              />
              <defs>
                <linearGradient id="flow-grad" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#1fd3b0" />
                  <stop offset="35%" stopColor="#4c7bff" />
                  <stop offset="65%" stopColor="#9682ff" />
                  <stop offset="100%" stopColor="#1fd3b0" />
                </linearGradient>
              </defs>
            </motion.svg>
          </div>
          {/* Connecting flow line - mobile: vertical */}
          <div aria-hidden="true" className="lg:hidden absolute left-[calc(50%-1px)] top-20 bottom-20 w-px -z-10">
            <motion.svg
              viewBox="0 0 2 100"
              preserveAspectRatio="none"
              className="h-full w-full"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.8, ease: EASE, delay: 0.2 }}
            >
              <path
                d="M1 0 C1 20, -2 35, 1 50 S 5 75, 1 90 L1 100"
                fill="none"
                stroke="url(#flow-grad-mobile)"
                strokeWidth="1.5"
              />
              <defs>
                <linearGradient id="flow-grad-mobile" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#1fd3b0" />
                  <stop offset="35%" stopColor="#4c7bff" />
                  <stop offset="65%" stopColor="#9682ff" />
                  <stop offset="100%" stopColor="#1fd3b0" />
                </linearGradient>
              </defs>
            </motion.svg>
          </div>

          {/* Stage cards */}
          <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
            {STAGES.map((stage, i) => (
              <motion.article
                key={stage.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6, ease: EASE, delay: 0.15 * i }}
                className={cn(
                  'relative flex flex-col items-center text-center group',
                  i > 0 && 'lg:pl-4' // overlap with flow line
                )}
              >
                {/* Number */}
                <span className="absolute -top-10 left-1/2 -translate-x-1/2 font-mono text-[0.65rem] uppercase tracking-[0.24em] text-mist-500 sm:-top-12">
                  0{stage.id === 'dna' ? '1' : stage.id === 'protein' ? '2' : stage.id === 'cell' ? '3' : '4'}
                </span>

                {/* Icon ring */}
                <div className="relative z-10 flex h-20 w-20 items-center justify-center rounded-full border border-white/10 bg-white/[0.02] transition-all duration-500 group-hover:border-current group-hover:bg-white/[0.05]">
                  <span
                    className="h-10 w-10 transition-transform duration-500 group-hover:scale-110"
                    style={{ color: `var(--color-${stage.accent}-400)` }}
                  >
                    {stage.icon}
                  </span>
                </div>

                {/* Label */}
                <h3 className="mt-5 font-display text-lg font-semibold text-mist-50">
                  {stage.label}
                </h3>

                {/* Description */}
                <p className="mt-3 max-w-xs text-sm leading-relaxed text-mist-400">
                  {stage.description}
                </p>

                {/* Arrow to next stage (except last) */}
                {i < STAGES.length - 1 && (
                  <motion.div
                    aria-hidden="true"
                    initial={{ opacity: 0, scaleX: 0 }}
                    animate={{ opacity: 1, scaleX: 1 }}
                    transition={{ duration: 0.8, ease: EASE, delay: 0.15 * i + 0.3 }}
                    className="absolute top-[42%] right-0 h-px w-full origin-left"
                    style={{ transformOrigin: '0% 50%' }}
                  >
                    <svg viewBox="0 0 100 2" preserveAspectRatio="none" className="h-full w-full">
                      <path d="M0 1 L100 1" {...ARROW_STYLE} style={{ stroke: stage.color }} />
                    </svg>
                  </motion.div>
                )}
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}