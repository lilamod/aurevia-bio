import { motion } from 'framer-motion'
import type { ReactNode } from 'react'
import type { MotionProps } from 'framer-motion'
import { useCardTilt } from '../../hooks/useMagnetic'
import { cn } from '../../lib/cn'

interface TiltCardProps {
  children: ReactNode
  /** Maximum tilt angle in degrees */
  maxTilt?: number
  /** Additional className */
  className?: string
  /** Style */
  style?: React.CSSProperties
  /** Spring config */
  springConfig?: { stiffness: number; damping: number; mass: number }
  /** Pass through motion props */
  motionProps?: Omit<MotionProps, 'style' | 'className' | 'onMouseMove' | 'onMouseLeave'>
}

export default function TiltCard({
  children,
  maxTilt = 8,
  className = '',
  style,
  springConfig,
  motionProps,
}: TiltCardProps) {
  const { ref, rotateX, rotateY } = useCardTilt({ maxTilt, springConfig })

  return (
    <motion.div
      ref={ref}
      data-tilt
      className={cn(
        'tilt-card relative overflow-hidden rounded-3xl bg-gradient-to-br from-white/[0.02] to-white/[0.005] border border-white/10',
        className
      )}
      style={{
        ...style,
        rotateX,
        rotateY,
        transformStyle: 'preserve-3d',
        transformPerspective: 1000,
      }}
      {...motionProps}
    >
      {/* Hover glow */}
      <motion.div
        className="pointer-events-none absolute -inset-4 bg-gradient-to-br from-bio-500/20 to-helix-500/10 rounded-[2rem] opacity-0 blur-[60px]"
        animate={{ opacity: 0 }}
        transition={{ duration: 0.5 }}
      />
      <div className="relative z-10 p-7">{children}</div>
    </motion.div>
  )
}