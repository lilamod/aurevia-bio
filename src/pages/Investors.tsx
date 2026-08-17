import { ArrowUpRight, Building2 } from 'lucide-react'
import ScrollReveal from '../components/ui/ScrollReveal'
import SectionHeading from '../components/ui/SectionHeading'
import Button from '../components/ui/Button'
import TiltCard from '../components/ui/TiltCard'
import Counter from '../components/ui/Counter'
import { cn } from '../lib/cn'

// Illustrative demo content — names and figures below are fictional and for
// portfolio display only. They are not real investors, rounds, or valuations.
const INVESTORS = [
  { name: 'Meridian Venture Partners', tier: 'Lead', type: 'VC', focus: 'Deep tech & biotech' },
  { name: 'Helix Capital', tier: 'Lead', type: 'VC', focus: 'Bio + health' },
  { name: 'Northwind Ventures', tier: 'Lead', type: 'CVC', focus: 'Frontier tech' },
  { name: 'Cascade Bio Capital', tier: 'Lead', type: 'VC', focus: 'Life sciences' },
  { name: 'Beacon Pioneering', tier: 'Strategic', type: 'VC', focus: 'Bio platform' },
  { name: 'Lumen Capital', tier: 'Strategic', type: 'VC', focus: 'Emerging science' },
  { name: 'Atlas Holdings', tier: 'Strategic', type: 'CVC', focus: 'Life science' },
  { name: 'Sterling Management', tier: 'Strategic', type: 'Asset Mgmt', focus: 'Public markets' },
  { name: 'Crestwood Partners', tier: 'Strategic', type: 'Asset Mgmt', focus: 'Public markets' },
  { name: 'Harbor Management', tier: 'Strategic', type: 'Asset Mgmt', focus: 'Public markets' },
  { name: 'Summit Capital', tier: 'Strategic', type: 'VC', focus: 'Technology' },
  { name: 'Sentinel Fund', tier: 'Strategic', type: 'Sovereign', focus: 'Global growth' },
]

const FUNDING_ROUNDS = [
  { round: 'Seed', date: '2021', amount: '$25M*', lead: 'Meridian Venture Partners', valuation: 'Undisclosed' },
  { round: 'Series A', date: '2022', amount: '$90M*', lead: 'Helix Capital', valuation: 'Illustrative' },
  { round: 'Series B', date: '2024', amount: '$220M*', lead: 'Northwind, Cascade', valuation: 'Illustrative' },
  { round: 'Series C', date: '2026', amount: '$400M*', lead: 'Meridian Venture Partners', valuation: 'Illustrative' },
]

const MILESTONES = [
  { year: '2021', text: 'Founded by Voss, Chen, Al-Rashid, Okafor. Seed round closed (illustrative).' },
  { year: '2022', text: 'BioCompute 1.0 launched. First editing-delivery concept modeled.' },
  { year: '2023', text: 'Demo preclinical package drafted. Series B raised (illustrative).' },
  { year: '2024', text: 'OpenCell Atlas published. 50-parallel autonomous lab concept online.' },
  { year: '2025', text: 'Platform milestone demo. Programs advanced in simulation.' },
  { year: '2026', text: 'Series C (illustrative). New demo program initiated.' },
]

const KEY_METRICS = [
  { value: 0, suffix: '', label: 'Valuation (demo — no real figure)', prefix: '$' },
  { value: 0, suffix: '', label: 'Capital raised (demo — no real figure)' },
  { value: 40, suffix: '+', label: 'Research programs (simulated)' },
  { value: 12, suffix: '×', label: 'Simulated R&D efficiency' },
  { value: 0, suffix: '', label: 'Employees (demo — no real figure)' },
  { value: 127, suffix: '', label: 'Simulated design iterations' },
  { value: 0, suffix: '', label: 'Clinical-stage programs (none)' },
  { value: 0, suffix: '', label: 'Runway (demo — no real figure)' },
]

const BOARD = [
  { name: 'Dr. Elena Marsh', title: 'Meridian Venture Partners', role: 'Board Chair' },
  { name: 'Dr. Aanya Rao', title: 'Helix Capital', role: 'Board Member' },
  { name: 'Marcus Chen', title: 'Aurion Bio (CEO)', role: 'Board Member' },
  { name: 'Dr. Irene Voss', title: 'Aurion Bio (CSO)', role: 'Board Observer' },
  { name: 'Dr. Sarah Al-Rashid', title: 'Aurion Bio (CTO)', role: 'Board Observer' },
  { name: 'Ms. Lena Fischer', title: 'Independent', role: 'Board Member' },
]

export default function Investors() {
  return (
    <div className="relative">
      {/* Hero */}
      <section aria-labelledby="inv-hero-heading" className="relative min-h-[60vh] flex items-center justify-center px-5 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-7xl w-full text-center">
          <ScrollReveal distance={30} delay={0.1}>
            <span className="eyebrow">Investors</span>
          </ScrollReveal>
          <ScrollReveal distance={30} delay={0.2}>
            <h1 id="inv-hero-heading" className="mt-4 font-display text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-mist-50">
              Backed by the best in biotech
            </h1>
          </ScrollReveal>
          <ScrollReveal distance={30} delay={0.3}>
            <p className="mt-6 max-w-2xl mx-auto text-lg sm:text-xl text-mist-400 leading-relaxed">
              We partner with investors who understand platform biology, not just biotech. Long horizons. Deep expertise. No quarterly panic.
            </p>
          </ScrollReveal>
          <ScrollReveal distance={30} delay={0.4}>
            <p className="mx-auto mt-6 max-w-2xl rounded-full border border-white/10 bg-white/[0.03] px-5 py-2 font-mono text-[0.66rem] uppercase tracking-[0.16em] text-mist-500">
              Demo only — names, rounds &amp; figures are fictional
            </p>
          </ScrollReveal>
          <ScrollReveal distance={30} delay={0.4}>
            <div className="mt-10 flex items-center justify-center gap-4">
              <Button href="#metrics" size="lg" icon>
                See our metrics
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button href="/contact" variant="outline" size="lg">
                Investor relations
              </Button>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Key metrics */}
      <section id="metrics" aria-labelledby="metrics-heading" className="relative py-20 lg:py-28 px-5 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <ScrollReveal>
            <SectionHeading
              id="metrics-heading"
              eyebrow="By the Numbers (demo)"
              title="A platform, not a lottery ticket"
              description="Our value comes from a reproducible engine, not a single program. All numbers below are simulated for demo purposes."
            />
          </ScrollReveal>

          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {KEY_METRICS.map((metric, i) => (
              <ScrollReveal key={metric.label} delay={i * 0.08} variant="scaleIn">
                <div className="p-6 rounded-2xl border border-white/8 bg-white/[0.02] text-center">
                  <div className="flex items-center justify-center gap-1 mb-2">
                    <span className="font-display text-4xl lg:text-5xl font-bold text-gradient">
                      {metric.prefix && <span>{metric.prefix}</span>}
                      <Counter
                        value={metric.value}
                        decimals={metric.value % 1 !== 0 ? 1 : 0}
                        duration={2}
                      />
                      {metric.suffix && <span>{metric.suffix}</span>}
                    </span>
                  </div>
                  <div className="font-mono text-xs uppercase tracking-[0.2em] text-mist-500 mt-1">{metric.label}</div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Funding history */}
      <section aria-labelledby="funding-heading" className="relative py-20 lg:py-28 px-5 sm:px-8 lg:px-12 bg-white/[0.02]">
        <div className="mx-auto max-w-7xl">
          <ScrollReveal>
            <SectionHeading
              id="funding-heading"
              eyebrow="Funding History"
              title="Capital that compounds"
              description="Every round extended runway and accelerated the platform. We raise when we have leverage, not when we have bills."
              align="left"
            />
          </ScrollReveal>

          <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {FUNDING_ROUNDS.map((round, i) => (
              <ScrollReveal key={round.round} delay={i * 0.1} distance={20}>
                <TiltCard className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-display text-xl font-bold text-mist-50">{round.round}</span>
                    <span className="font-mono text-xs text-mist-500">{round.date}</span>
                  </div>
                  <div className="font-display text-3xl font-bold text-gradient mb-2">{round.amount}</div>
                  <div className="text-sm text-mist-400 mb-4">Lead: {round.lead}</div>
                  <div className="pt-4 border-t border-white/5 flex items-center justify-between">
                    <span className="font-mono text-xs uppercase tracking-[0.15em] text-mist-500">Valuation</span>
                    <span className="font-mono text-xs text-bio-400">{round.valuation}</span>
                  </div>
                </TiltCard>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Investor roster */}
      <section aria-labelledby="investors-heading" className="relative py-20 lg:py-28 px-5 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <ScrollReveal>
            <SectionHeading
              id="investors-heading"
              eyebrow="Our Investors"
              title="Strategic partners, not passive capital"
              description="Each firm brings more than money: clinical expertise, regulatory insight, manufacturing scale, and patient networks."
              align="left"
            />
          </ScrollReveal>

          <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {INVESTORS.map((inv, i) => (
              <ScrollReveal key={inv.name} delay={i * 0.05} distance={15} variant="fadeUp">
                <div className="p-6 rounded-2xl border border-white/8 bg-white/[0.02] hover:border-bio-500/30 hover:bg-white/[0.04] transition-all duration-500">
                  <div className="flex items-start justify-between mb-4">
                    <div className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-bio-500/20 to-helix-500/20 text-bio-400">
                      <Building2 className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <span className={cn(
                      'px-2 py-0.5 rounded font-mono text-[0.55rem] uppercase tracking-[0.15em] border',
                      inv.tier === 'Lead' ? 'bg-bio-500/20 text-bio-300 border-bio-500/30' : 'bg-white/5 text-mist-400 border-white/10',
                    )}>
                      {inv.tier}
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-semibold text-mist-50">{inv.name}</h3>
                  <p className="mt-1 text-sm text-mist-400">{inv.type} · {inv.focus}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Board */}
      <section aria-labelledby="board-heading" className="relative py-20 lg:py-28 px-5 sm:px-8 lg:px-12 bg-white/[0.02]">
        <div className="mx-auto max-w-7xl">
          <ScrollReveal>
            <SectionHeading
              id="board-heading"
              eyebrow="Board of Directors (demo)"
              title="Guidance from operators"
              description="Illustrative board and names shown for demo purposes. Not real individuals or appointments."
              align="left"
            />
          </ScrollReveal>

          <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {BOARD.map((member, i) => (
              <ScrollReveal key={member.name} delay={i * 0.08} distance={15} variant="fadeUp">
                <div className="p-6 rounded-2xl border border-white/8 bg-white/[0.02]">
                  <h3 className="font-display text-lg font-semibold text-mist-50">{member.name}</h3>
                  <p className="mt-1 text-sm text-mist-400">{member.title}</p>
                  <div className="mt-4 pt-4 border-t border-white/5">
                    <span className="font-mono text-xs uppercase tracking-[0.15em] text-bio-400">{member.role}</span>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section aria-labelledby="timeline-heading" className="relative py-20 lg:py-28 px-5 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-4xl">
          <ScrollReveal>
            <SectionHeading
              id="timeline-heading"
              eyebrow="Trajectory"
              title="Five years, compounding"
              description="A demonstration timeline (all figures illustrative). Every milestone below is fictional demo content, not a record of real events."
            />
          </ScrollReveal>

          <div className="mt-16 relative">
            <div className="absolute left-4 top-0 bottom-0 w-px bg-gradient-to-b from-bio-500/50 to-helix-500/50" aria-hidden="true" />
            {MILESTONES.map((m, i) => (
              <ScrollReveal key={m.year} delay={i * 0.1} distance={20} variant="fadeUp">
                <div className="relative pl-12 pb-10 last:pb-0">
                  <div className="absolute left-0 top-1 grid h-8 w-8 place-items-center rounded-full border border-bio-500/40 bg-bio-500/10 text-bio-400">
                    <span className="font-mono text-xs font-bold">{m.year.slice(2)}</span>
                  </div>
                  <div>
                    <span className="font-mono text-xs uppercase tracking-[0.15em] text-mist-500">{m.year}</span>
                    <p className="mt-1 text-base text-mist-200 leading-relaxed">{m.text}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section aria-labelledby="inv-cta-heading" className="relative py-20 lg:py-28 px-5 sm:px-8 lg:px-12 bg-gradient-to-b from-white/[0.02] to-transparent">
        <div className="mx-auto max-w-3xl text-center">
          <ScrollReveal>
            <SectionHeading
              id="inv-cta-heading"
              eyebrow="Investor Relations"
              title="Quarterly updates, always on time"
              description="Registered investors receive detailed quarterly reports, board decks, and direct access to leadership. Not an investor yet? Let's talk."
            />
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <div className="mt-10 flex items-center justify-center gap-4">
              <Button href="/contact" size="lg" icon>
                Contact IR
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button href="#" variant="ghost" size="lg">
                Download fact sheet
              </Button>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  )
}