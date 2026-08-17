import { cn } from '../lib/cn'

type LogoProps = {
  className?: string
  /** show the wordmark next to the mark */
  wordmark?: boolean
}

export default function Logo({ className, wordmark = true }: LogoProps) {
  return (
    <span className={cn('inline-flex items-center gap-2.5', className)}>
      <span
        aria-hidden="true"
        className="relative grid h-9 w-9 place-items-center rounded-xl border border-white/10 bg-ink-800 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]"
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
          <path d="M5.5 3.5c2.4 3 2.4 14 0 17" stroke="#1fd3b0" strokeWidth="2" strokeLinecap="round" />
          <path d="M18.5 3.5c-2.4 3-2.4 14 0 17" stroke="#4c7bff" strokeWidth="2" strokeLinecap="round" />
          <path d="M6.5 8h11M5.8 12h12.4M6.5 16h11" stroke="#9682ff" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
        <span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-bio-500" />
      </span>
      {wordmark && (
        <span className="font-display text-lg font-semibold tracking-tight text-mist-50">
          Aurion<span className="text-bio-400">.</span>
          <span className="ml-1 hidden text-sm font-medium text-mist-400 sm:inline">bio</span>
        </span>
      )}
    </span>
  )
}
