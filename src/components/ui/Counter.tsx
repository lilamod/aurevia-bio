import { useEffect, useRef, useState } from 'react'
import { animate, useInView } from 'framer-motion'
import { EASE } from '../../lib/motion'

type CounterProps = {
  value: number
  decimals?: number
  prefix?: string
  suffix?: string
  duration?: number
  className?: string
}

/** Counts from 0 to `value` when scrolled into view. */
export default function Counter({
  value,
  decimals = 0,
  prefix = '',
  suffix = '',
  duration = 2,
  className,
}: CounterProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.6 })
  const [announced, setAnnounced] = useState(`0`)

  useEffect(() => {
    const node = ref.current
    if (!inView || !node) return

    const final = `${prefix}${value.toFixed(decimals)}${suffix}`
    const controls = animate(0, value, {
      duration,
      ease: EASE,
      onUpdate: (v) => {
        node.textContent = `${prefix}${v.toFixed(decimals)}${suffix}`
      },
      onComplete: () => setAnnounced(final),
    })
    return () => controls.stop()
  }, [inView, value, decimals, prefix, suffix, duration])

  return (
    <>
      <span ref={ref} className={className} aria-hidden="true">
        {prefix}0{suffix}
      </span>
      <span className="sr-only" aria-live="polite" aria-atomic="true">
        {announced}
      </span>
    </>
  )
}
