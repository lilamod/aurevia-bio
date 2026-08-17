import { ArrowUpRight, Calendar, FlaskConical, Shield, Target, TrendingUp } from 'lucide-react'
import ScrollReveal from '../components/ui/ScrollReveal'
import SectionHeading from '../components/ui/SectionHeading'
import Button from '../components/ui/Button'
import ExpandableCard from '../components/ui/ExpandableCard'
import TiltCard from '../components/ui/TiltCard'
import { cn } from '../lib/cn'
import { useState } from 'react'

// Illustrative demo content — program names, targets, and mechanisms below are
// fictional and for portfolio display only. They are not real therapeutic programs.
const PROGRAMS = [
  {
    id: 'PRG-01',
    name: 'Project Helix',
    target: 'Vision-pathway gene (demo)',
    indication: 'Illustrative rare-retinal target',
    modality: 'Prime Editing (AAV)',
    phase: 'Validation',
    status: 'In silico',
    description: 'A demo program showing how a single-nucleotide edit would be designed, delivered, and validated in simulation. Corrects a representative intronic lesion to restore protein expression in photoreceptor models.',
    keyData: '40% simulated editing in retinal organoids; off-target scored in silico; illustrative only',
    timeline: 'Demo milestone H1 2027',
    sites: [],
    tags: ['Ophthalmology (demo)', 'Prime Editing', 'Rare Disease (demo)'],
    color: 'from-bio-500 to-teal-600',
    gradient: 'linear-gradient(135deg, #1fd3b0, #0d9488)',
  },
  {
    id: 'PRG-02',
    name: 'Project Stride',
    target: 'Dystrophy-associated exon (demo)',
    indication: 'Illustrative neuromuscular target',
    modality: 'Exon-Skipping mRNA (LNP)',
    phase: 'Preclinical',
    status: 'Modeling',
    description: 'A demo program modeling exon-skipping oligonucleotide delivery via tissue-selective nanoparticles. Restores a representative reading frame in cell models. The BioCompute platform drives variant optimization.',
    keyData: 'Restoration modeled in muscle cell assays; GMP-style process sketched',
    timeline: 'Demo IND-style package Q4 2026',
    sites: [],
    tags: ['Neuromuscular (demo)', 'mRNA', 'LNP', 'Exon Skipping'],
    color: 'from-ion-500 to-blue-600',
    gradient: 'linear-gradient(135deg, #38bdf8, #2563eb)',
  },
  {
    id: 'PRG-03',
    name: 'Project Tide',
    target: 'Cholesterol-regulator locus (demo)',
    indication: 'Illustrative cardiometabolic target',
    modality: 'Base Editing (LNP)',
    phase: 'Preclinical',
    status: 'Lead Optimization',
    description: 'A demo program exploring in vivo base editing to introduce a protective variant. Single-edit concept with curative potential; BioCompute screens guide-RNA candidates at scale.',
    keyData: 'Editing modeled in liver organoids; reduction modeled in silico',
    timeline: 'Demo tox package H1 2027',
    sites: [],
    tags: ['Cardiometabolic (demo)', 'Base Editing', 'LNP', 'Liver'],
    color: 'from-helix-500 to-violet-600',
    gradient: 'linear-gradient(135deg, #a78bfa, #7c3aed)',
  },
  {
    id: 'PRG-04',
    name: 'Project Sentry',
    target: 'Logic-gated cell (demo)',
    indication: 'Illustrative oncology model',
    modality: 'Engineered Cell Therapy',
    phase: 'Preclinical',
    status: 'Process Development',
    description: 'A demo program for a logic-gated, self-regulating cell design. Built via the Protein Engine for reduced exhaustion; the autonomous lab iterates constructs rapidly.',
    keyData: 'Activity modeled in tumor-on-a-chip; persistence modeled in silico',
    timeline: 'Demo package 2028',
    sites: [],
    tags: ['Oncology (demo)', 'Cell Therapy', 'Logic-gated'],
    color: 'from-amber-500 to-orange-600',
    gradient: 'linear-gradient(135deg, #fbbf24, #ea580c)',
  },
  {
    id: 'PRG-05',
    name: 'Project Breathe',
    target: 'Airway chloride channel (demo)',
    indication: 'Illustrative pulmonary target',
    modality: 'Prime Editing (LNP)',
    phase: 'Discovery',
    status: 'Lead Identification',
    description: 'A demo program correcting a representative chloride-channel mutation in airway epithelium. LNP delivery optimized for lung tropism; addresses root cause in representative models.',
    keyData: 'Correction modeled in airway cell cultures; off-target scored in silico',
    timeline: 'Candidate selection 2027',
    sites: [],
    tags: ['Pulmonary (demo)', 'Prime Editing', 'LNP'],
    color: 'from-emerald-500 to-teal-600',
    gradient: 'linear-gradient(135deg, #34d399, #0d9488)',
  },
  {
    id: 'PRG-06',
    name: 'Project Balance',
    target: 'Dual-receptor agonist (demo)',
    indication: 'Illustrative metabolic target',
    modality: 'Designed Protein',
    phase: 'Preclinical',
    status: 'Candidate Selection',
    description: 'A de novo designed dual agonist exploring biased signaling for metabolic benefit. The Protein Engine generated 10,000 variants; the top candidate is illustrative only.',
    keyData: 'Effect modeled in metabolic assays; half-life modeled in silico',
    timeline: 'Demo package 2027',
    sites: [],
    tags: ['Metabolic (demo)', 'Protein Design'],
    color: 'from-rose-500 to-pink-600',
    gradient: 'linear-gradient(135deg, #f43f5e, #ec4899)',
  },
]

const PHASES = ['All', 'Discovery', 'Preclinical', 'Validation']
const MODALITIES = ['All', 'Prime Editing', 'Base Editing', 'mRNA', 'LNP Delivery', 'Cell Therapy', 'Designed Protein']

export default function Pipeline() {
  const [activePhase, setActivePhase] = useState('All')
  const [activeModality, setActiveModality] = useState('All')

  const filteredPrograms = PROGRAMS.filter((p) => {
    const phaseMatch = activePhase === 'All' || p.phase === activePhase
    const modMatch = activeModality === 'All' || p.modality.includes(activeModality)
    return phaseMatch && modMatch
  })

  const phaseOrder = ['Discovery', 'Preclinical', 'Validation']
  const sortedPrograms = [...filteredPrograms].sort((a, b) => phaseOrder.indexOf(a.phase) - phaseOrder.indexOf(b.phase))

  return (
    <div className="relative">
      {/* Hero */}
      <section aria-labelledby="pipeline-hero-heading" className="relative min-h-[65vh] flex items-center justify-center px-5 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-7xl w-full text-center">
          <ScrollReveal distance={30} delay={0.1}>
            <span className="eyebrow">Pipeline</span>
          </ScrollReveal>
          <ScrollReveal distance={30} delay={0.2}>
            <h1 id="pipeline-hero-heading" className="mt-4 font-display text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-mist-50">
              Research &amp; demonstration programs
            </h1>
          </ScrollReveal>
          <ScrollReveal distance={30} delay={0.3}>
            <p className="mt-6 max-w-2xl mx-auto text-lg sm:text-xl text-mist-400 leading-relaxed">
              Six illustrative programs showing how a concept moves through the Aurion stack — from in-silico design to validation. All names, targets, and data are fictional demo content.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Filters */}
      <section className="relative py-8 px-5 sm:px-8 lg:px-12 border-y border-white/5">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-center gap-3 overflow-x-auto pb-2 lg:pb-0" role="group" aria-label="Filter by phase">
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-mist-500 shrink-0">Phase:</span>
              {PHASES.map((phase) => (
                <button
                  key={phase}
                  role="tab"
                  aria-selected={activePhase === phase}
                  onClick={() => setActivePhase(phase)}
                  className={activePhase === phase
                    ? 'shrink-0 px-3 py-1.5 rounded-full font-mono text-[0.65rem] uppercase tracking-[0.15em] bg-bio-500/20 text-bio-300 border border-bio-500/30'
                    : 'shrink-0 px-3 py-1.5 rounded-full font-mono text-[0.65rem] uppercase tracking-[0.15em] text-mist-400 hover:text-mist-100 hover:bg-white/5 transition-colors'
                  }
                >
                  {phase}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-3 overflow-x-auto pb-2 lg:pb-0" role="group" aria-label="Filter by modality">
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-mist-500 shrink-0">Modality:</span>
              {MODALITIES.map((mod) => (
                <button
                  key={mod}
                  role="tab"
                  aria-selected={activeModality === mod}
                  onClick={() => setActiveModality(mod)}
                  className={activeModality === mod
                    ? 'shrink-0 px-3 py-1.5 rounded-full font-mono text-[0.65rem] uppercase tracking-[0.15em] bg-ion-500/20 text-ion-300 border border-ion-500/30'
                    : 'shrink-0 px-3 py-1.5 rounded-full font-mono text-[0.65rem] uppercase tracking-[0.15em] text-mist-400 hover:text-mist-100 hover:bg-white/5 transition-colors'
                  }
                >
                  {mod}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Pipeline visualization - horizontal timeline */}
      <section aria-labelledby="pipeline-visual-heading" className="relative py-20 lg:py-28 px-5 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <ScrollReveal>
            <SectionHeading
              id="pipeline-visual-heading"
              eyebrow="Overview"
              title="From discovery to validation"
              description="A demonstration of how a program progresses through the Aurion stack. The timeline below shows illustrative programs and their current stage."
              align="left"
            />
          </ScrollReveal>

          <div className="mt-12 relative">
            {/* Phase columns */}
            <div className="grid grid-cols-3 gap-4 lg:gap-6" role="list" aria-label="Pipeline phases">
              {phaseOrder.map((phase, i) => (
                <ScrollReveal key={phase} delay={i * 0.08} variant="fadeUp">
                  <div className="relative" role="listitem">
                    <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-white/10 to-white/0 -translate-x-1/2" aria-hidden="true" />
                    <div className="relative z-10 text-center">
                      <div className="mx-auto mb-4 grid h-10 w-10 place-items-center rounded-full bg-white/5 border border-white/10">
                        <span className="font-mono text-xs text-mist-400">{i + 1}</span>
                      </div>
                      <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-mist-500 mb-1">{phase}</h3>
                      <p className="font-mono text-[0.65rem] text-mist-500">
                        {PROGRAMS.filter(p => p.phase === phase).length} program{PROGRAMS.filter(p => p.phase === phase).length !== 1 ? 's' : ''}
                      </p>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Program cards */}
      <section aria-labelledby="programs-heading" className="relative py-16 lg:py-24 px-5 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <ScrollReveal>
            <SectionHeading
              id="programs-heading"
              eyebrow="Programs"
              title={`${sortedPrograms.length} illustrative programs`}
              description="Click any program for the demo science, modeled data, and stage notes. Fictional content for portfolio display."
              align="left"
            />
          </ScrollReveal>

          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {sortedPrograms.map((program, i) => (
              <ScrollReveal key={program.id} delay={i * 0.1} distance={20} variant="fadeUp">
                <TiltCard className="relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br" style={{ background: program.gradient, opacity: 0.08 }} />
                  <div className="relative z-10 p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <span className={cn(
                          'px-2 py-0.5 rounded font-mono text-[0.55rem] uppercase tracking-[0.15em] border',
                          program.phase === 'Validation' && 'bg-bio-500/20 text-bio-300 border-bio-500/30',
                          program.phase === 'Preclinical' && 'bg-ion-500/20 text-ion-300 border-ion-500/30',
                          program.phase === 'Discovery' && 'bg-helix-500/20 text-helix-300 border-helix-500/30',
                        )}>
                          {program.phase}
                        </span>
                        <span className="ml-2 px-2 py-0.5 rounded font-mono text-[0.55rem] uppercase tracking-[0.15em] bg-white/5 text-mist-400 border border-white/10">
                          {program.status}
                        </span>
                      </div>
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br" style={{ background: program.gradient }}>
                        <span className="font-display text-xl font-bold text-ink-950">{program.name}</span>
                      </div>
                    </div>

                    <h3 className="font-display text-lg font-semibold text-mist-50 mb-1">{program.target}</h3>
                    <p className="font-mono text-xs uppercase tracking-[0.15em] text-bio-400 mb-3">{program.indication}</p>
                    <p className="text-sm text-mist-400 leading-relaxed mb-4 line-clamp-3">{program.description}</p>

                    <div className="space-y-2 mb-4 text-sm">
                      <div className="flex items-center gap-2 text-mist-400">
                        <FlaskConical className="h-4 w-4 text-bio-400 shrink-0" aria-hidden="true" />
                        <span className="font-medium text-mist-300">Modality:</span>
                        <span>{program.modality}</span>
                      </div>
                      <div className="flex items-center gap-2 text-mist-400">
                        <Calendar className="h-4 w-4 text-bio-400 shrink-0" aria-hidden="true" />
                        <span className="font-medium text-mist-300">Milestone:</span>
                        <span>{program.timeline}</span>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2 mb-4">
                      {program.tags.map((tag) => (
                        <span key={tag} className="px-2 py-1 rounded bg-white/5 border border-white/10 font-mono text-[0.6rem] uppercase tracking-[0.1em] text-mist-500">{tag}</span>
                      ))}
                    </div>

                    <ExpandableCard
                      summary={
                        <Button variant="outline" size="md" icon className="w-full">
                          View details
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Button>
                      }
                      detail={
                        <div className="space-y-6 pt-2">
                          <div>
                            <h4 className="font-mono text-xs uppercase tracking-[0.2em] text-mist-500 mb-3">Modeled Data (illustrative)</h4>
                            <p className="text-sm text-mist-400 leading-relaxed">{program.keyData}</p>
                          </div>
                          <div className="pt-4 border-t border-white/5">
                            <Button href="/contact" variant="outline" size="md" icon className="w-full sm:w-auto">
                              Ask about this demo program
                              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                            </Button>
                          </div>
                        </div>
                      }
                    />
                  </div>
                </TiltCard>
              </ScrollReveal>
            ))}
          </div>

          {sortedPrograms.length === 0 && (
            <ScrollReveal>
              <div className="py-12 text-center text-mist-400">
                <p>No programs match the current filters.</p>
              </div>
            </ScrollReveal>
          )}
        </div>
      </section>

      {/* Platform advantage */}
      <section aria-labelledby="platform-advantage-heading" className="relative py-20 lg:py-28 px-5 sm:px-8 lg:px-12 bg-white/[0.02]">
        <div className="mx-auto max-w-7xl">
          <ScrollReveal>
            <SectionHeading
              id="platform-advantage-heading"
              eyebrow="Platform Advantage"
              title="Why our pipeline moves faster"
              description="Every program shares the same engine. A win in one modality compounds into the next."
              align="center"
            />
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <div className="mt-16 grid gap-8 md:grid-cols-3 lg:grid-cols-4">
              {[
                { icon: FlaskConical, title: 'BioCompute (demo)', desc: 'Parallel mRNA/protein runs in simulation. Data → model → next design in hours, not months.' },
                { icon: Target, title: 'Delivery Design (demo)', desc: 'Engineered capsid concepts modeled for tissue selectivity. Illustrative editing rates shown.' },
                { icon: Shield, title: 'Safety by Design (demo)', desc: 'In silico off-target scoring + simulated validation. All data illustrative.' },
                { icon: TrendingUp, title: 'Manufacturing Concepts (demo)', desc: 'Cell-free → LNP → fill/finish modeled. 72-hour personalized timeline is aspirational.' },
              ].map((item, i) => (
                <ScrollReveal key={item.title} delay={i * 0.1} distance={20}>
                  <div className="p-6 rounded-2xl border border-white/8 bg-white/[0.02] text-center">
                    <div className="grid h-14 w-14 place-items-center mx-auto rounded-xl bg-bio-500/20 text-bio-400 mb-4">
                      <item.icon className="h-7 w-7" aria-hidden="true" />
                    </div>
                    <h3 className="font-display text-lg font-semibold text-mist-50">{item.title}</h3>
                    <p className="mt-2 text-sm text-mist-400 leading-relaxed">{item.desc}</p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* CTA */}
      <section aria-labelledby="pipeline-cta-heading" className="relative py-20 lg:py-28 px-5 sm:px-8 lg:px-12 bg-gradient-to-b from-white/[0.02] to-transparent">
        <div className="mx-auto max-w-3xl text-center">
          <ScrollReveal>
            <SectionHeading
              id="pipeline-cta-heading"
              eyebrow="Partner With Us"
              title="Explore the next program"
              description="We're open to partnerships on discovery and design work. This is a demonstration site — no real programs or clinical development are described here."
            />
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <div className="mt-10 flex items-center justify-center gap-4">
              <Button href="/contact" size="lg" icon>
                Start a conversation
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button href="/investors" variant="outline" size="lg">
                View investor materials
              </Button>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  )
}