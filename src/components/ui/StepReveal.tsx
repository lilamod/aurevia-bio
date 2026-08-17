import { motion } from 'framer-motion'
import { useState } from 'react'
import type { ReactNode } from 'react'
import { cn } from '../../lib/cn'
import { EASE } from '../../lib/motion'

interface Step {
  index: number
  label: string
  title: string
  description: string
  icon?: ReactNode
  accent?: 'bio' | 'ion' | 'helix'
  /** Optional visual component for the step */
  visual?: ReactNode
}

interface StepRevealProps {
  steps: Step[]
  /** Initial active step index */
  initialActive?: number
  /** Show step visuals in a column */
  vertical?: boolean
  className?: string
  /** Stagger delay between steps */
  stagger?: number
}

const ACCENT_CLASSES = {
  bio: 'bg-bio-500/15 border-bio-500/30 text-bio-400',
  ion: 'bg-ion-500/15 border-ion-500/30 text-ion-400',
  helix: 'bg-helix-500/15 border-helix-500/30 text-helix-400',
} as const

/**
 * Numbered step reveal — DeepPiction's "Precision Platform – Step-by-Step"
 * with clickable tabs and animated content switching.
 */
export default function StepReveal({
  steps,
  initialActive = 0,
  vertical = true,
  className,
  stagger = 0.08,
}: StepRevealProps) {
  const [activeIndex, setActiveIndex] = useState(initialActive)
  const [completed, setCompleted] = useState<Set<number>>(new Set())

  const handleClick = (index: number) => {
    setActiveIndex(index)
    setCompleted((prev) => {
      const next = new Set(prev)
      for (let i = 0; i <= index; i++) next.add(i)
      return next
    })
  }

  return (
    <div className={cn('relative', className)}>
      {/* Step list / tabs */}
      <div
        className={cn(
          'space-y-4',
          vertical ? 'lg:w-[260px] flex-shrink-0' : 'flex flex-wrap gap-4 justify-center',
        )}
        role="tablist"
        aria-label="Platform steps"
      >
        {steps.map((step, i) => {
          const isActive = i === activeIndex
          const isCompleted = completed.has(i)

          return (
            <motion.button
              key={step.index}
              role="tab"
              aria-selected={isActive}
              aria-controls={`step-panel-${step.index}`}
              id={`step-tab-${step.index}`}
              tabIndex={isActive ? 0 : -1}
              onClick={() => handleClick(i)}
              className={cn(
                'group relative flex items-start gap-4 text-left transition-all duration-400',
                isActive && 'data-[active]:true',
                vertical ? 'w-full' : 'flex-1 min-w-[180px]',
              )}
              whileHover={{ x: vertical ? 4 : 0, y: vertical ? 0 : -4 }}
              variants={{
                inactive: { opacity: 0.5 },
                completed: { opacity: 1 },
                active: { opacity: 1 },
              }}
              animate={isActive ? 'active' : isCompleted ? 'completed' : 'inactive'}
            >
              {/* Step number */}
              <div
                className={cn(
                  'flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border-2 font-display text-xl font-bold transition-all duration-400',
                  isActive
                    ? ACCENT_CLASSES[step.accent ?? 'bio']
                    : isCompleted
                    ? 'bg-white/5 border-white/20 text-mist-300'
                    : 'bg-white/3 border-white/8 text-mist-500',
                )}
              >
                {isCompleted && !isActive ? (
                  <svg viewBox="0 0 20 20" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="3">
                    <polyline points="4 10 8 14 16 6" />
                  </svg>
                ) : (
                  String(step.index).padStart(2, '0')
                )}
              </div>

              {/* Step content */}
              <div className="flex-1 min-w-0">
                <span className="block font-mono text-[0.62rem] uppercase tracking-widest text-mist-500">
                  step {String(step.index).padStart(2, '0')}
                </span>
                <h4
                  className={cn(
                    'mt-1 font-display text-lg font-semibold transition-colors',
                    isActive ? 'text-mist-50' : 'text-mist-300 group-hover:text-mist-100',
                  )}
                >
                  {step.title}
                </h4>
                {step.label && (
                  <span className="mt-1.5 inline-block font-mono text-[0.6rem] uppercase tracking-wider text-bio-400/70">
                    {step.label}
                  </span>
                )}
              </div>

              {/* Active indicator */}
              {vertical && isActive && (
                <motion.div
                  layoutId="active-indicator"
                  className="absolute left-0 top-0 h-full w-1 rounded-l-xl bg-bio-500"
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                />
              )}
            </motion.button>
          )
        })}
      </div>

      {/* Step panels */}
      <div
        className={cn(
          'relative',
          vertical ? 'flex-1 min-w-0' : 'mt-10 w-full',
        )}
      >
        {steps.map((step, i) => (
          <motion.div
            key={step.index}
            role="tabpanel"
            id={`step-panel-${step.index}`}
            aria-labelledby={`step-tab-${step.index}`}
            initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }}
            animate={i === activeIndex ? { opacity: 1, y: 0, filter: 'blur(0px)' } : { opacity: 0, y: -20, filter: 'blur(8px)' }}
            exit={{ opacity: 0, y: -20, filter: 'blur(8px)' }}
            transition={{ duration: 0.45, ease: EASE, delay: stagger }}
            className="absolute inset-0"
            style={{ display: i === activeIndex ? 'block' : 'none' }}
          >
            <div className="relative overflow-hidden rounded-2xl border border-white/8 bg-white/[0.02] p-7 sm:p-9">
              {step.visual && (
                <div className="mb-6 aspect-video overflow-hidden rounded-xl bg-ink-950/50">
                  {step.visual}
                </div>
              )}

              <div className="space-y-3">
                <span className="inline-block font-mono text-[0.62rem] uppercase tracking-widest text-mist-500">
                  step {String(step.index).padStart(2, '0')} · {step.label}
                </span>
                <h3 className="font-display text-2xl font-semibold text-mist-50 sm:text-3xl">
                  {step.title}
                </h3>
                <p className="text-[0.95rem] leading-relaxed text-mist-400 max-w-2xl">
                  {step.description}
                </p>
              </div>

              {step.icon && (
                <div className="mt-6 flex items-center gap-3">
                  <span className="h-10 w-10 grid place-items-center rounded-xl border border-white/10 bg-white/5 text-bio-400">
                    {step.icon}
                  </span>
                  <span className="font-mono text-sm text-mist-400">Explore this step →</span>
                </div>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}