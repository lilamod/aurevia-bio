import type { ReactNode } from 'react'
import { cn } from '../../lib/cn'
import Eyebrow from './Eyebrow'
import Reveal from './Reveal'

type SectionHeadingProps = {
  eyebrow: string
  title: ReactNode
  description?: ReactNode
  align?: 'left' | 'center'
  className?: string
  /** id on the h2 so sections can reference it via aria-labelledby */
  id?: string
}

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'center',
  className,
  id,
}: SectionHeadingProps) {
  const centered = align === 'center'
  return (
    <div className={cn('max-w-3xl', centered && 'mx-auto text-center', className)}>
      <Reveal>
        <Eyebrow className={centered ? 'justify-center' : ''}>{eyebrow}</Eyebrow>
      </Reveal>
      <Reveal delay={0.08}>
        <h2
          id={id}
          className="mt-5 font-display text-3xl font-semibold leading-[1.08] tracking-tight text-mist-50 sm:text-4xl lg:text-5xl"
        >
          {title}
        </h2>
      </Reveal>
      {description && (
        <Reveal delay={0.16}>
          <p className="mt-5 text-base leading-relaxed text-mist-400 sm:text-lg">{description}</p>
        </Reveal>
      )}
    </div>
  )
}
