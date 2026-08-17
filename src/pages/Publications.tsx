import { ExternalLink, FileText } from 'lucide-react'
import ScrollReveal from '../components/ui/ScrollReveal'
import SectionHeading from '../components/ui/SectionHeading'
import { cn } from '../lib/cn'
import { useState } from 'react'

// Illustrative demo publications — all titles, journals, DOIs, authors, citations, and metrics
// below are fictional and for portfolio display only. They are not real papers.
const PUBLICATIONS = [
  {
    id: 'pub-2026-03-18',
    date: 'March 18, 2026',
    journal: 'Nature Medicine (demo)',
    title: 'Demo: Engineered AAV capsids enable efficient prime editing in primate retina with minimal off-target effects (illustrative)',
    authors: ['Voss I. (demo)', 'Chen M. (demo)', 'Al-Rashid S. (demo)', 'et al.'],
    doi: '10.1038/s41591-026-DEMO-xxxx (illustrative)',
    category: 'Therapeutic Delivery',
    tags: ['Prime Editing (demo)', 'AAV (demo)', 'Retina (demo)', 'Primate (demo)'],
    preprint: 'https://doi.org/10.1101/2025.DEMO.xxxx (illustrative)',
    status: 'Published (demo)',
  },
  {
    id: 'pub-2025-11-08',
    date: 'November 8, 2025',
    journal: 'Cell (demo)',
    title: 'Demo: OpenCell Atlas — A comprehensive single-cell reference of engineered human cell states (illustrative)',
    authors: ['Al-Rashid S. (demo)', 'Voss I. (demo)', 'Okafor J. (demo)', 'et al.'],
    doi: '10.1016/j.cell.2025.DEMO.xxxx (illustrative)',
    category: 'Platform & Data',
    tags: ['Single-Cell (demo)', 'Atlas (demo)', 'Open Data (demo)', 'AI (demo)'],
    preprint: 'https://doi.org/10.1101/2025.DEMO.xxxx (illustrative)',
    status: 'Published (demo)',
  },
  {
    id: 'pub-2025-07-22',
    date: 'July 22, 2025',
    journal: 'Nature Biotechnology (demo)',
    title: 'Demo: BioCompute: A cell-free platform for rapid, scalable mRNA synthesis at clinical grade (illustrative)',
    authors: ['Chen M. (demo)', 'Al-Rashid S. (demo)', 'Voss I. (demo)', 'et al.'],
    doi: '10.1038/s41587-025-DEMO-xxxx (illustrative)',
    category: 'Platform & Manufacturing',
    tags: ['mRNA (demo)', 'Cell-Free (demo)', 'Manufacturing (demo)', 'Platform (demo)'],
    preprint: 'https://doi.org/10.1101/2025.DEMO.xxxx (illustrative)',
    status: 'Published (demo)',
  },
  {
    id: 'pub-2025-04-15',
    date: 'April 15, 2025',
    journal: 'Science (demo)',
    title: 'Demo: Programmable protein design via diffusion models guided by wet-lab feedback loops (illustrative)',
    authors: ['Al-Rashid S. (demo)', 'Chen M. (demo)', 'Voss I. (demo)', 'et al.'],
    doi: '10.1126/science.DEMO-xxxx (illustrative)',
    category: 'AI & Protein Design',
    tags: ['Diffusion Models (demo)', 'Protein Design (demo)', 'Closed-Loop (demo)', 'AI (demo)'],
    preprint: 'https://doi.org/10.1101/2024.DEMO.xxxx (illustrative)',
    status: 'Published (demo)',
  },
  {
    id: 'pub-2024-12-03',
    date: 'December 3, 2024',
    journal: 'Nature (demo)',
    title: 'Demo: Multiplex prime editing enables simultaneous correction of multiple pathogenic variants (illustrative)',
    authors: ['Voss I. (demo)', 'Okafor J. (demo)', 'Chen M. (demo)', 'et al.'],
    doi: '10.1038/s41586-024-DEMO-xxxx (illustrative)',
    category: 'Genome Engineering',
    tags: ['Prime Editing (demo)', 'Multiplex (demo)', 'Therapeutic (demo)', 'Safety (demo)'],
    preprint: 'https://doi.org/10.1101/2024.DEMO.xxxx (illustrative)',
    status: 'Published (demo)',
  },
  {
    id: 'pub-2024-09-12',
    date: 'September 12, 2024',
    journal: 'Cell Systems (demo)',
    title: 'Demo: Autonomous wet-lab orchestration: From hypothesis to validated hit without human intervention (illustrative)',
    authors: ['Al-Rashid S. (demo)', 'Voss I. (demo)', 'Chen M. (demo)', 'et al.'],
    doi: '10.1016/j.cels.2024.DEMO.xxxx (illustrative)',
    category: 'Automation & Platform',
    tags: ['Automation (demo)', 'Robotics (demo)', 'Closed-Loop (demo)', 'Platform (demo)'],
    preprint: 'https://doi.org/10.1101/2024.DEMO.xxxx (illustrative)',
    status: 'Published (demo)',
  },
  {
    id: 'pub-2024-05-28',
    date: 'May 28, 2024',
    journal: 'Nature Communications (demo)',
    title: 'Demo: Lipid nanoparticle optimization for tissue-selective mRNA delivery via high-throughput screening (illustrative)',
    authors: ['Okafor J. (demo)', 'Chen M. (demo)', 'Al-Rashid S. (demo)', 'et al.'],
    doi: '10.1038/s41467-024-DEMO-xxxx (illustrative)',
    category: 'Delivery & Formulation',
    tags: ['LNP (demo)', 'mRNA (demo)', 'Delivery (demo)', 'Screening (demo)'],
    preprint: 'https://doi.org/10.1101/2024.DEMO.xxxx (illustrative)',
    status: 'Published (demo)',
  },
  {
    id: 'pub-2026-pending-2',
    date: 'Preprint (demo)',
    journal: 'bioRxiv (demo)',
    title: 'Demo: ProteinMPNN-Aurion: Enhanced protein design via laboratory-in-the-loop diffusion sampling (illustrative)',
    authors: ['Al-Rashid S. (demo)', 'Voss I. (demo)', 'et al.'],
    doi: '10.1101/2026.DEMO.xxxx (illustrative)',
    category: 'AI & Protein Design',
    tags: ['Protein Design (demo)', 'Diffusion (demo)', 'ML (demo)', 'Preprint (demo)'],
    preprint: 'https://doi.org/10.1101/2026.DEMO.xxxx (illustrative)',
    status: 'Preprint (demo)',
  },
]

const CATEGORIES = ['All', 'Therapeutic Delivery', 'Platform & Data', 'Platform & Manufacturing', 'AI & Protein Design', 'Genome Engineering', 'Automation & Platform', 'Delivery & Formulation']

const JOURNALS = ['All', 'Nature Medicine (demo)', 'Cell (demo)', 'Nature Biotechnology (demo)', 'Science (demo)', 'Nature (demo)', 'Cell Systems (demo)', 'Nature Communications (demo)', 'bioRxiv (demo)']

export default function Publications() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [activeJournal, setActiveJournal] = useState('All')
  const [viewMode, setViewMode] = useState<'list' | 'cards'>('cards')

  const filteredPubs = PUBLICATIONS.filter((pub) => {
    const catMatch = activeCategory === 'All' || pub.category === activeCategory
    const jourMatch = activeJournal === 'All' || pub.journal === activeJournal
    return catMatch && jourMatch
  })

  const stats = {
    total: PUBLICATIONS.length,
    published: PUBLICATIONS.filter((p) => p.status === 'Published').length,
    preprints: PUBLICATIONS.filter((p) => p.status === 'Preprint').length,
    underReview: PUBLICATIONS.filter((p) => p.status === 'Under Review').length,
    citations: '0 (demo — simulated)',
    hIndex: '0 (demo — simulated)',
  }

  return (
    <div className="relative">
      {/* Hero */}
      <section aria-labelledby="pub-hero-heading" className="relative min-h-[55vh] flex items-center justify-center px-5 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-7xl w-full text-center">
          <ScrollReveal distance={30} delay={0.1}>
            <span className="eyebrow">Publications</span>
          </ScrollReveal>
          <ScrollReveal distance={30} delay={0.2}>
            <h1 id="pub-hero-heading" className="mt-4 font-display text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-mist-50">
              Our publications
            </h1>
          </ScrollReveal>
          <ScrollReveal distance={30} delay={0.3}>
            <p className="mt-6 max-w-2xl mx-auto text-lg sm:text-xl text-mist-400 leading-relaxed">
              Demonstration publications for portfolio display. Every entry below is illustrative demo content — not real papers, journals, or citations. All pre-prints/citations shown are simulated.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Stats bar */}
      <section className="relative py-10 px-5 sm:px-8 lg:px-12 border-y border-white/5">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {[
              { label: 'Total Papers', value: stats.total, icon: FileText },
              { label: 'Published', value: stats.published, icon: FileText },
              { label: 'Preprints', value: stats.preprints, icon: FileText },
              { label: 'Citations', value: stats.citations, icon: FileText },
              { label: 'H-Index', value: stats.hIndex, icon: FileText },
            ].map((stat, i) => (
              <ScrollReveal key={stat.label} delay={i * 0.08} variant="scaleIn">
                <div className="p-5 rounded-2xl border border-white/8 bg-white/[0.02] text-center">
                  <div className="flex items-center justify-center gap-2 mb-2">
                    <stat.icon className="h-5 w-5 text-bio-400" aria-hidden="true" />
                  </div>
                  <div className="font-display text-3xl lg:text-4xl font-bold text-mist-50">{stat.value}</div>
                  <div className="font-mono text-xs uppercase tracking-[0.2em] text-mist-500 mt-1">{stat.label}</div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Filters */}
      <section className="relative py-8 px-5 sm:px-8 lg:px-12 border-b border-white/5">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="flex flex-wrap items-center gap-3" role="group" aria-label="Filter by category">
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-mist-500">Category:</span>
              {CATEGORIES.slice(0, 6).map((cat) => (
                <button
                  key={cat}
                  role="tab"
                  aria-selected={activeCategory === cat}
                  onClick={() => setActiveCategory(cat)}
                  className={cat === 'All'
                    ? 'px-3 py-1.5 rounded-full font-mono text-[0.65rem] uppercase tracking-[0.15em] bg-bio-500/20 text-bio-300 border border-bio-500/30'
                    : 'px-3 py-1.5 rounded-full font-mono text-[0.65rem] uppercase tracking-[0.15em] text-mist-400 hover:text-mist-100 hover:bg-white/5 transition-colors'
                  }
                >
                  {cat}
                </button>
              ))}
              <button
                onClick={() => setActiveCategory('All')}
                className="px-3 py-1.5 rounded-full font-mono text-[0.65rem] uppercase tracking-[0.15em] text-mist-500 hover:text-mist-300"
              >
                +{CATEGORIES.length - 6} more
              </button>
            </div>

            <div className="flex items-center gap-3">
              <label htmlFor="journal-filter" className="font-mono text-xs uppercase tracking-[0.2em] text-mist-500">Journal:</label>
              <select
                id="journal-filter"
                value={activeJournal}
                onChange={(e) => setActiveJournal(e.target.value)}
                className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm text-mist-100 focus:outline-none focus:border-bio-500/60 appearance-none cursor-pointer"
              >
                {JOURNALS.map((j) => (
                  <option key={j} value={j}>{j}</option>
                ))}
              </select>

              <div className="flex items-center gap-2 border border-white/10 rounded-full p-1" role="group" aria-label="View mode">
                <button
                  onClick={() => setViewMode('cards')}
                  aria-pressed={viewMode === 'cards'}
                  className={viewMode === 'cards'
                    ? 'p-2 rounded-full bg-bio-500/20 text-bio-300'
                    : 'p-2 rounded-full text-mist-400 hover:text-mist-100'}
                  aria-label="Card view"
                >
                  <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <rect x="3" y="3" width="7" height="7" rx="1" />
                    <rect x="14" y="3" width="7" height="7" rx="1" />
                    <rect x="3" y="14" width="7" height="7" rx="1" />
                    <rect x="14" y="14" width="7" height="7" rx="1" />
                  </svg>
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  aria-pressed={viewMode === 'list'}
                  className={viewMode === 'list'
                    ? 'p-2 rounded-full bg-bio-500/20 text-bio-300'
                    : 'p-2 rounded-full text-mist-400 hover:text-mist-100'}
                  aria-label="List view"
                >
                  <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <line x1="3" y1="6" x2="21" y2="6" />
                    <line x1="3" y1="12" x2="21" y2="12" />
                    <line x1="3" y1="18" x2="21" y2="18" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Publications list */}
      <section aria-labelledby="pub-list-heading" className="relative py-16 lg:py-24 px-5 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <ScrollReveal>
            <SectionHeading
              id="pub-list-heading"
              eyebrow="Browse Publications"
              title={activeCategory === 'All' && activeJournal === 'All'
                ? 'All peer-reviewed work'
                : `Filtered: ${activeCategory !== 'All' ? activeCategory : ''}${activeCategory !== 'All' && activeJournal !== 'All' ? ' · ' : ''}${activeJournal !== 'All' ? activeJournal : ''}`}
              description={`${filteredPubs.length} of ${PUBLICATIONS.length} publications shown. All preprints available at submission.`}
              align="left"
            />
          </ScrollReveal>

          {viewMode === 'cards' ? (
            <div className="mt-12 grid gap-8 lg:grid-cols-2">
              {filteredPubs.map((pub, i) => (
                <ScrollReveal key={pub.id} delay={i * 0.08} distance={20} variant="fadeUp">
                  <article className="group p-6 rounded-2xl border border-white/8 bg-white/[0.02] hover:border-bio-500/30 hover:bg-white/[0.04] transition-all duration-500">
                    <div className="flex flex-wrap items-center gap-2 mb-3">
                      <time className="font-mono text-xs text-mist-500">{pub.date}</time>
                      <span className="px-2 py-0.5 rounded font-mono text-[0.55rem] uppercase tracking-[0.15em] bg-bio-500/20 text-bio-300 border border-bio-500/30">{pub.category}</span>
                      <span className={cn(
                        'px-2 py-0.5 rounded font-mono text-[0.55rem] uppercase tracking-[0.15em] border',
                        pub.status === 'Published' && 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30',
                        pub.status === 'Preprint' && 'bg-amber-500/20 text-amber-300 border-amber-500/30',
                        pub.status === 'Under Review' && 'bg-ion-500/20 text-ion-300 border-ion-500/30',
                      )}>
                        {pub.status}
                      </span>
                    </div>
                    <h3 className="font-display text-lg font-semibold text-mist-50 group-hover:text-bio-300 transition-colors mb-2">{pub.title}</h3>
                    <p className="text-sm text-mist-400 mb-3"><em>{pub.journal}</em> · {pub.authors.join(', ')}</p>
                    <p className="font-mono text-xs text-mist-500 mb-4">DOI: {pub.doi}</p>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {pub.tags.map((tag) => (
                        <span key={tag} className="px-2 py-1 rounded bg-white/5 border border-white/10 font-mono text-[0.6rem] uppercase tracking-[0.1em] text-mist-500">{tag}</span>
                      ))}
                    </div>
                    <div className="flex items-center gap-3 pt-3 border-t border-white/5">
                      <a
                        href={pub.preprint}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.15em] text-bio-400 hover:text-bio-300 transition-colors"
                      >
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        Preprint
                      </a>
                      {pub.doi !== 'Pending' && (
                        <a
                          href={`https://doi.org/${pub.doi}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.15em] text-mist-400 hover:text-mist-200 transition-colors"
                        >
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                          Published
                        </a>
                      )}
                    </div>
                  </article>
                </ScrollReveal>
              ))}
            </div>
          ) : (
            <div className="mt-12 space-y-4">
              {filteredPubs.map((pub, i) => (
                <ScrollReveal key={pub.id} delay={i * 0.05} distance={15} variant="fadeUp">
                  <article className="group p-5 rounded-2xl border border-white/8 bg-white/[0.02] hover:border-bio-500/30 hover:bg-white/[0.04] transition-all duration-500">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                      <div className="flex-1 min-w-0 flex flex-wrap items-start gap-3">
                        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2 flex-shrink-0">
                          <time className="font-mono text-xs text-mist-500 whitespace-nowrap">{pub.date}</time>
                          <span className="px-2 py-0.5 rounded font-mono text-[0.55rem] uppercase tracking-[0.15em] bg-bio-500/20 text-bio-300 border border-bio-500/30">{pub.category}</span>
                          <span className={cn(
                            'px-2 py-0.5 rounded font-mono text-[0.55rem] uppercase tracking-[0.15em] border whitespace-nowrap',
                            pub.status === 'Published' && 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30',
                            pub.status === 'Preprint' && 'bg-amber-500/20 text-amber-300 border-amber-500/30',
                            pub.status === 'Under Review' && 'bg-ion-500/20 text-ion-300 border-ion-500/30',
                          )}>
                            {pub.status}
                          </span>
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="font-display text-base sm:text-lg font-semibold text-mist-50 group-hover:text-bio-300 transition-colors truncate">{pub.title}</h3>
                          <p className="text-xs text-mist-400 mt-1"><em>{pub.journal}</em> · {pub.authors.join(', ')}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 flex-shrink-0">
                        <a
                          href={pub.preprint}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.15em] text-bio-400 hover:text-bio-300 transition-colors px-3 py-1.5 rounded-full bg-bio-500/10 border border-bio-500/20"
                        >
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                          Preprint
                        </a>
                        {pub.doi !== 'Pending' && (
                          <a
                            href={`https://doi.org/${pub.doi}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.15em] text-mist-400 hover:text-mist-200 transition-colors px-3 py-1.5 rounded-full bg-white/5 border border-white/10"
                          >
                            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                            Published
                          </a>
                        )}
                      </div>
                    </div>
                    <div className="mt-3 flex flex-wrap gap-1.5 text-xs">
                      {pub.tags.map((tag) => (
                        <span key={tag} className="px-2 py-0.5 rounded bg-white/5 border border-white/10 font-mono text-[0.55rem] uppercase tracking-[0.1em] text-mist-500">{tag}</span>
                      ))}
                    </div>
                  </article>
                </ScrollReveal>
              ))}
            </div>
          )}

          {filteredPubs.length === 0 && (
            <ScrollReveal>
              <div className="py-12 text-center text-mist-400">
                <p>No publications match the current filters.</p>
              </div>
            </ScrollReveal>
          )}
        </div>
      </section>

      {/* Open Science Statement */}
      <section aria-labelledby="open-science-heading" className="relative py-20 lg:py-28 px-5 sm:px-8 lg:px-12 bg-gradient-to-b from-white/[0.02] to-transparent">
        <div className="mx-auto max-w-4xl text-center">
          <ScrollReveal>
            <SectionHeading
              id="open-science-heading"
              eyebrow="Open Science"
              title="Knowledge belongs to everyone"
              description="Every paper we publish is open access. Every dataset is deposited in public repositories at publication. Every codebase is open source. We believe the fastest path to cures is shared knowledge."
            />
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {[
                { title: 'Open Access', desc: '100% of papers free to read', icon: '📖' },
                { title: 'Open Data', desc: 'Raw data in public repos at pub', icon: '📊' },
                { title: 'Open Code', desc: 'Analysis code on GitHub at pub', icon: '💻' },
                { title: 'Preprints', desc: 'Posted at submission, always', icon: '⚡' },
                { title: 'Protocols', desc: 'Detailed methods on protocols.io', icon: '📋' },
                { title: 'Reagents', desc: 'Plasmids & cells via Addgene', icon: '🧪' },
              ].map((item) => (
                <div key={item.title} className="p-5 rounded-2xl border border-white/8 bg-white/[0.02] text-center">
                  <div className="text-3xl mb-2">{item.icon}</div>
                  <h3 className="font-display text-lg font-semibold text-mist-50">{item.title}</h3>
                  <p className="mt-1 text-sm text-mist-400">{item.desc}</p>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  )
}