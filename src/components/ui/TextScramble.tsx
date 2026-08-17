import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { textScramble } from '../../lib/motion'

const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+-=[]{}|;:,.<>?'

interface TextScrambleProps {
  text: string
  className?: string
  /** Delay before starting scramble (seconds) */
  delay?: number
  /** Duration of scramble per character (seconds) */
  speed?: number
  /** Characters to use for scrambling */
  charset?: string
  /** Trigger on viewport enter */
  triggerOnce?: boolean
  /** Callback when scramble completes */
  onComplete?: () => void
}

export default function TextScramble({
  text,
  className = '',
  delay = 0,
  speed = 0.04,
  charset = CHARS,
  triggerOnce = true,
  onComplete,
}: TextScrambleProps) {
  const [displayText, setDisplayText] = useState('')
  const [isScrambling, setIsScrambling] = useState(false)
  const ref = useRef<HTMLSpanElement>(null)
  const rafRef = useRef<number | undefined>(undefined)
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  const resolvedRef = useRef(false)

  useEffect(() => {
    const scramble = (target: string) => {
      let iteration = 0
      const maxIterations = Math.ceil(1 / speed)
      resolvedRef.current = false

      const tick = () => {
        let display = ''
        for (let i = 0; i < target.length; i++) {
          if (i < iteration) {
            display += target[i]
          } else {
            display += charset[Math.floor(Math.random() * charset.length)]
          }
        }
        setDisplayText(display)

        if (iteration >= maxIterations) {
          setDisplayText(target)
          setIsScrambling(false)
          resolvedRef.current = true
          onComplete?.()
          return
        }
        iteration++
        rafRef.current = requestAnimationFrame(tick)
      }
      rafRef.current = requestAnimationFrame(tick)
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !resolvedRef.current) {
          timeoutRef.current = setTimeout(() => {
            setIsScrambling(true)
            scramble(text)
          }, delay * 1000)
          if (triggerOnce) observer.unobserve(entry.target)
        }
      },
      { threshold: 0.3, rootMargin: '0px 0px -50px 0px' }
    )

    if (ref.current) observer.observe(ref.current)
    return () => {
      observer.disconnect()
      if (timeoutRef.current) clearTimeout(timeoutRef.current)
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [text, delay, triggerOnce, speed, charset, onComplete])

  return (
    <motion.span
      ref={ref}
      className={className}
      variants={textScramble}
      initial="hidden"
      animate={isScrambling ? 'visible' : 'hidden'}
    >
      {displayText || text}
    </motion.span>
  )
}