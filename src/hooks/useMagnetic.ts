import { useRef, useEffect } from 'react'
import { useMotionValue, useSpring, useScroll } from 'framer-motion'

/**
 * Magnetic interaction hook — element follows cursor within a radius,
 * with springy return. Used for buttons, cards, icons.
 */
export function useMagnetic({
  strength = 0.35,
  radius = 120,
  springConfig = { stiffness: 300, damping: 30, mass: 0.8 },
}: {
  strength?: number
  radius?: number
  springConfig?: { stiffness: number; damping: number; mass: number }
} = {}) {
  const ref = useRef<HTMLDivElement>(null)
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const sx = useSpring(mx, springConfig)
  const sy = useSpring(my, springConfig)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    // Magnetic effects are pointer-driven; disable on touch/coarse pointers so
    // they never hijack scroll or trigger accidental movement on mobile.
    const fine = window.matchMedia('(pointer: fine)')
    if (!fine.matches) return

    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect()
      const cx = rect.left + rect.width / 2
      const cy = rect.top + rect.height / 2
      const dx = e.clientX - cx
      const dy = e.clientY - cy
      const dist = Math.hypot(dx, dy)

      if (dist < radius) {
        const force = (1 - dist / radius) * strength
        mx.set(dx * force)
        my.set(dy * force)
      } else {
        mx.set(0)
        my.set(0)
      }
    }

    const onLeave = () => {
      mx.set(0)
      my.set(0)
    }

    el.addEventListener('mousemove', onMove)
    el.addEventListener('mouseleave', onLeave)
    return () => {
      el.removeEventListener('mousemove', onMove)
      el.removeEventListener('mouseleave', onLeave)
    }
  }, [mx, my, radius, strength])

  return { ref, x: sx, y: sy, rawX: mx, rawY: my }
}

/**
 * 3D card tilt hook — rotates card based on cursor position.
 */
export function useCardTilt({
  maxTilt = 8,
  springConfig = { stiffness: 200, damping: 25, mass: 0.6 },
}: {
  maxTilt?: number
  springConfig?: { stiffness: number; damping: number; mass: number }
} = {}) {
  const ref = useRef<HTMLDivElement>(null)
  const rx = useMotionValue(0)
  const ry = useMotionValue(0)
  const srx = useSpring(rx, springConfig)
  const sry = useSpring(ry, springConfig)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    // Tilt is pointer-driven; skip on coarse/touch pointers to preserve scroll.
    const fine = window.matchMedia('(pointer: fine)')
    if (!fine.matches) return

    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect()
      const px = (e.clientX - rect.left) / rect.width - 0.5
      const py = (e.clientY - rect.top) / rect.height - 0.5
      ry.set(px * maxTilt)
      rx.set(-py * maxTilt)
    }
    const onLeave = () => {
      rx.set(0)
      ry.set(0)
    }
    el.addEventListener('mousemove', onMove)
    el.addEventListener('mouseleave', onLeave)
    return () => {
      el.removeEventListener('mousemove', onMove)
      el.removeEventListener('mouseleave', onLeave)
    }
  }, [rx, ry, maxTilt])

  return { ref, rotateX: srx, rotateY: sry }
}

/**
 * Scroll progress hook for a section.
 */
export function useScrollProgress(
  target: React.RefObject<HTMLElement | null>,
  offsets: readonly string[] = ['start end', 'end start']
) {
  const { scrollYProgress } = useScroll({
    target,
    offset: offsets as never,
  })
  return scrollYProgress
}

/**
 * Cursor-follow glow/orb.
 */
export function useCursorGlow() {
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 180, damping: 25, mass: 1 })
  const sy = useSpring(y, { stiffness: 180, damping: 25, mass: 1 })

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      x.set(e.clientX / window.innerWidth)
      y.set(e.clientY / window.innerHeight)
    }
    window.addEventListener('mousemove', onMove)
    return () => window.removeEventListener('mousemove', onMove)
  }, [x, y])

  return { x: sx, y: sy }
}