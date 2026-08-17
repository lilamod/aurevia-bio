import { ExternalLink, FileText } from 'lucide-react'
import ScrollReveal from '../components/ui/ScrollReveal'
import SectionHeading from '../components/ui/SectionHeading'
import Button from '../components/ui/Button'
import { cn } from '../lib/cn'
import { useState } from 'react'

// Illustrative demo press releases — all titles, summaries, tags, and figures
// below are fictional and for portfolio display only. They are not real events.
const PRESS_RELEASES = [
  {
    id: 'pr-2026-08-15',
    date: 'August 15, 2026',
    category: 'Platform Demo',
    title: 'Demo: Simulated Patient-Dosing Milestone for Illustrative Ophthalmology Program',
    summary: 'A demonstration of how a first-in-human study would be designed and announced. The program name, target, trial sites, and patient numbers are fictional.',
    tags: ['Illustrative', 'Phase 1/2 (demo)', 'Ophthalmology', 'Prime Editing'],
    link: '#',
  },
  {
    id: 'pr-2026-07-28',
    date: 'July 28, 2026',
    category: 'Platform Demo',
    title: 'Demo: BioCompute 2.0 Concept — 10× Throughput, 5× Cost Reduction (Illustrative)',
    summary: 'A concept demonstration of next-generation cell-free synthesis modeling. The throughput, cost, and 72-hour personalized vaccine claims are aspirational and unvalidated.',
    tags: ['BioCompute', 'mRNA', 'Platform', 'Manufacturing (demo)'],
    link: '#',
  },
  {
    id: 'pr-2026-06-12',
    date: 'June 12, 2026',
    category: 'Partnership Demo',
    title: 'Demo: Illustrative Strategic Collaboration for Metabolic Programs',
    summary: 'A fictional partnership scenario showing how a collaboration would be structured. No real counterparty, dollar amount, or program is involved.',
    tags: ['Partnership (demo)', 'Metabolic', 'Protein Design', 'Illustrative'],
    link: '#',
  },
  {
    id: 'pr-2026-05-03',
    date: 'May 3, 2026',
    category: 'Funding Demo',
    title: 'Demo: Illustrative Series C to Advance Demo Pipeline',
    summary: 'A fictional funding announcement. Investor names, amounts, valuation, and use-of-proceeds are fabricated for portfolio display.',
    tags: ['Series C (demo)', 'Illustrative', 'Funding (demo)', 'Pipeline (demo)'],
    link: '#',
  },
  {
    id: 'pr-2026-03-18',
    date: 'March 18, 2026',
    category: 'Publication Demo',
    title: 'Demo: Illustrative Publication in Simulated High-Impact Journal',
    summary: 'A demonstration of how a publication announcement would appear. The journal name, efficiency claims, and program references are fictional.',
    tags: ['Nature Medicine (demo)', 'Publication (demo)', 'Prime Editing', 'Delivery'],
    link: '#',
  },
  {
    id: 'pr-2026-01-22',
    date: 'January 22, 2026',
    category: 'Regulatory Demo',
    title: 'Demo: Illustrative Regulatory Designation Announcement',
    summary: 'A fictional regulatory milestone. No real FDA action, program, patient population, or IND timeline is described.',
    tags: ['FDA (demo)', 'Fast Track (demo)', 'Rare Disease (demo)', 'Illustrative'],
    link: '#',
  },
  {
    id: 'pr-2025-11-08',
    date: 'November 8, 2025',
    category: 'Platform Demo',
    title: 'Demo: OpenCell Atlas Concept — 2.3M Single-Cell Profiles (Illustrative)',
    summary: 'A concept for a public dataset. The size, hosting platform, and capabilities described are aspirational and not real.',
    tags: ['Open Science (demo)', 'Single-Cell', 'Data', 'AI (demo)'],
    link: '#',
  },
  {
    id: 'pr-2025-09-15',
    date: 'September 15, 2025',
    category: 'Preclinical Demo',
    title: 'Demo: Positive Preclinical Data for Illustrative DMD Program',
    summary: 'A demonstration of preclinical results formatting. The program name, dystrophin restoration percentage, mouse model, and IND timeline are fictional.',
    tags: ['AUR-203 (demo)', 'DMD (demo)', 'mRNA', 'Preclinical (demo)'],
    link: '#',
  },
]

const CATEGORIES = ['All', 'Clinical Demo', 'Platform Demo', 'Partnership Demo', 'Funding Demo', 'Publication Demo', 'Regulatory Demo']

export default function Newsroom() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [newsletterStatus, setNewsletterStatus] = useState<'idle' | 'submitted'>('idle')

  const filteredReleases = activeCategory === 'All'
    ? PRESS_RELEASES
    : PRESS_RELEASES.filter((r) => r.category === activeCategory)

  return (
    <div className="relative">
      {/* Hero */}
      <section aria-labelledby="newsroom-hero-heading" className="relative min-h-[60vh] flex items-center justify-center px-5 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-7xl w-full text-center">
          <ScrollReveal distance={30} delay={0.1}>
            <span className="eyebrow">Newsroom</span>
          </ScrollReveal>
          <ScrollReveal distance={30} delay={0.2}>
            <h1 id="newsroom-hero-heading" className="mt-4 font-display text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-mist-50">
              News & announcements
            </h1>
          </ScrollReveal>
          <ScrollReveal distance={30} delay={0.3}>
            <p className="mt-6 max-w-2xl mx-auto text-lg sm:text-xl text-mist-400 leading-relaxed">
              Demonstration releases, platform concepts, and illustrative milestones. Every entry below is fictional demo content — not real announcements.
            </p>
          </ScrollReveal>
          <ScrollReveal distance={30} delay={0.4}>
            <div className="mt-10 flex items-center justify-center gap-4">
              <Button href="#releases" size="lg" icon>
                Browse releases
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button href="/contact" variant="outline" size="lg">
                Press inquiries
              </Button>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Category filters */}
      <section className="relative py-12 px-5 sm:px-8 lg:px-12 border-y border-white/5">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-wrap items-center justify-center gap-3" role="tablist" aria-label="Filter by category">
            {CATEGORIES.map((cat, i) => (
              <ScrollReveal key={cat} delay={i * 0.05} variant="scaleIn">
                <button
                  role="tab"
                  aria-selected={activeCategory === cat}
                  aria-controls={`panel-${cat.toLowerCase().replace(' ', '-')}`}
                  id={`tab-${cat.toLowerCase().replace(' ', '-')}`}
                  onClick={() => setActiveCategory(cat)}
                  className={cn(
                    'px-4 py-2 rounded-full font-mono text-[0.7rem] uppercase tracking-[0.2em] transition-all duration-300',
                    activeCategory === cat
                      ? 'bg-bio-500/20 text-bio-300 border border-bio-500/30'
                      : 'text-mist-400 hover:text-mist-100 hover:border-white/10 border border-transparent',
                  )}
                >
                  {cat}
                </button>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Press releases list */}
      <section id="releases" aria-labelledby="releases-heading" className="relative py-20 lg:py-28 px-5 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-4xl">
          <ScrollReveal>
            <SectionHeading
              id="releases-heading"
              eyebrow="Press Releases"
              title={activeCategory === 'All' ? 'All announcements' : `${activeCategory} announcements`}
              description={activeCategory === 'All'
                ? 'Chronological archive of every public announcement since founding.'
                : `Filtered to ${activeCategory.toLowerCase()} category. Select "All" to see everything.`}
              align="left"
            />
          </ScrollReveal>

          <div className="mt-12 space-y-6" role="feed" aria-label="Press releases">
            {filteredReleases.map((release, i) => (
              <ScrollReveal key={release.id} delay={i * 0.08} distance={20} variant="fadeUp">
                <article className="group relative p-6 rounded-2xl border border-white/8 bg-white/[0.02] hover:border-bio-500/30 hover:bg-white/[0.04] transition-all duration-500">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-3 mb-3">
                        <time className="font-mono text-xs text-mist-500" dateTime={release.id.replace('pr-', '')}>
                          {release.date}
                        </time>
                        <span className={cn(
                          'px-2 py-0.5 rounded font-mono text-[0.55rem] uppercase tracking-[0.15em] border',
                          release.category === 'Clinical Demo' && 'bg-bio-500/20 text-bio-300 border-bio-500/30',
                          release.category === 'Platform Demo' && 'bg-ion-500/20 text-ion-300 border-ion-500/30',
                          release.category === 'Partnership Demo' && 'bg-helix-500/20 text-helix-300 border-helix-500/30',
                          release.category === 'Funding Demo' && 'bg-amber-500/20 text-amber-300 border-amber-500/30',
                          release.category === 'Publication Demo' && 'bg-violet-500/20 text-violet-300 border-violet-500/30',
                          release.category === 'Regulatory Demo' && 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30',
                        )}>
                          {release.category}
                        </span>
                      </div>
                      <h3 className="font-display text-lg sm:text-xl font-semibold text-mist-50 group-hover:text-bio-300 transition-colors">
                        {release.title}
                      </h3>
                      <p className="mt-2 text-sm text-mist-400 leading-relaxed line-clamp-3">{release.summary}</p>
                      <div className="mt-4 flex flex-wrap gap-2">
                        {release.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-2 py-1 rounded bg-white/5 border border-white/10 font-mono text-[0.6rem] uppercase tracking-[0.1em] text-mist-500"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="flex-shrink-0 mt-4 sm:mt-0">
                      <Button href={release.link} variant="ghost" size="md" icon className="text-sm">
                        Read more
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </Button>
                    </div>
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>

          {filteredReleases.length === 0 && (
            <ScrollReveal>
              <div className="py-12 text-center text-mist-400">
                <p>No releases in this category yet.</p>
              </div>
            </ScrollReveal>
          )}

          <ScrollReveal delay={0.2}>
            <div className="mt-12 pt-8 border-t border-white/8 text-center">
              <p className="font-mono text-xs text-mist-500 mb-4">
                Earlier announcements
              </p>
              <Button href="#" variant="outline" size="md">
                Load more ({PRESS_RELEASES.length} total)
              </Button>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Media kit */}
      <section aria-labelledby="media-kit-heading" className="relative py-20 lg:py-28 px-5 sm:px-8 lg:px-12 bg-white/[0.02]">
        <div className="mx-auto max-w-7xl">
          <ScrollReveal>
            <SectionHeading
              id="media-kit-heading"
              eyebrow="Media Kit"
              title="Assets for journalists"
              description="Approved logos, leadership photos, platform diagrams, and fact sheets. All assets cleared for publication with attribution."
              align="left"
            />
          </ScrollReveal>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { title: 'Logos & Brand', desc: 'SVG/PNG, light & dark, with usage guidelines', icon: FileText, link: '#' },
              { title: 'Leadership Photos', desc: 'High-res portraits of founders and executives', icon: FileText, link: '#' },
              { title: 'Platform Diagrams', desc: 'Technical schematics for BioCompute, Prime Delivery, Protein Engine', icon: FileText, link: '#' },
              { title: 'Fact Sheet', desc: 'Company overview, pipeline, facilities, key metrics', icon: FileText, link: '#' },
            ].map((item, i) => (
              <ScrollReveal key={item.title} delay={i * 0.1} distance={20}>
                <a
                  href={item.link}
                  className="group p-6 rounded-2xl border border-white/8 bg-white/[0.02] hover:border-bio-500/30 hover:bg-white/[0.04] transition-all duration-500 flex flex-col"
                >
                  <div className="grid h-12 w-12 place-items-center rounded-xl bg-white/5 text-mist-400 group-hover:bg-bio-500/20 group-hover:text-bio-400 transition-colors">
                    <item.icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-semibold text-mist-50 group-hover:text-bio-300">{item.title}</h3>
                  <p className="mt-2 text-sm text-mist-400 flex-1">{item.desc}</p>
                  <span className="mt-4 font-mono text-xs uppercase tracking-[0.2em] text-bio-400 group-hover:translate-x-1 inline-block transition-transform">
                    Download
                  </span>
                </a>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section aria-labelledby="newsletter-heading" className="relative py-20 lg:py-28 px-5 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-3xl text-center">
          <ScrollReveal>
            <SectionHeading
              id="newsletter-heading"
              eyebrow="Stay Current (demo)"
              title="Aurion Quarterly"
              description="This is a demo site with no backend — signing up does not subscribe you to anything. We'll confirm the form works locally only."
            />
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            {newsletterStatus === 'submitted' ? (
              <p
                role="status"
                className="mt-8 mx-auto max-w-md rounded-full border border-bio-500/30 bg-bio-500/10 px-5 py-3 font-mono text-sm uppercase tracking-[0.16em] text-bio-300"
              >
                Demo signup received
              </p>
            ) : (
              <form
                className="mt-8 max-w-md mx-auto flex gap-2"
                onSubmit={(e) => {
                  e.preventDefault()
                  setNewsletterStatus('submitted')
                }}
              >
                <label htmlFor="press-email" className="sr-only">Email address</label>
                <input
                  id="press-email"
                  type="email"
                  placeholder="reporter@outlet.com"
                  className="flex-1 rounded-full border border-white/10 bg-white/[0.03] px-5 py-3 text-sm text-mist-100 placeholder:text-mist-500 focus:outline-none focus:border-bio-500/60 transition-colors"
                />
                <Button type="submit" size="md">
                  Subscribe
                </Button>
              </form>
            )}
          </ScrollReveal>
        </div>
      </section>
    </div>
  )
}