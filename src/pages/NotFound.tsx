import { ArrowLeft, Search, Home } from 'lucide-react'
import { motion } from 'framer-motion'
import ScrollReveal from '../components/ui/ScrollReveal'
import Button from '../components/ui/Button'
import { NavLink, useLocation } from 'react-router-dom'

export default function NotFound() {
  const location = useLocation()

  return (
    <div className="relative min-h-[70vh] flex items-center justify-center px-5 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl w-full text-center">
        <ScrollReveal distance={30} delay={0.1}>
          <span className="eyebrow">404</span>
        </ScrollReveal>
        <ScrollReveal distance={30} delay={0.2}>
          <h1 className="mt-4 font-display text-5xl sm:text-7xl lg:text-9xl font-bold tracking-tight text-mist-50">
            4<span className="relative inline-block">
              <span className="relative z-10">0</span>
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-bio-500 to-helix-500 rounded-full blur-[20px] opacity-30"
                animate={{ scale: [1, 1.3, 1] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                aria-hidden="true"
              />
            </span>4
          </h1>
        </ScrollReveal>
        <ScrollReveal distance={30} delay={0.3}>
          <p className="mt-6 text-xl sm:text-2xl text-mist-400 leading-relaxed max-w-xl mx-auto">
            That page doesn't exist. Or it moved. Or we haven't built it yet.
          </p>
        </ScrollReveal>
        <ScrollReveal distance={30} delay={0.4}>
          <div className="mt-10 flex items-center justify-center gap-4">
            <NavLink to="/" onClick={() => window.scrollTo(0, 0)}>
              <Button size="lg" icon>
                <Home className="h-4 w-4" aria-hidden="true" />
                Back to home
              </Button>
            </NavLink>
            <Button variant="outline" size="lg" onClick={() => window.history.back()}>
              <ArrowLeft className="h-4 w-4 mr-2" aria-hidden="true" />
              Go back
            </Button>
          </div>
        </ScrollReveal>

        <ScrollReveal distance={30} delay={0.5}>
          <div className="mt-16">
            <p className="font-mono text-xs text-mist-500 mb-4">Try one of these instead:</p>
            <div className="flex flex-wrap justify-center gap-3">
              {[
                { path: '/', label: 'Home' },
                { path: '/team', label: 'Our Team' },
                { path: '/newsroom', label: 'Newsroom' },
                { path: '/publications', label: 'Publications' },
                { path: '/pipeline', label: 'Pipeline' },
                { path: '/careers', label: 'Careers' },
                { path: '/investors', label: 'Investors' },
                { path: '/contact', label: 'Contact' },
                { path: '/legal', label: 'Legal' },
              ].map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className="px-3 py-1.5 rounded-full border border-white/10 bg-white/[0.02] font-mono text-xs uppercase tracking-[0.15em] text-mist-400 hover:text-mist-100 hover:border-white/20 hover:bg-white/[0.04] transition-all"
                >
                  {item.label}
                </NavLink>
              ))}
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal distance={30} delay={0.6}>
          <div className="mt-16">
            <p className="font-mono text-xs text-mist-500 mb-4">Or search:</p>
            <form
              action="https://www.google.com/search"
              method="GET"
              className="inline-flex gap-2"
              target="_blank"
              rel="noopener noreferrer"
            >
              <input
                type="hidden"
                name="as_sitesearch"
                value="aurion.bio"
              />
              <input
                type="search"
                name="q"
                placeholder="Search Aurion Bio…"
                className="rounded-lg border border-white/10 bg-white/[0.03] px-4 py-2.5 text-sm text-mist-100 placeholder:text-mist-500 focus:outline-none focus:border-bio-500/60 w-64"
                autoComplete="off"
              />
              <Button type="submit" size="md" variant="outline" icon>
                <Search className="h-4 w-4" aria-hidden="true" />
                Search
              </Button>
            </form>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.7}>
          <div className="mt-16 pt-8 border-t border-white/8">
            <p className="font-mono text-xs text-mist-500">
              Path: <code className="text-mist-300">{location.pathname}</code>
            </p>
            <p className="mt-1 font-mono text-xs text-mist-500">
              Built for the next billion genomes
            </p>
          </div>
        </ScrollReveal>
      </div>
    </div>
  )
}