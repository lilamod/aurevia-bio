import { useRef, useState, useEffect } from 'react'
import { motion, useMotionValue, animate } from 'framer-motion'
import { cn } from '../../lib/cn'

interface InfiniteMarqueeProps {
  /** Items to scroll (logo strings, components, etc.) */
  items: React.ReactNode[]
  /** Gap between items */
  gap?: number
  /** Scroll speed in px/s */
  speed?: number
  /** Scroll direction */
  direction?: 'left' | 'right'
  /** Pause on hover */
  pauseOnHover?: boolean
  /** ClassName for outer container */
  className?: string
  /** Item wrapper className */
  itemClassName?: string
  /** Show gradient masks on sides */
  showMasks?: boolean
  /** Reverse order */
  reverse?: boolean
}

/**
 * Infinite looping marquee — used for partner logos, trust badges, publications.
 * DeepPiction style: duplicated items, CSS mask fade edges, hover pause.
 */
export default function InfiniteMarquee({
  items,
  gap = 48,
  speed = 40,
  direction = 'left',
  pauseOnHover = true,
  className,
  itemClassName,
  showMasks = true,
  reverse = false,
}: InfiniteMarqueeProps) {
  const effectiveDirection = reverse ? (direction === 'left' ? 'right' : 'left') : direction
  const trackRef = useRef<HTMLDivElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const x = useMotionValue(0)
  const [isHovering, setIsHovering] = useState(false)
  const controlsRef = useRef<ReturnType<typeof animate> | null>(null)

  // Calculate total content width
  useEffect(() => {
    const track = trackRef.current
    if (!track) return
    const firstChild = track.firstElementChild as HTMLElement
    if (!firstChild) return
    const childWidth = firstChild.getBoundingClientRect().width + gap
    const totalWidth = childWidth * items.length
    // We only need one set width for the loop calculation
    track.style.width = `${totalWidth}px`
  }, [items.length, gap])

  // Loop animation
  useEffect(() => {
    const track = trackRef.current
    if (!track) return

    const firstChild = track.firstElementChild as HTMLElement
    if (!firstChild) return

    const childWidth = firstChild.getBoundingClientRect().width + gap
    const totalWidth = childWidth * items.length
    const duration = totalWidth / speed

    const controls = animate(
      x,
      effectiveDirection === 'left' ? -totalWidth : 0,
      {
        duration,
        ease: 'linear',
        repeat: Infinity,
        repeatType: 'loop',
      },
    )
    controlsRef.current = controls

    return () => {
      controls.stop()
      controlsRef.current = null
    }
  }, [x, speed, effectiveDirection, items.length, gap])

  // Pause on hover
  useEffect(() => {
    const controls = controlsRef.current
    if (!controls) return
    if (pauseOnHover && isHovering) controls.pause()
    else controls.play()
  }, [isHovering, pauseOnHover])

  return (
    <div
      ref={containerRef}
      className={cn(
        'relative overflow-hidden',
        showMasks && '[mask-image:linear-gradient(to_right,transparent_0%,black_10%,black_90%,transparent_100%)] [-webkit-mask-image:linear-gradient(to_right,transparent_0%,black_10%,black_90%,transparent_100%)]',
        className,
      )}
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
    >
      <motion.div
        ref={trackRef}
        style={{ x, display: 'flex', gap }}
        className="flex"
      >
        {items.map((item, i) => (
          <div key={i} className={cn('flex-shrink-0', itemClassName)}>
            {item}
          </div>
        ))}
        {/* Duplicate for seamless loop */}
        {items.map((item, i) => (
          <div key={`dup-${i}`} className={cn('flex-shrink-0', itemClassName)}>
            {item}
          </div>
        ))}
      </motion.div>
    </div>
  )
}

/** Convenience: logo item wrapper */
export function MarqueeLogo({ children, href, className }: { children: React.ReactNode; href?: string; className?: string }) {
  return (
    <div className={cn('flex items-center gap-3 py-2 opacity-70 transition-opacity hover:opacity-100', className)}>
      {href ? (
        <a href={href} className="flex items-center" target="_blank" rel="noopener noreferrer">
          {children}
        </a>
      ) : (
        <span>{children}</span>
      )}
    </div>
  )
}