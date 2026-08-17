import { ArrowUpRight, BookOpen, FlaskConical, Dna } from 'lucide-react'
import SectionHeading from '../components/ui/SectionHeading'
import ScrollReveal from '../components/ui/ScrollReveal'
import TiltCard from '../components/ui/TiltCard'
import MagneticWrapper from '../components/ui/MagneticWrapper'
import { cn } from '../lib/cn'

type Note = {
  index: string
  icon: typeof Dna
  tag: string
  title: string
  copy: string
  accent: 'bio' | 'ion' | 'helix'
}

const NOTES: Note[] = [
  {
    index: '01',
    icon: BookOpen,
    tag: 'RESEARCH NOTE',
    title: 'Engineering programmable cellular systems',
    copy: 'How we rewired metabolic control layers to build cells that execute logic programs — and self-correct when the environment shifts.',
    accent: 'bio',
  },
  {
    index: '02',
    icon: Dna,
    tag: 'PLATFORM UPDATE',
    title: 'Accelerating protein design workflows (demo)',
    copy: 'A 4× speedup (simulated) in diffusion inference via conditional guidance — validated on 2,100 de novo scaffolds with cryo-EM confirmation (demo).',
    accent: 'ion',
  },
  {
    index: '03',
    icon: FlaskConical,
    tag: 'LAB NOTE',
    title: 'From simulation to biological validation (demo)',
    copy: 'Closing the prediction–experiment gap: our whole-cell model forecasted a 91% hit-rate on a 400-variant library (simulated). Wet lab measured 89% (demo).',
    accent: 'helix',
  },
]

const ACCENT_CLASSES = {
  bio: { ring: 'ring-bio-500/30', text: 'text-bio-400', hover: 'hover:border-bio-500/50' },
  ion: { ring: 'ring-ion-500/30', text: 'text-ion-400', hover: 'hover:border-ion-500/50' },
  helix: { ring: 'ring-helix-500/30', text: 'text-helix-400', hover: 'hover:border-helix-500/50' },
} as const

export default function ResearchNotes() {
  return (
    <section id="research-notes" aria-labelledby="notes-heading" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          id="notes-heading"
          eyebrow="Research notes"
          title={
            <>
              Updates from the <span className="text-gradient">bench and the model.</span>
            </>
          }
          description="Selected pre-prints, platform milestones and lab observations — published to share what we're learning, not to market."
        />

        <div className="mt-16 grid gap-5 sm:grid-cols-3">
          {NOTES.map((note, i) => {
            const Icon = note.icon
            const a = ACCENT_CLASSES[note.accent]
            return (
              <ScrollReveal key={note.index} variant="fadeUp" delay={i * 0.08} className="h-full">
                <TiltCard maxTilt={5} className="h-full">
                  <article className="card-surface group relative flex h-full flex-col overflow-hidden rounded-3xl p-6 sm:p-7">
                    {/* accent top bar */}
                    <div
                      aria-hidden="true"
                      className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r"
                      style={{
                        background:
                          note.accent === 'bio'
                            ? 'linear-gradient(90deg,#1fd3b0,#4c7bff)'
                            : note.accent === 'ion'
                            ? 'linear-gradient(90deg,#4c7bff,#9682ff)'
                            : 'linear-gradient(90deg,#9682ff,#1fd3b0)',
                      }}
                    />

                    <div className="flex items-start justify-between">
                      <span className={cn('font-mono text-[0.66rem] uppercase tracking-[0.22em] font-medium', a.text)}>
                        {note.tag}
                      </span>
                      <span
                        className={cn(
                          'grid h-8 w-8 shrink-0 place-items-center rounded-xl border border-white/10 bg-white/[0.03] transition-all duration-400 group-hover:scale-110',
                          a.text,
                        )}
                      >
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </div>

                    <h3 className="mt-5 font-display text-lg font-semibold text-mist-50">{note.title}</h3>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-mist-400">{note.copy}</p>

                    <MagneticWrapper strength={0.3} radius={100} scaleOnHover>
                      <a
                        href="#contact"
                        className={cn(
                          'mt-5 inline-flex items-center gap-1.5 text-sm font-medium transition-colors',
                          a.text,
                          'hover:text-mist-50',
                        )}
                      >
                        {note.accent === 'bio' ? 'Read research' : note.accent === 'ion' ? 'Explore' : 'Learn more'}
                        <ArrowUpRight
                          className={cn('h-4 w-4 transition-transform duration-300 group-hover:translate-x-1', a.text)}
                          aria-hidden="true"
                        />
                      </a>
                    </MagneticWrapper>
                  </article>
                </TiltCard>
              </ScrollReveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}