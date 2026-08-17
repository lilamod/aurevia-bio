import { motion } from 'framer-motion'
import type { ReactNode } from 'react'
import { EASE, VIEWPORT } from '../../lib/motion'

type RevealProps = {
  children: ReactNode
  delay?: number
  y?: number
  duration?: number
  className?: string
}

/** Scroll-triggered fade-and-rise wrapper used across all sections. */
export default function Reveal({ children, delay = 0, y = 32, duration = 0.8, className }: RevealProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT}
      transition={{ duration, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  )
}
