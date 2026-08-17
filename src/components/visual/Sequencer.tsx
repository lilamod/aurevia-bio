import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { cn } from '../../lib/cn'

/** Bases and their complementary pair (A·T, C·G). */
const BASES = ['A', 'T', 'C', 'G'] as const
type Base = (typeof BASES)[number]
const COMPLEMENT: Record<Base, Base> = { A: 'T', T: 'A', C: 'G', G: 'C' }
const BASE_COLOR: Record<Base, string> = {
  A: 'text-bio-400 border-bio-500/40 bg-bio-500/10',
  T: 'text-ion-400 border-ion-500/40 bg-ion-500/10',
  C: 'text-helix-400 border-helix-500/40 bg-helix-500/10',
  G: 'text-bio-300 border-bio-500/40 bg-bio-500/10',
}

const LEN = 16

/**
 * A small "design your organism" toy: tap a base to mutate the strand and watch
 * the complementary strand re-write in real time. Purely decorative, but makes the
 * synthetic-biology premise tangible and interactive.
 */
export default function Sequencer() {
  const [strand, setStrand] = useState<Base[]>(() =>
    Array.from({ length: LEN }, (_, i) => (BASES[i % 4] as Base)),
  )
  const [mutations, setMutations] = useState(0)

  const complement = useMemo(() => strand.map((b) => COMPLEMENT[b]), [strand])

  const mutate = (i: number) => {
    setStrand((prev) => {
      const next = [...prev]
      const cur = BASES.indexOf(next[i])
      next[i] = BASES[(cur + 1) % 4] as Base
      return next
    })
    setMutations((m) => m + 1)
  }

  const reset = () => {
    setStrand(Array.from({ length: LEN }, (_, i) => BASES[i % 4] as Base))
    setMutations(0)
  }

  return (
    <div className="rounded-2xl border border-white/8 bg-ink-900/50 p-5">
      <div className="mb-4 flex items-center justify-between">
        <span className="font-mono text-[0.62rem] uppercase tracking-[0.24em] text-mist-500">
          design console · {mutations} edits
        </span>
        <button
          type="button"
          onClick={reset}
          className="rounded-md border border-white/10 px-2.5 py-1 font-mono text-[0.6rem] uppercase tracking-wider text-mist-400 transition-colors hover:border-bio-500/50 hover:text-bio-300"
        >
          reset strand
        </button>
      </div>

      {/* Template strand — tappable */}
      <div className="flex flex-wrap gap-1.5" role="group" aria-label="Template strand — tap a base to mutate it">
        {strand.map((b, i) => (
          <motion.button
            key={`t-${i}`}
            type="button"
            onClick={() => mutate(i)}
            whileTap={{ scale: 0.85 }}
            aria-label={`Base ${i + 1}: ${b}. Click to mutate.`}
            className={cn(
              'grid h-9 w-9 place-items-center rounded-lg border font-mono text-sm font-semibold transition-colors',
              BASE_COLOR[b],
            )}
          >
            {b}
          </motion.button>
        ))}
      </div>

      {/* Complement strand — auto-derived */}
      <div className="mt-2 flex flex-wrap gap-1.5" aria-hidden="true">
        {complement.map((b, i) => (
          <div
            key={`c-${i}`}
            className={cn(
              'grid h-9 w-9 place-items-center rounded-lg border font-mono text-sm font-semibold opacity-70',
              BASE_COLOR[b],
            )}
          >
            {b}
          </div>
        ))}
      </div>

      <p className="mt-4 font-mono text-[0.62rem] leading-relaxed text-mist-500">
        Tap any base to compile a mutation. The complement re-writes instantly —
        exactly how Aurion's editors verify every edit before it ships.
      </p>
    </div>
  )
}
