import { ArrowUpRight, Check } from 'lucide-react'
import ScrollReveal from '../components/ui/ScrollReveal'
import SectionHeading from '../components/ui/SectionHeading'
import Button from '../components/ui/Button'
import TiltCard from '../components/ui/TiltCard'
import ExpandableCard from '../components/ui/ExpandableCard'

const LEADERSHIP = [
  {
    name: 'Dr. Irene Voss',
    role: 'Co-founder & Chief Scientific Officer',
    bio: 'Pioneered editing-delivery concepts during her academic research. Leads Aurion\'s therapeutic strategy and scientific governance for the demonstration platform.',
    credentials: ['PhD Genetics (demo)', 'Postdoc, research institute', 'Scientific advisor'],
    initials: 'IV',
    gradient: 'linear-gradient(135deg, #1fd3b0, #0d9488)',
  },
  {
    name: 'Marcus Chen',
    role: 'Co-founder & Chief Executive Officer',
    bio: 'Built computational biology platforms before Aurion. Sets company strategy, capital allocation, and culture for the demo platform.',
    credentials: ['MBA (demo)', 'BS CS/Bio (demo)', 'Founder'],
    initials: 'MC',
    gradient: 'linear-gradient(135deg, #38bdf8, #2563eb)',
  },
  {
    name: 'Dr. Sarah Al-Rashid',
    role: 'Chief Technology Officer',
    bio: 'Architected the BioCompute platform concept. Translates wet-lab bottlenecks into scalable compute. Oversees platform engineering, data, and AI.',
    credentials: ['PhD Comp Bio (demo)', 'Platform engineer', 'ML-for-biology researcher'],
    initials: 'SA',
    gradient: 'linear-gradient(135deg, #a78bfa, #7c3aed)',
  },
  {
    name: 'Dr. James Okafor',
    role: 'Chief Medical Officer',
    bio: 'Brings clinical strategy experience across gene-therapy programs. Designs Aurion\'s demonstration clinical pathways, regulatory frameworks, and patient-access concepts for the platform.',
    credentials: ['MD, Harvard Medical', 'Clinical development (demo)', 'Advisory, gene therapy'],
    initials: 'JO',
    gradient: 'linear-gradient(135deg, #fbbf24, #ea580c)',
  },
]

// Illustrative demo advisors — fictional names and affiliations. Not real people.
const SCIENTIFIC_ADVISORS = [
  { name: 'Dr. Lena Hartmann', title: 'Genome editing pioneer (demo)', affiliation: 'Illustrative Institute', focus: 'Genome editing ethics & safety', bio: 'Fictional advisor for demo purposes. Represents the kind of ethics and safety expertise a platform like this would consult.' },
  { name: 'Dr. Omar Said', title: 'Professor of Genetics (demo)', affiliation: 'Illustrative University', focus: 'Multiplex editing & synthesis', bio: 'Fictional advisor for demo purposes. Represents multiplex editing and synthesis expertise.' },
  { name: 'Dr. Mei Lin', title: 'Investigator (demo)', affiliation: 'Illustrative Institute / MIT', focus: 'Delivery & therapeutic applications', bio: 'Fictional advisor for demo purposes. Represents delivery and therapeutic translation expertise.' },
  { name: 'Dr. Sofia Berg', title: 'Editing researcher (demo)', affiliation: 'Illustrative Max Planck Unit', focus: 'Mechanism & specificity', bio: 'Fictional advisor for demo purposes. Represents mechanism and specificity expertise.' },
  { name: 'Dr. Daniel Osei', title: 'Research lead (demo)', affiliation: 'Illustrative Bio / Core Member', focus: 'Single-cell genomics & atlases', bio: 'Fictional advisor for demo purposes. Represents single-cell genomics and atlas expertise.' },
  { name: 'Dr. Priya Nair', title: 'Assistant Professor (demo)', affiliation: 'Illustrative Institute', focus: 'Genome engineering & discovery', bio: 'Fictional advisor for demo purposes. Represents next-generation genome engineering expertise.' },
]

const VALUES = [
  {
    title: 'First principles over precedent',
    description: 'We question every assumption. If a protocol exists because "that\'s how it\'s done," we rebuild it.',
    icon: '🧬',
  },
  {
    title: 'Wet-lab velocity = compute velocity',
    description: 'Our autonomous lab runs 24/7. Data flows from instrument to model to next experiment without human handoffs.',
    icon: '⚡',
  },
  {
    title: 'Publish or perish — for real',
    description: 'Pre-prints, open data, registered reports. We advance the field because secret science helps no one.',
    icon: '📖',
  },
  {
    title: 'Patients are not endpoints',
    description: 'Every program has a patient advisory board from day one. Access, affordability, and equity are design constraints.',
    icon: '🤝',
  },
]

export default function Team() {
  return (
    <div className="relative">
      {/* Hero */}
      <section aria-labelledby="team-hero-heading" className="relative min-h-[70vh] flex items-center justify-center px-5 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-7xl w-full text-center">
          <ScrollReveal delay={0.1}>
            <span className="eyebrow">Our People</span>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <h1 id="team-hero-heading" className="mt-4 font-display text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-mist-50">
              The team decoding biology
            </h1>
          </ScrollReveal>
          <ScrollReveal delay={0.3}>
            <p className="mt-6 max-w-2xl mx-auto text-lg sm:text-xl text-mist-400 leading-relaxed">
              Scientists, engineers, and builders who left academia and big pharma to build the platform
              they always wished existed. No bureaucracy. No silos. Just velocity.
            </p>
          </ScrollReveal>
          <ScrollReveal delay={0.4}>
            <div className="mt-10 flex items-center justify-center gap-4">
              <Button href="#leadership" size="lg" icon>
                Meet the leadership
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button href="#careers" variant="outline" size="lg">
                Join us
              </Button>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Leadership */}
      <section id="leadership" aria-labelledby="leadership-heading" className="relative py-20 lg:py-28 px-5 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <ScrollReveal>
            <SectionHeading
              id="leadership-heading"
              eyebrow="Leadership"
              title="Four founders, one mission"
              description="Each founder ran a lab or a platform before Aurion. They came together because the problems they cared about required all of their expertise — and none of their egos."
            />
          </ScrollReveal>

          <div className="mt-16 grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
            {LEADERSHIP.map((person, i) => (
              <ScrollReveal key={person.name} delay={i * 0.1}>
                <TiltCard className="relative overflow-hidden">
                  <div className="aspect-square relative">
                    <div
                      className="absolute inset-0 bg-gradient-to-br"
                      style={{ background: person.gradient }}
                    />
                    <div className="relative z-10 flex h-full items-center justify-center">
                      <span className="font-display text-5xl lg:text-6xl font-bold text-ink-950 tracking-tight select-none">
                        {person.initials}
                      </span>
                    </div>
                  </div>
                  <div className="p-6 space-y-4">
                    <h3 className="font-display text-lg font-semibold text-mist-50">{person.name}</h3>
                    <p className="font-mono text-xs uppercase tracking-[0.2em] text-bio-400">{person.role}</p>
                    <p className="text-sm text-mist-400 leading-relaxed">{person.bio}</p>
                    <ul className="space-y-1.5 pt-2 border-t border-white/5">
                      {person.credentials.map((cred, j) => (
                        <li key={j} className="flex items-center gap-2 text-xs text-mist-500">
                          <Check className="h-3 w-3 text-bio-500 shrink-0" aria-hidden="true" />
                          {cred}
                        </li>
                      ))}
                    </ul>
                  </div>
                </TiltCard>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section aria-labelledby="values-heading" className="relative py-20 lg:py-28 px-5 sm:px-8 lg:px-12 bg-white/[0.02]">
        <div className="mx-auto max-w-7xl">
          <ScrollReveal>
            <SectionHeading
              id="values-heading"
              eyebrow="How We Work"
              title="Our operating principles"
              description="Not values on a wall. Constraints we design into every system, every hire, every decision."
            />
          </ScrollReveal>

          <div className="mt-16 grid gap-8 grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((value, i) => (
              <ScrollReveal key={value.title} delay={i * 0.1}>
                <div className="p-6 rounded-2xl border border-white/5 bg-white/[0.02] transition-all hover:border-bio-500/30 hover:bg-white/[0.04]">
                  <div className="text-4xl mb-4">{value.icon}</div>
                  <h3 className="font-display text-lg font-semibold text-mist-50">{value.title}</h3>
                  <p className="mt-2 text-sm text-mist-400 leading-relaxed">{value.description}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Scientific Advisors */}
      <section id="advisors" aria-labelledby="advisors-heading" className="relative py-20 lg:py-28 px-5 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <ScrollReveal>
            <SectionHeading
              id="advisors-heading"
              eyebrow="Scientific Advisory Board"
              title="The field\'s architects"
              description="Six of the most cited researchers in genome engineering, synthetic biology, and computational biology. They don\'t just advise — they co-direct our research priorities."
            />
          </ScrollReveal>

          <div className="mt-16">
            {SCIENTIFIC_ADVISORS.map((advisor, i) => (
              <ScrollReveal key={advisor.name} delay={i * 0.05}>
                <ExpandableCard
                  summary={
                    <div className="flex items-center gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-bio-500/20 to-helix-500/20 text-bio-400 font-display text-xl font-bold">
                        {advisor.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-display text-lg font-semibold text-mist-50 truncate">{advisor.name}</h3>
                        <p className="text-sm text-mist-400">{advisor.title} — {advisor.affiliation}</p>
                      </div>
                      <span className="font-mono text-xs uppercase tracking-[0.2em] text-bio-400 whitespace-nowrap">
                        Focus: {advisor.focus}
                      </span>
                    </div>
                  }
                  detail={
                    <div className="pt-4 border-t border-white/5 space-y-3 text-sm text-mist-400">
                      <p>{advisor.bio || `${advisor.name} is a world-renowned expert in ${advisor.focus.toLowerCase()}. Their guidance shapes Aurion's research roadmap, clinical strategy, and publication priorities.`}</p>
                      <div className="flex flex-wrap gap-2">
                        <span className="font-mono text-xs px-2 py-1 rounded border border-white/10 bg-white/[0.03]">Advisory</span>
                        <span className="font-mono text-xs px-2 py-1 rounded border border-white/10 bg-white/[0.03]">Co-direction</span>
                        <span className="font-mono text-xs px-2 py-1 rounded border border-white/10 bg-white/[0.03]">Publication review</span>
                      </div>
                    </div>
                  }
                />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Careers CTA */}
      <section id="careers" aria-labelledby="careers-heading" className="relative py-20 lg:py-28 px-5 sm:px-8 lg:px-12 bg-gradient-to-b from-white/[0.02] to-transparent">
        <div className="mx-auto max-w-4xl text-center">
          <ScrollReveal>
            <SectionHeading
              id="careers-heading"
              eyebrow="Careers"
              title="Build the platform you wanted"
              description="We hire exceptional people and get out of their way. No tickets, no approval chains, no territory. Just hard problems and the resources to solve them."
            />
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <div className="mt-10 flex items-center justify-center gap-4">
              <Button href="/careers" size="lg" icon>
                View open roles
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button href="/careers" variant="ghost" size="lg">
                See our culture handbook
              </Button>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  )
}