import type { Transition, Variants } from 'framer-motion'

/** Signature ease used across the site (expo-out). */
export const EASE: Transition['ease'] = [0.16, 1, 0.3, 1]
export const EASE_SPRING: Transition['ease'] = [0.22, 1, 0.36, 1]
export const EASE_SHARP: Transition['ease'] = [0.4, 0, 0.2, 1]

/** Default viewport config for whileInView reveals. */
export const VIEWPORT = { once: true, amount: 0.15, margin: '0px 0px -60px 0px' } as const
export const VIEWPORT_FULL = { once: true, amount: 0.02, margin: '0px' } as const

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 34 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.85, ease: EASE } },
}

export const fadeDown: Variants = {
  hidden: { opacity: 0, y: -34 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.85, ease: EASE } },
}

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.9, ease: EASE } },
}

export const fadeOut: Variants = {
  visible: { opacity: 1 },
  hidden: { opacity: 0, transition: { duration: 0.5, ease: EASE_SHARP } },
}

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.94 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.85, ease: EASE } },
}

export const slideInLeft: Variants = {
  hidden: { opacity: 0, x: -40 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.85, ease: EASE } },
}

export const slideInRight: Variants = {
  hidden: { opacity: 0, x: 40 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.85, ease: EASE } },
}

/** Parent that staggers its motion children. */
export const staggerParent: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
}

/** Child used inside a staggerParent — pairs with fadeUp/staggerParent. */
export const staggerChild: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
}

export const staggerChildFast: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE } },
}

/** Text reveal line-by-line. */
export const textLineReveal: Variants = {
  hidden: { opacity: 0, y: '110%' },
  visible: { opacity: 1, y: 0, transition: { duration: 0.95, ease: EASE } },
}

/** Character scramble/decode effect. */
export const textScramble: Variants = {
  hidden: { opacity: 0, filter: 'blur(8px)' },
  visible: { opacity: 1, filter: 'blur(0px)', transition: { duration: 1.2, ease: EASE } },
}

/** Magnetic hover - scales and follows cursor. */
export const magneticHover: Variants = {
  initial: { scale: 1, x: 0, y: 0 },
  hover: {
    scale: 1.02,
    transition: { type: 'spring', stiffness: 300, damping: 30, mass: 0.8 },
  },
  tap: { scale: 0.98 },
}

/** Card hover with 3D tilt. */
export const cardTilt: Variants = {
  initial: { rotateX: 0, rotateY: 0, z: 0 },
  hover: {
    rotateX: 0,
    rotateY: 0,
    z: 20,
    boxShadow: '0 40px 80px -20px rgba(0,0,0,0.6), 0 0 0 1px rgba(31,211,176,0.15)',
    transition: { type: 'spring', stiffness: 200, damping: 25, mass: 0.6 },
  },
}

/** Section transition - clip path wipe. */
export const sectionWipe: Variants = {
  hidden: { clipPath: 'inset(0 100% 0 0)' },
  visible: {
    clipPath: 'inset(0 0% 0 0)',
    transition: { duration: 1.1, ease: [0.76, 0, 0.24, 1] },
  },
  exit: {
    clipPath: 'inset(0 0 0 100%)',
    transition: { duration: 0.9, ease: [0.76, 0, 0.24, 1] },
  },
}

/** Number counter spring. */
export const counterSpring: Transition = {
  type: 'spring',
  stiffness: 120,
  damping: 18,
  mass: 1.2,
}

/** Page load sequence. */
export const pageLoad = {
  initial: { opacity: 0 },
  animate: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.2,
    },
  },
}

export const pageLoadItem: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.9, ease: EASE } },
}

/** Scroll-linked parallax config. */
export const parallaxConfig = {
  slow: { y: [0, -80] },
  medium: { y: [0, -160] },
  fast: { y: [0, -300] },
} as const

/** Viewport entrance configs for different element types. */
export const ENTRANCE = {
  hero: { duration: 1.2, ease: EASE, delay: 0.1 },
  section: { duration: 0.9, ease: EASE, delay: 0.05 },
  card: { duration: 0.7, ease: EASE_SPRING },
  stat: { duration: 1.4, ease: [0.16, 1, 0.3, 1] },
} as const