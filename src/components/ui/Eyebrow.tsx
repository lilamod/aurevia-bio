import type { ReactNode } from 'react'
import { cn } from '../../lib/cn'

type EyebrowProps = {
  children: ReactNode
  className?: string
  dot?: boolean
}

export default function Eyebrow({ children, className, dot = true }: EyebrowProps) {
  return (
    <span className={cn('eyebrow', className)}>
      {dot && (
        <span
          aria-hidden="true"
          className="h-1.5 w-1.5 shrink-0 animate-pulse-dot rounded-full bg-bio-500"
        />
      )}
      {children}
    </span>
  )
}
