import { useRef, useState, useEffect, type ReactNode } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowDown, FlaskConical, Dna, Cpu } from 'lucide-react'
import { EASE } from '../lib/motion'
import Button from './ui/Button'
import Eyebrow from './ui/Eyebrow'
import ParticleField from './visual/ParticleField'
import { LazyDNAHelix3D, LazyNeuralNetworkViz } from './visual/Lazy3D'
import TextScramble from './ui/TextScramble'
import MagneticWrapper from './ui/MagneticWrapper'
import ParticleBurst from './ui/ParticleBurst'

function RevealLine({ children, delay }: { children: ReactNode; delay: number }) {
  return (
    <span className="block overflow-hidden pb-1">
      <motion.span
        className="block"
        initial={{ y: '112%' }}
        animate={{ y: 0 }}
        transition={{ duration: 0.95, delay, ease: EASE }}
      >
        {children}
      </motion.span>
    </span>
  )
}

function HeroStat({ value, label, delay }: { value: string; label: string; delay: number }) {
  return (
    <div>
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay, ease: EASE }}
        className="font-display text-2xl font-semibold text-mist-50 sm:text-3xl"
      >
        {value}
      </motion.div>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.7, delay: delay + 0.15 }}
        className="mt-1 font-mono text-[0.7rem] uppercase tracking-wider text-mist-500"
      >
        {label}
      </motion.div>
    </div>
  )
}

function FloatingChip({
  className,
  icon,
  children,
}: {
  className?: string
  icon: ReactNode
  children: ReactNode
}) {
  return (
    <div
      className={`pointer-events-none absolute z-10 flex items-center gap-2 rounded-full border border-white/10 bg-ink-900/70 px-3.5 py-2 font-mono text-[0.68rem] tracking-wide text-mist-200 backdrop-blur-md ${className ?? ''}`}
    >
      <span className="text-bio-400">{icon}</span>
      {children}
    </div>
  )
}

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null)
  const [show3D, setShow3D] = useState(false)

  useEffect(() => {
    // Defer 3D canvas mount to avoid blocking initial paint
    const t = setTimeout(() => setShow3D(true), 600)
    return () => clearTimeout(t)
  }, [])

  // Exit parallax as the hero scrolls away.
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })
  const contentY = useTransform(scrollYProgress, [0, 1], [0, -70])
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0])
  const visualY = useTransform(scrollYProgress, [0, 1], [0, 110])

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative flex min-h-svh items-center overflow-hidden pt-24 pb-16 sm:pt-28 lg:pt-32 lg:pb-20"
    >
      {/* Ambient particle network */}
      <ParticleField className="pointer-events-none absolute inset-0 opacity-70" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8">
        <motion.div
          style={{ y: contentY, opacity: contentOpacity }}
          className="grid items-center gap-14 lg:grid-cols-12 lg:gap-8"
        >
          {/* ---- Copy ---- */}
          <div className="lg:col-span-7 xl:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.05, ease: EASE }}
            >
              <Eyebrow>Synthetic biology platform · est. 2023</Eyebrow>
            </motion.div>

            <h1 className="mt-6 font-display text-[2.4rem] font-bold leading-[1.05] tracking-tight text-mist-50 sm:text-[3.2rem] md:text-5xl lg:text-[4rem] xl:text-[4.35rem]">
              <RevealLine delay={0.16}>
                <TextScramble text="Biology, " speed={0.03} delay={0.16} className="inline-block" />
                <span className="text-gradient">decoded.</span>
              </RevealLine>
              <RevealLine delay={0.28}>
                <TextScramble text="Medicine, " speed={0.03} delay={0.28} className="inline-block" />
                <span className="text-gradient">redefined.</span>
              </RevealLine>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.42, ease: EASE }}
              className="mt-5 max-w-xl text-base leading-relaxed text-mist-400 sm:text-lg"
            >
              Aurion engineers programmable cells, targeted therapeutics and the
              computational biology that writes them — from first base pair to
              bedside, in a fraction of the time.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.55, ease: EASE }}
              className="mt-7 flex flex-col sm:flex-row gap-3 w-full sm:w-auto"
            >
              <MagneticWrapper strength={0.4} radius={140} scaleOnHover>
                <Button href="#technology" size="lg" icon className="w-full sm:w-auto">
                  Explore the platform
                </Button>
              </MagneticWrapper>
              <MagneticWrapper strength={0.4} radius={140} scaleOnHover>
                <Button href="#contact" size="lg" variant="outline" className="w-full sm:w-auto">
                  Talk to our science
                </Button>
              </MagneticWrapper>
            </motion.div>

            {/* Particle burst canvas overlay on CTA area */}
            <ParticleBurst
              className="absolute bottom-0 left-0 w-full h-24 pointer-events-none -z-10"
              color={0x1fd3b0}
              count={40}
              radius={100}
              duration={1.2}
            />

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.8 }}
              className="mt-14 grid max-w-lg grid-cols-3 gap-6 border-t border-white/10 pt-8"
            >
              <HeroStat value="48M+" label="simulated base pairs" delay={0.85} />
              <HeroStat value="127+" label="design iterations" delay={0.95} />
              <HeroStat value="40+" label="research programs" delay={1.05} />
            </motion.div>
          </div>

          {/* ---- Visual ---- */}
          <div className="relative lg:col-span-5 xl:col-span-6">
            <motion.div
              style={{ y: visualY }}
              className="relative [perspective:1200px]"
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.1, delay: 0.5, ease: EASE }}
            >
              {/* Rotating signal ring */}
              <div
                aria-hidden="true"
                className="absolute left-1/2 top-1/2 -z-10 h-[115%] w-[115%] max-w-[100vw] max-h-[100vh] -translate-x-1/2 -translate-y-1/2 animate-spin-slow rounded-full border border-dashed border-white/8"
              />

              {/* Desktop: full 3D DNA panel (Three.js handles interaction) */}
              <motion.div
                className="relative hidden h-[30rem] overflow-hidden rounded-3xl border border-white/10 bg-ink-900/50 shadow-[0_40px_120px_-40px_rgba(0,0,0,0.9)] backdrop-blur-xl sm:h-[32rem] lg:block xl:h-[36rem]"
              >
                {/* HUD header */}
                <div className="absolute inset-x-0 top-0 z-10 flex items-center justify-between border-b border-white/8 bg-ink-950/40 px-5 py-3">
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="h-2.5 w-2.5 rounded-full bg-rose-500/70" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
                    <span className="h-2.5 w-2.5 rounded-full bg-bio-500/70" />
                  </div>
                  <span className="font-mono text-[0.68rem] tracking-[0.22em] text-mist-400">
                    aurion::sequencer · <span className="text-bio-400">live</span>
                  </span>
                </div>

                {show3D && (
                <div className="absolute inset-0 p-2 pt-14">
                  <LazyDNAHelix3D className="h-full w-full" ariaLabel="Animated DNA double helix being synthesized" />
                </div>
              )}

              {/* Scan line */}
              <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-16 animate-scan bg-gradient-to-b from-bio-500/0 via-bio-500/10 to-bio-500/0" />

              {/* Corner ticks */}
              <div aria-hidden="true" className="pointer-events-none absolute left-4 top-14 h-6 w-6 border-l-2 border-t-2 border-bio-500/50" />
              <div aria-hidden="true" className="pointer-events-none absolute right-4 top-14 h-6 w-6 border-r-2 border-t-2 border-bio-500/50" />

              <FloatingChip className="left-6 top-24" icon={<Dna className="h-3.5 w-3.5" />}>
                base call · demo
              </FloatingChip>
              <FloatingChip className="right-6 top-1/2" icon={<FlaskConical className="h-3.5 w-3.5" />}>
                model confidence (demo)
              </FloatingChip>
              <FloatingChip className="bottom-24 left-1/2 -translate-x-1/2" icon={<Cpu className="h-3.5 w-3.5" />}>
                bio-compute · simulated
              </FloatingChip>
              </motion.div>

              {/* Secondary AI model visualization panel */}
              <motion.div
                className="relative mt-5 h-[14rem] overflow-hidden rounded-2xl border border-white/10 bg-ink-900/50 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.9)] backdrop-blur-xl lg:block"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.7, ease: EASE }}
              >
                <div className="absolute inset-x-0 top-0 z-10 flex items-center justify-between border-b border-white/8 bg-ink-950/40 px-4 py-2.5">
                  <span className="font-mono text-[0.62rem] tracking-[0.22em] text-mist-400">
                    aurion::model · <span className="text-helix-400">inferring</span>
                  </span>
                  <span className="h-1.5 w-1.5 animate-pulse-dot rounded-full bg-helix-500" aria-hidden="true" />
                </div>
                {show3D && (
                  <div className="absolute inset-0 pt-10">
                    <LazyNeuralNetworkViz className="h-full w-full" color="#9682ff" density={0.35} />
                  </div>
                )}
              </motion.div>

              {/* Mobile / tablet: condensed DNA panel (no pointer tilt) */}
              <div className="relative h-[22rem] overflow-hidden rounded-3xl border border-white/10 bg-ink-900/50 shadow-[0_40px_120px_-40px_rgba(0,0,0,0.9)] backdrop-blur-xl sm:h-[26rem] lg:hidden">
                <div className="absolute inset-x-0 top-0 z-10 flex items-center justify-between border-b border-white/8 bg-ink-950/40 px-5 py-3">
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="h-2.5 w-2.5 rounded-full bg-rose-500/70" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
                    <span className="h-2.5 w-2.5 rounded-full bg-bio-500/70" />
                  </div>
                  <span className="font-mono text-[0.68rem] tracking-[0.22em] text-mist-400">
                    aurion::sequencer · <span className="text-bio-400">live</span>
                  </span>
                </div>
                {show3D && (
                  <div className="absolute inset-0 p-2 pt-14">
                    <LazyDNAHelix3D className="h-full w-full" ariaLabel="Animated DNA double helix being synthesized" />
                  </div>
                )}
                <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-16 animate-scan bg-gradient-to-b from-bio-500/0 via-bio-500/10 to-bio-500/0" />
                <div aria-hidden="true" className="pointer-events-none absolute left-4 top-14 h-6 w-6 border-l-2 border-t-2 border-bio-500/50" />
                <div aria-hidden="true" className="pointer-events-none absolute right-4 top-14 h-6 w-6 border-r-2 border-t-2 border-bio-500/50" />
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.a
        href="#innovation"
        aria-label="Scroll to the mission section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 1 }}
        className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-mist-500 transition-colors hover:text-bio-400 md:flex"
      >
        <span className="font-mono text-[0.65rem] uppercase tracking-[0.3em]">Scroll</span>
        <motion.span
          animate={{ y: [0, 7, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ArrowDown className="h-4 w-4" />
        </motion.span>
      </motion.a>
    </section>
  )
}
