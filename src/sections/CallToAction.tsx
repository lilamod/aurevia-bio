import { useState } from 'react'
import { MapPin, Building2, Clock3 } from 'lucide-react'
import Button from '../components/ui/Button'
import Eyebrow from '../components/ui/Eyebrow'
import MagneticWrapper from '../components/ui/MagneticWrapper'
import ParticleBurst from '../components/ui/ParticleBurst'

export default function CallToAction() {
  const [burstTrigger, setBurstTrigger] = useState(0)

  return (
    <section id="contact" aria-labelledby="contact-heading" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div
          className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-ink-900/70 px-6 py-16 text-center backdrop-blur-xl sm:px-12 sm:py-20 lg:px-20 lg:py-24"
          role="region"
          aria-label="Contact"
          onClick={() => setBurstTrigger((t) => t + 1)}
        >
          {/* Particle burst overlay */}
          <ParticleBurst
            trigger={burstTrigger}
            className="pointer-events-none absolute inset-0 h-full w-full"
            color={0x1fd3b0}
            count={80}
            radius={200}
            duration={1.8}
          />

          {/* Ambient glows */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-44 left-1/2 h-80 w-[130%] -translate-x-1/2 rounded-full bg-bio-500/15 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-44 -right-24 h-80 w-80 rounded-full bg-helix-500/15 blur-3xl"
          />
          {/* Rotating orbital */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 animate-spin-slow rounded-full border border-dashed border-bio-500/20"
          />
          <div aria-hidden="true" className="pointer-events-none absolute right-1 top-1 h-8 w-8 animate-pulse-dot rounded-full bg-bio-500/40 blur-lg" />

          <div className="relative mx-auto max-w-3xl">
            <div style={{ animationDelay: '0.1s' }} className="animate-float-slow">
              <Eyebrow className="justify-center">Start a collaboration</Eyebrow>
            </div>

            <h2
              id="contact-heading"
              className="mt-6 font-display text-3xl font-bold leading-[1.08] tracking-tight text-mist-50 sm:text-5xl"
            >
              Your breakthrough deserves{' '}
              <span className="text-gradient">better infrastructure.</span>
            </h2>

            <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-mist-400 sm:text-lg">
              Tell us what you're building. Within 48 hours you'll receive a scoped
              program, a timeline and a named principal investigator.
            </p>

            <div className="mx-auto mt-10 flex w-full flex-col items-center gap-3 sm:flex-row sm:justify-center sm:gap-4">
              <MagneticWrapper strength={0.4} radius={140} scaleOnHover>
                <Button href="mailto:hello@aurion.bio" size="lg" icon className="w-full sm:w-auto">
                  hello@aurion.bio
                </Button>
              </MagneticWrapper>
              <MagneticWrapper strength={0.4} radius={140} scaleOnHover>
                <Button href="mailto:partners@aurion.bio" size="lg" variant="outline" className="w-full sm:w-auto">
                  Explore partnerships
                </Button>
              </MagneticWrapper>
            </div>

            <div className="mx-auto mt-12 grid max-w-2xl grid-cols-1 gap-4 border-t border-white/8 pt-8 sm:grid-cols-3">
              {[
                { icon: MapPin, label: 'HQ · Demo location' },
                { icon: Building2, label: 'Labs · Demo location' },
                { icon: Clock3, label: 'Respond in 48h' },
              ].map(({ icon: Icon, label }) => (
                <span
                  key={label}
                  className="flex items-center justify-center gap-2 font-mono text-[0.68rem] uppercase tracking-widest text-mist-500"
                >
                  <Icon className="h-4 w-4 text-bio-400" aria-hidden="true" />
                  {label}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}