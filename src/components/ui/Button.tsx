import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { cn } from '../../lib/cn'

type CommonProps = {
  children: ReactNode
  variant?: 'primary' | 'outline' | 'ghost'
  size?: 'md' | 'lg'
  icon?: boolean
  className?: string
}

type AnchorButtonProps = CommonProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof CommonProps> & {
    href: string
  }

type NativeButtonProps = CommonProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof CommonProps> & {
    href?: undefined
  }

type ButtonProps = AnchorButtonProps | NativeButtonProps

const base =
  'group relative inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full font-semibold transition-all duration-300 focus-visible:outline-none'

const variants = {
  primary:
    'bg-bio-500 text-ink-950 hover:bg-bio-400 hover:shadow-[0_0_44px_-8px_rgba(31,211,176,0.85)] active:scale-[0.98]',
  outline:
    'border border-white/15 text-mist-100 hover:border-bio-500/60 hover:text-bio-300 hover:bg-bio-500/5 active:scale-[0.98]',
  ghost: 'text-mist-200 hover:text-bio-300',
}

const sizes = {
  md: 'px-5 py-2.5 text-sm',
  lg: 'px-7 py-3.5 text-[0.95rem]',
}

export default function Button(props: ButtonProps) {
  const { children, variant = 'primary', size = 'md', icon = false, className, ...rest } = props

  const classes = cn(base, variants[variant], sizes[size], className)

  const iconEl = icon ? (
    <ArrowUpRight
      aria-hidden="true"
      className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
    />
  ) : null

  if ('href' in props && props.href !== undefined) {
    const { href, ...anchorRest } = rest as AnchorHTMLAttributes<HTMLAnchorElement>
    return (
      <a href={href} className={classes} {...anchorRest}>
        {children}
        {iconEl}
      </a>
    )
  }

  const buttonRest = rest as ButtonHTMLAttributes<HTMLButtonElement>
  return (
    <button type="button" className={classes} {...buttonRest}>
      {children}
      {iconEl}
    </button>
  )
}
