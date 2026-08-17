import { ArrowRight, Check, Globe, Heart, Shield, Star, Users, Zap } from 'lucide-react'
import ScrollReveal from '../components/ui/ScrollReveal'
import SectionHeading from '../components/ui/SectionHeading'
import Button from '../components/ui/Button'
import ExpandableCard from '../components/ui/ExpandableCard'
import { cn } from '../lib/cn'
import { useState } from 'react'

const OPEN_ROLES = [
  {
    id: 'eng-001',
    title: 'Senior Platform Engineer — BioCompute',
    department: 'Engineering',
    location: 'San Francisco / Copenhagen',
    type: 'Full-time',
    level: 'Senior',
    description: 'Build the next generation of our cell-free mRNA synthesis platform. Design microfluidic control systems, real-time analytics, and cloud orchestration for 1000+ parallel reactions.',
    requirements: ['5+ years TypeScript/Rust/Go', 'Hardware-in-the-loop experience', 'Microfluidics or lab automation a plus', 'BS/MS CS or equivalent'],
    tags: ['Platform', 'BioCompute', 'Rust', 'Microfluidics'],
  },
  {
    id: 'eng-002',
    title: 'ML Research Engineer — Protein Design',
    department: 'Engineering',
    location: 'San Francisco',
    type: 'Full-time',
    level: 'Senior/Staff',
    description: 'Advance our diffusion-based protein design engine. Train and deploy generative models for de novo protein design, binder optimization, and property prediction with wet-lab feedback loops.',
    requirements: ['PhD or equivalent in ML/Comp Bio', 'Diffusion models, transformers, protein LLMs', 'PyTorch/JAX, distributed training', 'Publications at NeurIPS/ICML/ICLR'],
    tags: ['ML', 'Protein Design', 'Diffusion', 'Research'],
  },
  {
    id: 'sci-001',
    title: 'Senior Scientist — Prime Editing Delivery',
    department: 'Science',
    location: 'Copenhagen',
    type: 'Full-time',
    level: 'Senior',
    description: 'Lead AAV capsid engineering for tissue-selective prime editing delivery. Design and execute high-throughput screens in vitro and in vivo. Drive programs from discovery through IND.',
    requirements: ['PhD Virology/Gene Therapy/Protein Eng', 'AAV capsid engineering experience', 'In vivo NHP experience preferred', 'Track record of IND-enabling studies'],
    tags: ['Prime Editing', 'AAV', 'Delivery', 'Gene Therapy'],
  },
  {
    id: 'sci-002',
    title: 'Scientist — mRNA & LNP Formulation',
    department: 'Science',
    location: 'San Francisco',
    type: 'Full-time',
    level: 'Mid/Senior',
    description: 'Optimize lipid nanoparticle formulations for tissue-selective mRNA delivery. Run high-throughput screens on BioCompute platform. Translate hits to GMP-compatible processes.',
    requirements: ['PhD Chem Eng/Pharmaceutics/Bioeng', 'LNP formulation & characterization', 'Microfluidic formulation experience', 'mRNA therapeutic experience a plus'],
    tags: ['mRNA', 'LNP', 'Formulation', 'Delivery'],
  },
  {
    id: 'ops-001',
    title: 'Clinical Operations Lead',
    department: 'Clinical',
    location: 'San Francisco / Remote US',
    type: 'Full-time',
    level: 'Lead',
    description: 'Build and run clinical operations for first-in-human gene editing trials. Manage CROs, sites, regulatory submissions, and patient advocacy relationships across ophthalmology and rare disease programs.',
    requirements: ['8+ years clinical ops, gene therapy exp', 'IND/BLA experience', 'FDA/EMA interactions', 'Rare disease/ophthalmology preferred'],
    tags: ['Clinical Ops', 'Gene Therapy', 'Regulatory', 'Trials'],
  },
  {
    id: 'ops-002',
    title: 'Technical Program Manager — Autonomous Lab',
    department: 'Operations',
    location: 'Copenhagen',
    type: 'Full-time',
    level: 'Senior',
    description: 'Orchestrate the expansion of our autonomous wet-lab from 50 to 500 parallel workflows. Coordinate hardware vendors, software teams, and scientific users. Define SLAs, uptime targets, and capacity planning.',
    requirements: ['5+ years TPM in biotech/automation', 'Lab automation hardware experience', 'Cross-functional leadership', 'Comfortable with scientists and engineers'],
    tags: ['Automation', 'Lab Ops', 'TPM', 'Robotics'],
  },
  {
    id: 'bd-001',
    title: 'Business Development Associate',
    department: 'Business',
    location: 'San Francisco',
    type: 'Full-time',
    level: 'Associate',
    description: 'Support partnership strategy for platform out-licensing and co-development. Analyze competitive landscape, prepare deal materials, manage partner relationships. Direct path to BD Lead role.',
    requirements: ['2-4 years biotech BD/consulting/banking', 'MBA or advanced science degree', 'Deal modeling experience', 'Network in pharma/biotech'],
    tags: ['BD', 'Partnerships', 'Strategy', 'Deals'],
  },
  {
    id: 'eng-003',
    title: 'Software Engineer — Lab Automation',
    department: 'Engineering',
    location: 'Copenhagen',
    type: 'Full-time',
    level: 'Mid/Senior',
    description: 'Write the software that runs our autonomous lab. Real-time instrument control, scheduling, error recovery, data streaming. Your code physically moves liquids and reads plates 24/7.',
    requirements: ['3+ years Python/Rust/TypeScript', 'Real-time/embedded experience', 'Lab automation (Hamilton, Tecan, Opentrons)', 'Hardware debugging skills'],
    tags: ['Automation', 'Python', 'Robotics', 'Real-time'],
  },
]

const DEPARTMENTS = ['All', 'Engineering', 'Science', 'Clinical', 'Operations', 'Business']
const LOCATIONS = ['All', 'San Francisco', 'Copenhagen', 'Remote US']

const BENEFITS = [
  { icon: Heart, title: 'Healthcare that actually covers things', desc: '100% premium coverage for you + dependents. Medical, dental, vision, mental health. HSA/FSA with company contribution.' },
  { icon: Shield, title: 'Equity you can understand', desc: 'ISO options with 10-year exercise window. No clawbacks. Annual refresh grants. Transparent 409A updates.' },
  { icon: Users, title: 'Parental leave for real', desc: '20 weeks paid for primary, 12 weeks for secondary. Phased return. Fertility/adoption/surrogacy support. Childcare stipend.' },
  { icon: Globe, title: 'Work where you do your best work', desc: 'SF HQ, Copenhagen labs, or remote (US/DK/EU). Relocation packages. Quarterly offsites. Visa sponsorship.' },
  { icon: Star, title: 'Learning budget, no approval needed', desc: '$5k/year for courses, conferences, books, coaching. Sabbatical after 4 years. Internal rotation program.' },
  { icon: Zap, title: 'Velocity-enabling perks', desc: 'Catered lunch (SF), lab-cooked lunch (CPH). High-end equipment stipend. Executive assistant access for ICs. No expense reports under $250.' },
]

const CULTURE_PRINCIPLES = [
  {
    title: 'No tickets, no JIRA, no approval chains',
    description: 'If you see a problem, fix it. If you need something, buy it. If you need help, ask. We trust your judgment — that\'s why we hired you.',
    icon: '⚡',
  },
  {
    title: 'Wet-lab velocity = compute velocity',
    description: 'Our autonomous lab runs 24/7. Data flows from instrument → model → next experiment without human handoffs. You\'ll never wait for data.',
    icon: '🤖',
  },
  {
    title: 'Publish or perish — for real',
    description: 'Pre-prints at submission. Open data at publication. Open code always. We advance the field because secret science helps no one.',
    icon: '📖',
  },
  {
    title: 'Patients are not endpoints',
    description: 'Every program has a patient advisory board from day one. Access, affordability, and equity are design constraints, not afterthoughts.',
    icon: '🤝',
  },
  {
    title: 'First principles over precedent',
    description: 'We question every assumption. If a protocol exists because "that\'s how it\'s done," we rebuild it. Dogma is technical debt.',
    icon: '🧬',
  },
  {
    title: 'Small teams, big ownership',
    description: 'Programs run by 3-5 person pods with end-to-end ownership. No handoffs between discovery, translational, and clinical. You see your molecule from design to patient.',
    icon: '👥',
  },
]

const FAQ = [
  {
    q: 'Do you sponsor visas?',
    a: 'Yes. We sponsor H-1B, O-1, and green cards for US roles. For Copenhagen, we handle Danish work permits and fast-track schemes for researchers. Relocation packages include immigration legal support for you and dependents.',
  },
  {
    q: 'What\'s the interview process?',
    a: '1) 30-min intro call with hiring manager. 2) Technical assessment (take-home or live, your choice — 2-3 hours max). 3) Onsite/virtual loop: 3-4 conversations with future teammates. 4) Offer within 48 hours of final interview. No whiteboard LeetCode. No panel interviews. We respect your time.',
  },
  {
    q: 'Can I work remotely?',
    a: 'Most roles offer SF, Copenhagen, or remote (US/Denmark/EU) options. Lab-based roles require Copenhagen presence 3+ days/week. Engineering and computational roles are fully flexible. We optimize for where you do your best work, not where your desk is.',
  },
  {
    q: 'How does equity work?',
    a: 'ISOs with 10-year post-termination exercise window (industry standard is 90 days). No repurchase rights. Annual refresh grants tied to impact, not tenure. 409A valuations shared quarterly. We want you to be an owner, not a renter.',
  },
  {
    q: 'What\'s the culture really like?',
    a: 'Intense but not performative. People work hard because the problems are worth it, not because someone\'s watching. No meetings Wednesdays. No Slack after 6pm or weekends (urgent = call). Quarterly "ship weeks" where everyone pauses roadmap work to fix what\'s broken. 4-day workweek experiments in summer.',
  },
  {
    q: 'How do you handle IP and publications?',
    a: 'File first, publish fast. Our patent team moves at paper speed. You own your authorship order. Pre-prints at submission. Code and data open at publication. We have a dedicated tech transfer team so you don\'t have to think about it.',
  },
]

export default function Careers() {
  const [activeDept, setActiveDept] = useState('All')
  const [activeLoc, setActiveLoc] = useState('All')

  const filteredRoles = OPEN_ROLES.filter((role) => {
    const deptMatch = activeDept === 'All' || role.department === activeDept
    const locMatch = activeLoc === 'All' || role.location.includes(activeLoc)
    return deptMatch && locMatch
  })

  return (
    <div className="relative">
      {/* Hero */}
      <section aria-labelledby="careers-hero-heading" className="relative min-h-[65vh] flex items-center justify-center px-5 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-7xl w-full text-center">
          <ScrollReveal distance={30} delay={0.1}>
            <span className="eyebrow">Careers</span>
          </ScrollReveal>
          <ScrollReveal distance={30} delay={0.2}>
            <h1 id="careers-hero-heading" className="mt-4 font-display text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-mist-50">
              Build the platform you wanted
            </h1>
          </ScrollReveal>
          <ScrollReveal distance={30} delay={0.3}>
            <p className="mt-6 max-w-2xl mx-auto text-lg sm:text-xl text-mist-400 leading-relaxed">
              We hire exceptional people and get out of their way. No tickets, no approval chains, no territory.
              Just hard problems and the resources to solve them.
            </p>
          </ScrollReveal>
          <ScrollReveal distance={30} delay={0.35}>
            <p className="mt-4 text-sm font-mono text-mist-500">Illustrative — this is a demo site. No real positions are open.</p>
          </ScrollReveal>
          <ScrollReveal distance={30} delay={0.4}>
            <div className="mt-10 flex items-center justify-center gap-4">
              <Button href="#roles" size="lg" icon>
                View open roles ({filteredRoles.length})
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button href="#culture" variant="outline" size="lg">
                See our culture handbook
              </Button>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Filters */}
      <section className="relative py-8 px-5 sm:px-8 lg:px-12 border-y border-white/5">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="flex flex-wrap items-center gap-3" role="group" aria-label="Filter by department">
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-mist-500">Department:</span>
              {DEPARTMENTS.map((dept) => (
                <button
                  key={dept}
                  role="tab"
                  aria-selected={activeDept === dept}
                  onClick={() => setActiveDept(dept)}
                  className={activeDept === dept
                    ? 'px-3 py-1.5 rounded-full font-mono text-[0.65rem] uppercase tracking-[0.15em] bg-bio-500/20 text-bio-300 border border-bio-500/30'
                    : 'px-3 py-1.5 rounded-full font-mono text-[0.65rem] uppercase tracking-[0.15em] text-mist-400 hover:text-mist-100 hover:bg-white/5 transition-colors'
                  }
                >
                  {dept}
                </button>
              ))}
            </div>
            <div className="flex flex-wrap items-center gap-3" role="group" aria-label="Filter by location">
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-mist-500">Location:</span>
              {LOCATIONS.map((loc) => (
                <button
                  key={loc}
                  role="tab"
                  aria-selected={activeLoc === loc}
                  onClick={() => setActiveLoc(loc)}
                  className={activeLoc === loc
                    ? 'px-3 py-1.5 rounded-full font-mono text-[0.65rem] uppercase tracking-[0.15em] bg-ion-500/20 text-ion-300 border border-ion-500/30'
                    : 'px-3 py-1.5 rounded-full font-mono text-[0.65rem] uppercase tracking-[0.15em] text-mist-400 hover:text-mist-100 hover:bg-white/5 transition-colors'
                  }
                >
                  {loc}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Open roles */}
      <section id="roles" aria-labelledby="roles-heading" className="relative py-16 lg:py-24 px-5 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <ScrollReveal>
            <SectionHeading
              id="roles-heading"
              eyebrow="Open Roles"
              title={`${filteredRoles.length} positions across ${OPEN_ROLES.filter(r => r.department === 'Engineering').length} engineering teams`}
              description="Every role is a chance to define how biology gets engineered. We don't backfill — we create roles for people who expand what's possible."
              align="left"
            />
          </ScrollReveal>

          <div className="mt-12 space-y-6">
            {filteredRoles.map((role, i) => (
              <ScrollReveal key={role.id} delay={i * 0.08} distance={20} variant="fadeUp">
                <ExpandableCard
                  summary={
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-2 mb-2">
                          <span className={cn(
                            'px-2 py-0.5 rounded font-mono text-[0.55rem] uppercase tracking-[0.15em] border',
                            role.department === 'Engineering' && 'bg-ion-500/20 text-ion-300 border-ion-500/30',
                            role.department === 'Science' && 'bg-bio-500/20 text-bio-300 border-bio-500/30',
                            role.department === 'Clinical' && 'bg-helix-500/20 text-helix-300 border-helix-500/30',
                            role.department === 'Operations' && 'bg-amber-500/20 text-amber-300 border-amber-500/30',
                            role.department === 'Business' && 'bg-violet-500/20 text-violet-300 border-violet-500/30',
                          )}>
                            {role.department}
                          </span>
                          <span className="px-2 py-0.5 rounded font-mono text-[0.55rem] uppercase tracking-[0.15em] bg-white/5 text-mist-400 border border-white/10">
                            {role.type}
                          </span>
                          <span className="px-2 py-0.5 rounded font-mono text-[0.55rem] uppercase tracking-[0.15em] bg-white/5 text-mist-400 border border-white/10">
                            {role.level}
                          </span>
                        </div>
                        <h3 className="font-display text-lg font-semibold text-mist-50">{role.title}</h3>
                        <p className="mt-1 text-sm text-mist-400 flex items-center gap-2">
                          <Globe className="h-3.5 w-3.5" aria-hidden="true" />
                          {role.location}
                        </p>
                      </div>
                      <Button href={`/contact?role=${role.id}`} size="md" variant="outline" icon className="flex-shrink-0">
                        Apply
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Button>
                    </div>
                  }
                  detail={
                    <div className="space-y-6 pt-2">
                      <div>
                        <h4 className="font-mono text-xs uppercase tracking-[0.2em] text-mist-500 mb-3">What you'll do</h4>
                        <p className="text-sm text-mist-400 leading-relaxed">{role.description}</p>
                      </div>
                      <div>
                        <h4 className="font-mono text-xs uppercase tracking-[0.2em] text-mist-500 mb-3">What we're looking for</h4>
                        <ul className="space-y-1.5">
                          {role.requirements.map((req, j) => (
                            <li key={j} className="flex items-start gap-2 text-sm text-mist-400">
                              <Check className="h-4 w-4 text-bio-500 shrink-0 mt-0.5" aria-hidden="true" />
                              {req}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h4 className="font-mono text-xs uppercase tracking-[0.2em] text-mist-500 mb-3">Tech & Science Stack</h4>
                        <div className="flex flex-wrap gap-2">
                          {role.tags.map((tag) => (
                            <span key={tag} className="px-2 py-1 rounded bg-white/5 border border-white/10 font-mono text-[0.6rem] uppercase tracking-[0.1em] text-mist-500">{tag}</span>
                          ))}
                        </div>
                      </div>
                      <div className="pt-4 border-t border-white/5">
                        <Button href={`/contact?role=${role.id}`} size="md" icon className="w-full sm:w-auto">
                          Apply for this role
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </Button>
                      </div>
                    </div>
                  }
                />
              </ScrollReveal>
            ))}
          </div>

          {filteredRoles.length === 0 && (
            <ScrollReveal>
              <div className="py-12 text-center text-mist-400">
                <p>No roles match the current filters.</p>
              </div>
            </ScrollReveal>
          )}
        </div>
      </section>

      {/* Benefits */}
      <section aria-labelledby="benefits-heading" className="relative py-20 lg:py-28 px-5 sm:px-8 lg:px-12 bg-white/[0.02]">
        <div className="mx-auto max-w-7xl">
          <ScrollReveal>
            <SectionHeading
              id="benefits-heading"
              eyebrow="Benefits"
              title="Designed for people who build"
              description="Not perks. Investments in your capacity to do the best work of your life."
            />
          </ScrollReveal>

          <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {BENEFITS.map((benefit, i) => (
              <ScrollReveal key={benefit.title} delay={i * 0.1} distance={20}>
                <div className="p-6 rounded-2xl border border-white/8 bg-white/[0.02]">
                  <div className="grid h-12 w-12 place-items-center rounded-xl bg-bio-500/20 text-bio-400">
                    <benefit.icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-semibold text-mist-50">{benefit.title}</h3>
                  <p className="mt-2 text-sm text-mist-400 leading-relaxed">{benefit.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Culture */}
      <section id="culture" aria-labelledby="culture-heading" className="relative py-20 lg:py-28 px-5 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <ScrollReveal>
            <SectionHeading
              id="culture-heading"
              eyebrow="Culture"
              title="How we work"
              description="Not values on a wall. Constraints we design into every system, every hire, every decision."
            />
          </ScrollReveal>

          <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {CULTURE_PRINCIPLES.map((principle, i) => (
              <ScrollReveal key={principle.title} delay={i * 0.1} distance={20}>
                <div className="p-6 rounded-2xl border border-white/8 bg-white/[0.02]">
                  <div className="text-3xl mb-3">{principle.icon}</div>
                  <h3 className="font-display text-lg font-semibold text-mist-50">{principle.title}</h3>
                  <p className="mt-2 text-sm text-mist-400 leading-relaxed">{principle.description}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section aria-labelledby="faq-heading" className="relative py-20 lg:py-28 px-5 sm:px-8 lg:px-12 bg-white/[0.02]">
        <div className="mx-auto max-w-3xl">
          <ScrollReveal>
            <SectionHeading
              id="faq-heading"
              eyebrow="FAQ"
              title="Questions we hear often"
              description="Straight answers. No corporate speak."
              align="left"
            />
          </ScrollReveal>

          <div className="mt-12 space-y-4" role="list">
            {FAQ.map((item, i) => (
              <ScrollReveal key={item.q} delay={i * 0.05} distance={15} variant="fadeUp">
                <ExpandableCard
                  summary={
                    <div className="flex items-center justify-between">
                      <h3 className="font-display text-base font-semibold text-mist-50 pr-8">{item.q}</h3>
                    </div>
                  }
                  detail={
                    <div className="text-sm text-mist-400 leading-relaxed">{item.a}</div>
                  }
                />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section aria-labelledby="careers-cta-heading" className="relative py-20 lg:py-28 px-5 sm:px-8 lg:px-12 bg-gradient-to-b from-white/[0.02] to-transparent">
        <div className="mx-auto max-w-3xl text-center">
          <ScrollReveal>
            <SectionHeading
              id="careers-cta-heading"
              eyebrow="Ready to Apply?"
              title="Send us your best work"
              description="No cover letters. Send a link to your GitHub, a paper you're proud of, a project you led, or a problem you solved. We read everything."
            />
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <div className="mt-10 flex items-center justify-center gap-4">
              <Button href="/contact" size="lg" icon>
                Start a conversation
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button href="mailto:careers@aurion.bio" variant="ghost" size="lg">
                Email directly
              </Button>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  )
}