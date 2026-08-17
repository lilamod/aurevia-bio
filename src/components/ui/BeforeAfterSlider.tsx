import { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { cn } from '../../lib/cn'

interface BeforeAfterSliderProps {
  beforeLabel?: string
  afterLabel?: string
  /** Render the "before" visual */
  before: React.ReactNode
  /** Render the "after" visual */
  after: React.ReactNode
  className?: string
  /** Initial divider position (0-100) */
  initial?: number
}

/**
 * Drag-to-reveal comparison slider — DeepPiction's signature
 * before/after microscopy interaction.
 */
export default function BeforeAfterSlider({
  beforeLabel = 'Before',
  afterLabel = 'After',
  before,
  after,
  className,
  initial = 50,
}: BeforeAfterSliderProps) {
  const [pos, setPos] = useState(initial)
  const containerRef = useRef<HTMLDivElement>(null)
  const dragging = useRef(false)

  const updateFromClientX = (clientX: number) => {
    const el = containerRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const pct = ((clientX - rect.left) / rect.width) * 100
    setPos(Math.max(0, Math.min(100, pct)))
  }

  return (
    <div
      ref={containerRef}
      className={cn(
        'group relative aspect-[4/3] w-full touch-none select-none overflow-hidden rounded-2xl border border-white/10 bg-ink-900 sm:aspect-[16/10]',
        className,
      )}
      onMouseMove={(e) => dragging.current && updateFromClientX(e.clientX)}
      onMouseUp={() => (dragging.current = false)}
      onMouseLeave={() => (dragging.current = false)}
      onTouchStart={(e) => {
        dragging.current = true
        updateFromClientX(e.touches[0].clientX)
      }}
      onTouchMove={(e) => {
        if (!dragging.current) return
        e.preventDefault()
        updateFromClientX(e.touches[0].clientX)
      }}
      onTouchEnd={() => (dragging.current = false)}
    >
      {/* After (base layer, full width) */}
      <div className="absolute inset-0">{after}</div>

      {/* Before (clipped overlay) */}
      <div
        className="absolute inset-0 overflow-hidden"
        style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
      >
        {before}
      </div>

      {/* Labels */}
      <span className="absolute left-3 top-3 rounded-full bg-ink-950/70 px-2.5 py-1 font-mono text-[0.6rem] uppercase tracking-widest text-mist-300 backdrop-blur">
        {beforeLabel}
      </span>
      <span className="absolute right-3 top-3 rounded-full bg-bio-500/20 px-2.5 py-1 font-mono text-[0.6rem] uppercase tracking-widest text-bio-300 backdrop-blur">
        {afterLabel}
      </span>

      {/* Divider handle */}
      <div
        className="absolute top-0 bottom-0 z-10 w-0.5 -translate-x-1/2 bg-white/80 shadow-[0_0_12px_rgba(255,255,255,0.6)]"
        style={{ left: `${pos}%` }}
      >
        <button
          type="button"
          aria-label="Drag to compare before and after"
          onMouseDown={() => (dragging.current = true)}
          onTouchStart={() => (dragging.current = true)}
          className="absolute left-1/2 top-1/2 grid h-9 w-9 -translate-x-1/2 -translate-y-1/2 cursor-ew-resize place-items-center rounded-full border border-white/30 bg-ink-950/80 text-mist-50 backdrop-blur transition-transform duration-200 hover:scale-110"
        >
          <motion.span
            animate={{ x: [0, 2, 0, -2, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="text-xs"
          >
            ⇄
          </motion.span>
        </button>
      </div>
    </div>
  )
}
