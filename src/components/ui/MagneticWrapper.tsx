import { motion } from 'framer-motion'
import type { ReactNode } from 'react'
import type { MotionProps } from 'framer-motion'
import { useMagnetic } from '../../hooks/useMagnetic'
import { cn } from '../../lib/cn'

interface MagneticWrapperProps {
  children: ReactNode
  /** Magnetic strength (0-1) */
  strength?: number
  /** Radius in pixels */
  radius?: number
  /** Additional className */
  className?: string
  /** Style */
  style?: React.CSSProperties
  /** Spring config */
  springConfig?: { stiffness: number; damping: number; mass: number }
  /** Whether to apply scale on hover */
  scaleOnHover?: boolean
  /** Pass through motion props */
  motionProps?: Omit<MotionProps, 'style' | 'className'>
}

export default function MagneticWrapper({
  children,
  strength = 0.35,
  radius = 120,
  className = '',
  style,
  springConfig,
  scaleOnHover = false,
  motionProps,
}: MagneticWrapperProps) {
  const { ref, x, y, rawX, rawY } = useMagnetic({ strength, radius, springConfig })

  const isHovering = rawX.get() !== 0 || rawY.get() !== 0

  return (
    <motion.div
      ref={ref}
      data-magnetic
      className={cn('magnetic-wrapper', className)}
      style={{
        ...style,
        x,
        y,
        ...(scaleOnHover && isHovering && { scale: 1.03 }),
      }}
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
      {...motionProps}
    >
      {children}
    </motion.div>
  )
}