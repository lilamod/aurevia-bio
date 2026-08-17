import { ArrowRight, Mail, Globe } from 'lucide-react'
import { Link } from 'react-router-dom'
import Logo from './Logo'

const COLUMNS = [
  {
    heading: 'Platform',
    links: [
      { label: 'Technology', href: '/#technology' },
      { label: 'Capabilities', href: '/#capabilities' },
      { label: 'Impact', href: '/#impact' },
      { label: 'Our Mission', href: '/#innovation' },
    ],
  },
  {
    heading: 'Company',
    links: [
      { label: 'Team & Leadership', href: '/team' },
      { label: 'Pipeline', href: '/pipeline' },
      { label: 'Newsroom', href: '/newsroom' },
      { label: 'Careers', href: '/careers' },
      { label: 'Contact', href: '/contact' },
    ],
  },
  {
    heading: 'Research',
    links: [
      { label: 'Publications', href: '/publications' },
      { label: 'Investors', href: '/investors' },
      { label: 'Press Kit', href: '/newsroom' },
      { label: 'Open Science', href: '/publications' },
    ],
  },
]

const SOCIALS = [
  { icon: Mail, label: 'Email', href: 'mailto:hello@aurion.bio' },
  { icon: Globe, label: 'Website', href: '/' },
]

const LEGAL_LINKS = [
  { label: 'Privacy Policy', href: '/legal#privacy' },
  { label: 'Terms of Service', href: '/legal#terms' },
  { label: 'Human Subjects', href: '/legal#human-subjects' },
  { label: 'Patents & IP', href: '/legal#patents' },
  { label: 'Cookie Policy', href: '/legal#cookies' },
]

export default function Footer() {
  return (
    <footer aria-label="Footer" className="relative border-t border-white/8 py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand */}
          <div className="lg:col-span-5">
            <Link to="/" aria-label="Aurion Bio — home" className="rounded-lg inline-block">
              <Logo />
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-mist-400">
              Engineering the molecules of tomorrow from first base pair to bedside —
              with the discipline of a pharma and the speed of a software team.
            </p>
            <div className="mt-6 flex items-center gap-2">
              {SOCIALS.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="grid h-9 w-9 place-items-center rounded-full border border-white/10 text-mist-400 transition-all duration-300 hover:border-bio-500/50 hover:text-bio-300"
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div className="grid gap-10 sm:grid-cols-3 lg:col-span-6 lg:col-start-7">
            {COLUMNS.map((col) => (
              <nav key={col.heading} aria-label={`Footer — ${col.heading}`}>
                <h3 className="font-mono text-[0.65rem] uppercase tracking-[0.24em] text-mist-500">
                  {col.heading}
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        to={link.href}
                        className="text-sm text-mist-300 transition-colors hover:text-bio-300"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        {/* Legal row */}
        <div className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-white/8 pt-8">
          <p className="font-mono text-xs text-mist-500">Legal:</p>
          {LEGAL_LINKS.map((link) => (
            <Link
              key={link.label}
              to={link.href}
              className="font-mono text-xs text-mist-500 transition-colors hover:text-mist-300"
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mt-8 flex flex-col items-center justify-between gap-6 border-t border-white/8 pt-8 sm:flex-row">
          <p className="font-mono text-xs text-mist-500">
            © 2026 Aurion Bio. All rights reserved.
          </p>
          <div className="flex items-center gap-3">
            <Link
              to="/contact"
              className="group inline-flex items-center gap-1.5 font-mono text-xs text-mist-500 transition-colors hover:text-bio-300"
            >
              <span>hello@aurion.bio</span>
              <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </Link>
          </div>
          <p className="font-mono text-xs text-mist-500">built for the next billion genomes</p>
        </div>
      </div>
    </footer>
  )
}