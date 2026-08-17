import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion'
import { ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react'
import { NavLink, useLocation } from 'react-router-dom'
import Logo from './Logo'
import Button from './ui/Button'
import { cn } from '../lib/cn'
import { useActiveSection } from '../hooks/useActiveSection'

const MAIN_LINKS = [
  { label: 'Mission', href: '/#innovation' },
  { label: 'Technology', href: '/#technology' },
  { label: 'Capabilities', href: '/#capabilities' },
  { label: 'Impact', href: '/#impact' },
]

const NAV_LINKS = [
  { label: 'Team', href: '/team' },
  { label: 'Pipeline', href: '/pipeline' },
  { label: 'Newsroom', href: '/newsroom' },
  { label: 'Publications', href: '/publications' },
  { label: 'Careers', href: '/careers' },
  { label: 'Investors', href: '/investors' },
]

// The two top-level pages stay inline; the rest collapse into "More" so the
// bar fits comfortably at laptop widths (1024px+) without overflowing.
const PRIMARY_NAV = NAV_LINKS.slice(0, 2)
const SECONDARY_NAV = NAV_LINKS.slice(2)

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [moreOpen, setMoreOpen] = useState(false)
  const moreRef = useRef<HTMLLIElement>(null)
  const location = useLocation()
  const active = useActiveSection()

  const isHome = location.pathname === '/'

  // Page-wide scroll-progress bar
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  })

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  // Close the "More" dropdown on outside click / Escape
  useEffect(() => {
    if (!moreOpen) return
    const onPointer = (e: PointerEvent) => {
      if (moreRef.current && !moreRef.current.contains(e.target as Node)) setMoreOpen(false)
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMoreOpen(false)
    }
    document.addEventListener('pointerdown', onPointer)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onPointer)
      document.removeEventListener('keydown', onKey)
    }
  }, [moreOpen])

  const isMainLinkActive = (href: string) => {
    if (!isHome) return false
    const section = href.split('#')[1]
    return active === section
  }

  const closeMenus = () => {
    setOpen(false)
    setMoreOpen(false)
  }

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-500',
        scrolled
          ? 'border-b border-white/8 bg-ink-950/70 backdrop-blur-xl'
          : 'border-b border-transparent bg-transparent',
      )}
    >
      {/* Scroll progress bar */}
      <motion.div
        className="absolute left-0 right-0 top-0 h-0.5 origin-left bg-gradient-to-r from-bio-500 via-ion-500 to-helix-500"
        style={{ scaleX: progress }}
        aria-hidden="true"
      />
      <nav
        aria-label="Primary"
        className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8 lg:h-[4.5rem]"
      >
        <NavLink to="/" aria-label="Aurion Bio — home" className="rounded-lg" onClick={closeMenus}>
          <Logo />
        </NavLink>

        {/* Desktop links — home sections + primary pages + More dropdown */}
        <ul className="hidden items-center gap-1 lg:flex">
          {MAIN_LINKS.map((link) => {
            const isActive = isMainLinkActive(link.href)
            return (
              <li key={link.href}>
                <NavLink
                  to={link.href}
                  aria-current={isActive ? 'true' : undefined}
                  onClick={closeMenus}
                  className={cn(
                    'relative rounded-lg px-3 py-2 text-sm font-medium transition-colors duration-300',
                    isActive ? 'text-mist-50' : 'text-mist-400 hover:text-mist-100',
                  )}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute inset-x-3 -bottom-px h-px bg-bio-500"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                </NavLink>
              </li>
            )
          })}

          {PRIMARY_NAV.map((link) => {
            const isActive = location.pathname === link.href
            return (
              <li key={link.href}>
                <NavLink
                  to={link.href}
                  aria-current={isActive ? 'true' : undefined}
                  onClick={closeMenus}
                  className={cn(
                    'relative rounded-lg px-3 py-2 text-sm font-medium transition-colors duration-300',
                    isActive ? 'text-mist-50' : 'text-mist-400 hover:text-mist-100',
                  )}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute inset-x-3 -bottom-px h-px bg-bio-500"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                </NavLink>
              </li>
            )
          })}

          {/* More dropdown — secondary pages */}
          <li ref={moreRef} className="relative">
            <button
              type="button"
              onClick={() => setMoreOpen((v) => !v)}
              aria-expanded={moreOpen}
              aria-haspopup="true"
              className={cn(
                'flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium transition-colors duration-300',
                moreOpen || SECONDARY_NAV.some((l) => location.pathname === l.href)
                  ? 'text-mist-50'
                  : 'text-mist-400 hover:text-mist-100',
              )}
            >
              More
              <ChevronDown
                className={cn('h-3.5 w-3.5 transition-transform duration-300', moreOpen && 'rotate-180')}
                aria-hidden="true"
              />
            </button>
            <AnimatePresence>
              {moreOpen && (
                <motion.ul
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute right-0 top-full z-50 mt-2 min-w-[12rem] rounded-xl border border-white/10 bg-ink-900/95 p-1.5 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.9)] backdrop-blur-xl"
                >
                  {SECONDARY_NAV.map((link) => {
                    const isActive = location.pathname === link.href
                    return (
                      <li key={link.href}>
                        <NavLink
                          to={link.href}
                          aria-current={isActive ? 'true' : undefined}
                          onClick={closeMenus}
                          className={cn(
                            'block rounded-lg px-3 py-2 text-sm font-medium transition-colors duration-200',
                            isActive ? 'text-mist-50' : 'text-mist-400 hover:bg-white/5 hover:text-mist-100',
                          )}
                        >
                          {link.label}
                        </NavLink>
                      </li>
                    )
                  })}
                </motion.ul>
              )}
            </AnimatePresence>
          </li>
        </ul>

        <div className="hidden lg:block">
          <Button href="/contact" size="md">Start a collaboration</Button>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? 'Close menu' : 'Open menu'}
          className="grid h-10 w-10 place-items-center rounded-lg border border-white/10 bg-white/5 text-mist-100 lg:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 top-16 z-40 flex flex-col bg-ink-950/95 px-6 pb-10 pt-8 backdrop-blur-2xl lg:hidden"
          >
            <ul className="flex flex-col gap-1">
              {MAIN_LINKS.map((link, i) => (
                <motion.li
                  key={link.href}
                  initial={{ opacity: 0, x: -18 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.06 * i + 0.1, duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                >
                  <NavLink
                    to={link.href}
                    onClick={closeMenus}
                    className={cn(
                      'flex items-center justify-between rounded-xl px-4 py-4 font-display text-2xl font-semibold text-mist-100',
                      isMainLinkActive(link.href) && 'bg-white/5 text-bio-400',
                    )}
                  >
                    {link.label}
                    <ArrowUpRight className="h-5 w-5 text-mist-500" />
                  </NavLink>
                </motion.li>
              ))}
              {NAV_LINKS.map((link, i) => (
                <motion.li
                  key={link.href}
                  initial={{ opacity: 0, x: -18 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.06 * (i + MAIN_LINKS.length) + 0.1, duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                >
                  <NavLink
                    to={link.href}
                    onClick={closeMenus}
                    className={cn(
                      'flex items-center justify-between rounded-xl px-4 py-4 font-display text-2xl font-semibold text-mist-100',
                      location.pathname === link.href && 'bg-white/5 text-bio-400',
                    )}
                  >
                    {link.label}
                    <ArrowUpRight className="h-5 w-5 text-mist-500" />
                  </NavLink>
                </motion.li>
              ))}
            </ul>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.38, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="mt-auto"
            >
              <Button href="/contact" size="lg" icon className="w-full">
                Start a collaboration
              </Button>
              <p className="mt-4 text-center font-mono text-xs text-mist-500">
                hello@aurion.bio · partners@aurion.bio
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
