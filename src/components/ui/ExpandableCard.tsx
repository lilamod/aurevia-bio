import { useRef, useState, useEffect } from 'react'
import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion'
import { cn } from '../../lib/cn'
import { ChevronDown, ChevronUp } from 'lucide-react'

interface ExpandableCardProps {
  /** Summary shown when collapsed */
  summary: React.ReactNode
  /** Detail shown when expanded */
  detail: React.ReactNode
  /** Optional header content (icon, tag, etc.) */
  header?: React.ReactNode
  /** Initially expanded */
  defaultOpen?: boolean
  className?: string
  /** Animation spring config */
  springConfig?: { stiffness: number; damping: number; mass: number }
}

/**
 * Smooth height-animating expand/collapse card.
 * DeepPiction's team bios + step-by-step platform tabs pattern.
 */
export default function ExpandableCard({
  summary,
  detail,
  header,
  defaultOpen = false,
  className,
  springConfig = { stiffness: 280, damping: 26, mass: 1 },
}: ExpandableCardProps) {
  const [open, setOpen] = useState(defaultOpen)
  const contentRef = useRef<HTMLDivElement>(null)
  const prefersReduced = useReducedMotion()

  // Animate height via spring
  const height = useMotionValue<number>(0)
  const heightSpring = useSpring(height, springConfig)

  // Set initial height for defaultOpen after first paint.
  useEffect(() => {
    if (defaultOpen && contentRef.current) {
      height.set(contentRef.current.scrollHeight)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Toggle with measured height
  const toggle = () => {
    const el = contentRef.current
    if (!el) return
    const target = open ? 0 : el.scrollHeight
    height.set(target)
    setOpen(!open)
  }

  // Handle reduced motion
  if (prefersReduced) {
    return (
      <article className={cn('group card-surface overflow-hidden rounded-2xl border border-white/10 transition-colors', className)}>
        {header && <div className="px-6 py-4 border-b border-white/8">{header}</div>}
        <div className="px-6 py-4">
          {open ? detail : summary}
        </div>
        <button
          onClick={toggle}
          className="flex w-full items-center justify-between px-6 pb-4 font-mono text-[0.65rem] uppercase tracking-widest text-mist-400 hover:text-mist-200"
          aria-expanded={open}
        >
          <span>{open ? 'Collapse' : 'Expand'}</span>
          {open ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
        </button>
      </article>
    )
  }

  return (
    <article className={cn('group card-surface overflow-hidden rounded-2xl border border-white/10 transition-colors', className)}>
      {header && <div className="px-6 py-4 border-b border-white/8">{header}</div>}

      <div className="px-6 py-4">
        {summary}
      </div>

      <motion.div
        ref={contentRef}
        style={{ height: heightSpring, overflow: 'hidden' }}
        className="px-6 pb-4"
        aria-hidden={!open}
      >
        <div className="border-t border-white/8 pt-4 animate-fade-in">{detail}</div>
      </motion.div>

      <button
        onClick={toggle}
        className="flex w-full items-center justify-between px-6 pb-4 font-mono text-[0.65rem] uppercase tracking-widest text-mist-400 hover:text-mist-200 transition-colors"
        aria-expanded={open}
      >
        <span>{open ? 'Collapse' : 'Expand'}</span>
        <motion.span
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ type: 'spring', stiffness: 300, damping: 25 }}
        >
          <ChevronDown className="h-4 w-4" />
        </motion.span>
      </button>
    </article>
  )
}