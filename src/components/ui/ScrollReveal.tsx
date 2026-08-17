import { motion, useScroll, useTransform } from 'framer-motion'
import type { Variants } from 'framer-motion'
import type { ReactNode, HTMLAttributes } from 'react'
import { useRef } from 'react'
import * as React from 'react'
import { EASE } from '../../lib/motion'

interface ScrollRevealProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode
  /** Animation variant */
  variant?: 'fadeUp' | 'fadeDown' | 'fadeIn' | 'scaleIn' | 'slideLeft' | 'slideRight' | 'lineReveal' | 'clipPath'
  /** Stagger children */
  stagger?: number
  /** Delay before animation (seconds) */
  delay?: number
  /** Initial offset distance in px (applied to directional fade/slide variants) */
  distance?: number
  /** Viewport trigger amount */
  amount?: number
  /** Root margin for intersection observer */
  rootMargin?: string
  /** Run once or every time */
  once?: boolean
  /** Custom transform */
  style?: React.CSSProperties
  /** ClassName */
  className?: string
  /** Scroll-linked parallax */
  parallax?: 'none' | 'slow' | 'medium' | 'fast'
}

const buildVariants = (distance: number): Record<string, any> => ({
  fadeUp: {
    hidden: { opacity: 0, y: distance },
    visible: { opacity: 1, y: 0, transition: { duration: 0.85, ease: EASE } },
  },
  fadeDown: {
    hidden: { opacity: 0, y: -distance },
    visible: { opacity: 1, y: 0, transition: { duration: 0.85, ease: EASE } },
  },
  fadeIn: {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 0.9, ease: EASE } },
  },
  scaleIn: {
    hidden: { opacity: 0, scale: 0.92 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.85, ease: EASE } },
  },
  slideLeft: {
    hidden: { opacity: 0, x: -distance },
    visible: { opacity: 1, x: 0, transition: { duration: 0.85, ease: EASE } },
  },
  slideRight: {
    hidden: { opacity: 0, x: distance },
    visible: { opacity: 1, x: 0, transition: { duration: 0.85, ease: EASE } },
  },
  lineReveal: {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.05 },
    },
  },
  clipPath: {
    hidden: { clipPath: 'inset(0 100% 0 0)' },
    visible: {
      clipPath: 'inset(0 0% 0 0)',
      transition: { duration: 1.1, ease: [0.76, 0, 0.24, 1] },
    },
  },
})

const CHILD_VARIANTS = {
  lineReveal: {
    hidden: { opacity: 0, y: '110%' },
    visible: { opacity: 1, y: 0, transition: { duration: 0.9, ease: EASE } },
  },
  default: {
    hidden: { opacity: 0, y: 24 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
  },
} as const

export default function ScrollReveal({
  children,
  variant = 'fadeUp',
  stagger = 0.08,
  delay = 0,
  distance = 40,
  amount = 0.15,
  rootMargin = '0px 0px -60px 0px',
  once = true,
  style,
  className = '',
  parallax = 'none',
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })

  const y = useTransform(
    scrollYProgress,
    [0, 1],
    parallax === 'slow' ? [0, -80] : parallax === 'medium' ? [0, -160] : parallax === 'fast' ? [0, -300] : [0, 0]
  )

  const variantConfig = buildVariants(distance)[variant]
  const childVariant = variant === 'lineReveal' ? CHILD_VARIANTS.lineReveal : CHILD_VARIANTS.default

  // motion.div variants expects a Variants object (map of variant names), not a single Variant
  const variants = { hidden: variantConfig.hidden, visible: variantConfig.visible } as Variants

  return (
    <motion.div
      ref={ref}
      style={{ ...style, y: parallax !== 'none' ? y : undefined }}
      className={className}
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount, margin: rootMargin }}
      transition={{ delay, ...(stagger && { staggerChildren: stagger, delayChildren: delay }) }}
    >
      {React.Children.map(children, (child, i) =>
        React.isValidElement(child)
          ? React.cloneElement(child as React.ReactElement<any>, {
              variants: childVariant,
              custom: i,
            })
          : child
      )}
    </motion.div>
  )
}