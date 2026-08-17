import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Building2, CheckCircle, Globe, Loader2, Mail, MapPin, Phone, X } from 'lucide-react'
import ScrollReveal from '../components/ui/ScrollReveal'
import SectionHeading from '../components/ui/SectionHeading'
import Button from '../components/ui/Button'
import { cn } from '../lib/cn'

const CONTACT_REASONS = [
  { value: 'partnership', label: 'Partnership / BD', icon: Building2, desc: 'Co-development, platform licensing, strategic alliances' },
  { value: 'investor', label: 'Investor Relations', icon: Globe, desc: 'Quarterly updates, fact sheets, investor inquiries' },
  { value: 'press', label: 'Press / Media', icon: Globe, desc: 'Interviews, media assets, press inquiries' },
  { value: 'careers', label: 'Careers / Recruiting', icon: Globe, desc: 'Role inquiries, referrals, recruiting partnerships' },
  { value: 'clinical', label: 'Clinical Trials', icon: Globe, desc: 'Patient referrals, site inquiries, trial participation' },
  { value: 'scientific', label: 'Scientific Collaboration', icon: Globe, desc: 'Academic partnerships, reagent sharing, joint publications' },
  { value: 'general', label: 'General Inquiry', icon: Globe, desc: 'Anything else — we\'ll route it to the right team' },
]

const OFFICES = [
  { city: 'San Francisco', role: 'Headquarters', address: 'Mission Bay Campus\n185 Berry St, Suite 4800\nSan Francisco, CA 94107', phone: '+1 (415) 555-0199', timezone: 'PST/PDT' },
  { city: 'Copenhagen', role: 'Laboratories & Engineering', address: 'Tuborg Havnevej 18\n2900 Hellerup\nDenmark', phone: '+45 33 55 01 99', timezone: 'CET/CEST' },
]

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    organization: '',
    reason: 'partnership',
    message: '',
  })
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')
  const [errors, setErrors] = useState<Record<string, string>>({})

  const validate = () => {
    const newErrors: Record<string, string> = {}
    if (!formData.name.trim()) newErrors.name = 'Name is required'
    if (!formData.email.trim()) newErrors.email = 'Email is required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = 'Invalid email format'
    if (!formData.message.trim()) newErrors.message = 'Message is required'
    else if (formData.message.trim().length < 20) newErrors.message = 'Please provide more detail (20+ characters)'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return
    setStatus('submitting')
    try {
      // Simulate API call
      await new Promise((r) => setTimeout(r, 1200))
      setStatus('success')
      setFormData({ name: '', email: '', organization: '', reason: 'partnership', message: '' })
    } catch {
      setStatus('error')
    }
  }

  const getReason = (val: string) => CONTACT_REASONS.find(r => r.value === val) || CONTACT_REASONS[0]

  return (
    <div className="relative">
      {/* Hero */}
      <section aria-labelledby="contact-hero-heading" className="relative min-h-[60vh] flex items-center justify-center px-5 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-7xl w-full text-center">
          <ScrollReveal distance={30} delay={0.1}>
            <span className="eyebrow">Contact</span>
          </ScrollReveal>
          <ScrollReveal distance={30} delay={0.2}>
            <h1 id="contact-hero-heading" className="mt-4 font-display text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-mist-50">
              Start a conversation
            </h1>
          </ScrollReveal>
          <ScrollReveal distance={30} delay={0.3}>
            <p className="mt-6 max-w-2xl mx-auto text-lg sm:text-xl text-mist-400 leading-relaxed">
              We read every message. Seriously. Pick a category below or email us directly — we respond within 48 hours.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Contact reasons quick links */}
      <section className="relative py-12 px-5 sm:px-8 lg:px-12 border-y border-white/5">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-wrap justify-center gap-2 sm:gap-4" role="group" aria-label="Contact categories">
            {CONTACT_REASONS.map((reason, i) => (
              <ScrollReveal key={reason.value} delay={i * 0.05} variant="scaleIn">
                <button
                  type="button"
                  onClick={() => {
                    document.getElementById('contact-form')?.scrollIntoView({ behavior: 'smooth' })
                    setFormData(prev => ({ ...prev, reason: reason.value }))
                  }}
                  className={cn(
                    'flex items-center gap-2 px-3 py-2.5 sm:px-4 sm:py-3 rounded-xl border transition-all duration-300',
                    formData.reason === reason.value
                      ? 'border-bio-500/40 bg-bio-500/10 text-bio-300'
                      : 'border-white/10 bg-white/[0.02] text-mist-300 hover:border-white/20 hover:bg-white/[0.04]',
                  )}
                >
                  <reason.icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span className="font-mono text-[0.65rem] sm:text-xs uppercase tracking-[0.15em]">{reason.label}</span>
                </button>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Form + Offices side by side */}
      <section id="contact-form" aria-labelledby="form-heading" className="relative py-16 lg:py-24 px-5 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 lg:grid-cols-3">
            {/* Form */}
            <div className="lg:col-span-2">
              <ScrollReveal distance={20}>
                <SectionHeading
                  id="form-heading"
                  eyebrow="Get in Touch"
                  title="Send us a message"
                  description="The right person will see this within hours. No ticket system. No auto-reply bots."
                  align="left"
                />
              </ScrollReveal>

              <form onSubmit={handleSubmit} className="mt-10 space-y-6" noValidate>
                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className="block font-mono text-xs uppercase tracking-[0.2em] text-mist-500 mb-2">
                      Name
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                      className={cn(
                        'w-full rounded-lg border bg-white/[0.03] px-4 py-3 text-sm text-mist-100 placeholder:text-mist-500 focus:outline-none transition-colors',
                        errors.name ? 'border-red-500/50 focus:border-red-500' : 'border-white/10 focus:border-bio-500/60'
                      )}
                      placeholder="Dr. Jane Smith"
                      aria-invalid={errors.name ? 'true' : 'false'}
                      aria-describedby={errors.name ? 'name-error' : undefined}
                      disabled={status === 'submitting'}
                    />
                    {errors.name && (
                      <p id="name-error" className="mt-1.5 text-sm text-red-400" role="alert">{errors.name}</p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="email" className="block font-mono text-xs uppercase tracking-[0.2em] text-mist-500 mb-2">
                      Email
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                      className={cn(
                        'w-full rounded-lg border bg-white/[0.03] px-4 py-3 text-sm text-mist-100 placeholder:text-mist-500 focus:outline-none transition-colors',
                        errors.email ? 'border-red-500/50 focus:border-red-500' : 'border-white/10 focus:border-bio-500/60'
                      )}
                      placeholder="jane.smith@institution.edu"
                      aria-invalid={errors.email ? 'true' : 'false'}
                      aria-describedby={errors.email ? 'email-error' : undefined}
                      disabled={status === 'submitting'}
                    />
                    {errors.email && (
                      <p id="email-error" className="mt-1.5 text-sm text-red-400" role="alert">{errors.email}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor="organization" className="block font-mono text-xs uppercase tracking-[0.2em] text-mist-500 mb-2">
                    Organization (optional)
                  </label>
                  <input
                    id="organization"
                    name="organization"
                    type="text"
                    value={formData.organization}
                    onChange={(e) => setFormData(prev => ({ ...prev, organization: e.target.value }))}
                    className="w-full rounded-lg border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-mist-100 placeholder:text-mist-500 focus:outline-none focus:border-bio-500/60 transition-colors"
                    placeholder="Broad Institute / Novartis / a16z / Your Lab"
                    disabled={status === 'submitting'}
                  />
                </div>

                <div>
                  <label htmlFor="reason" className="block font-mono text-xs uppercase tracking-[0.2em] text-mist-500 mb-2">
                    Reason for contact
                  </label>
                  <select
                    id="reason"
                    name="reason"
                    value={formData.reason}
                    onChange={(e) => setFormData(prev => ({ ...prev, reason: e.target.value }))}
                    className="w-full rounded-lg border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-mist-100 focus:outline-none focus:border-bio-500/60 transition-colors appearance-none cursor-pointer"
                    disabled={status === 'submitting'}
                  >
                    {CONTACT_REASONS.map((r) => (
                      <option key={r.value} value={r.value}>{r.label}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block font-mono text-xs uppercase tracking-[0.2em] text-mist-500 mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={(e) => setFormData(prev => ({ ...prev, message: e.target.value }))}
                    rows={6}
                    className={cn(
                      'w-full rounded-lg border bg-white/[0.03] px-4 py-3 text-sm text-mist-100 placeholder:text-mist-500 focus:outline-none transition-colors resize-y min-h-[120px]',
                      errors.message ? 'border-red-500/50 focus:border-red-500' : 'border-white/10 focus:border-bio-500/60'
                    )}
                    placeholder="Describe your inquiry in detail. The more context, the faster we can route to the right person."
                    aria-invalid={errors.message ? 'true' : 'false'}
                    aria-describedby={errors.message ? 'message-error' : 'message-hint'}
                    disabled={status === 'submitting'}
                  />
                  {errors.message && (
                    <p id="message-error" className="mt-1.5 text-sm text-red-400" role="alert">{errors.message}</p>
                  )}
                  {!errors.message && (
                    <p id="message-hint" className="mt-1.5 text-xs text-mist-500">Minimum 20 characters. Be specific — it helps us respond faster.</p>
                  )}
                </div>

                <div className="flex items-center justify-between pt-4">
                  <Button type="submit" size="lg" icon disabled={status === 'submitting'}>
                    {status === 'submitting' && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
                    {status === 'success' ? 'Sent!' : 'Send message'}
                    {status !== 'submitting' && status !== 'success' && <ArrowRight className="h-4 w-4" aria-hidden="true" />}
                  </Button>
                  {status === 'success' && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="flex items-center gap-2 text-sm text-emerald-400"
                      role="status"
                      aria-live="polite"
                    >
                      <CheckCircle className="h-5 w-5" aria-hidden="true" />
                      Message sent. We'll reply within 48 hours.
                    </motion.div>
                  )}
                  {status === 'error' && (
                    <motion.div
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="flex items-center gap-2 text-sm text-red-400"
                      role="alert"
                      aria-live="assertive"
                    >
                      <X className="h-5 w-5" aria-hidden="true" />
                      Something went wrong. Try emailing hello@aurion.bio directly.
                    </motion.div>
                  )}
                </div>
              </form>
            </div>

            {/* Offices + Direct emails */}
            <div className="lg:col-span-1">
              <ScrollReveal distance={20} delay={0.1}>
                <SectionHeading
                  id="offices-heading"
                  eyebrow="Locations"
                  title="Where to find us"
                  description="Two hubs. One team. We move between them weekly."
                  align="left"
                />
              </ScrollReveal>

              <div className="mt-10 space-y-8">
                {OFFICES.map((office, i) => (
                  <ScrollReveal key={office.city} delay={i * 0.1 + 0.1} distance={15} variant="fadeUp">
                    <div className="p-6 rounded-2xl border border-white/8 bg-white/[0.02]">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="grid h-10 w-10 place-items-center rounded-xl bg-bio-500/20 text-bio-400">
                          <MapPin className="h-5 w-5" aria-hidden="true" />
                        </div>
                        <div>
                          <h3 className="font-display text-lg font-semibold text-mist-50">{office.city}</h3>
                          <p className="font-mono text-xs uppercase tracking-[0.15em] text-bio-400">{office.role}</p>
                        </div>
                      </div>
                      <address className="not-italic text-sm text-mist-400 leading-relaxed mb-4">{office.address}</address>
                      <div className="flex items-center gap-2 text-sm text-mist-400">
                        <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <a href={`tel:${office.phone.replace(/\s/g, '')}`} className="hover:text-mist-200 transition-colors">{office.phone}</a>
                        <span className="text-white/10">·</span>
                        <span className="font-mono text-xs text-mist-500">{office.timezone}</span>
                      </div>
                    </div>
                  </ScrollReveal>
                ))}
              </div>

              <ScrollReveal delay={0.3} distance={20}>
                <div className="mt-10 pt-8 border-t border-white/8">
                  <SectionHeading
                    id="direct-email-heading"
                    eyebrow="Direct Email"
                    title="Or email us directly"
                    description="We route manually. No auto-responders."
                    align="left"
                  />

                  <div className="mt-6 space-y-3">
                    {[
                      { label: 'General', email: 'hello@aurion.bio', icon: Mail },
                      { label: 'Partnerships', email: 'partners@aurion.bio', icon: Building2 },
                      { label: 'Investors', email: 'investors@aurion.bio', icon: Globe },
                      { label: 'Press', email: 'press@aurion.bio', icon: Globe },
                      { label: 'Careers', email: 'careers@aurion.bio', icon: Globe },
                      { label: 'Clinical', email: 'clinical@aurion.bio', icon: Globe },
                    ].map((item, i) => (
                      <ScrollReveal key={item.email} delay={i * 0.05} variant="fadeUp">
                        <a
                          href={`mailto:${item.email}`}
                          className="flex items-center gap-3 p-3 rounded-xl border border-white/8 bg-white/[0.02] hover:border-bio-500/30 hover:bg-white/[0.04] transition-all duration-300"
                        >
                          <item.icon className="h-5 w-5 text-mist-400 shrink-0" aria-hidden="true" />
                          <div className="flex-1 min-w-0">
                            <p className="font-mono text-xs uppercase tracking-[0.15em] text-mist-500">{item.label}</p>
                            <p className="text-sm text-mist-300 truncate">{item.email}</p>
                          </div>
                          <ArrowRight className="h-4 w-4 text-mist-500" aria-hidden="true" />
                        </a>
                      </ScrollReveal>
                    ))}
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* Selected reason detail */}
      <section aria-labelledby="reason-detail-heading" className="relative py-16 lg:py-24 px-5 sm:px-8 lg:px-12 bg-white/[0.02]">
        <div className="mx-auto max-w-3xl">
          <ScrollReveal>
            <SectionHeading
              id="reason-detail-heading"
              eyebrow={getReason(formData.reason).label}
              title="What happens next"
              description={getReason(formData.reason).desc}
              align="center"
            />
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <div className="mt-10 grid gap-6 md:grid-cols-3 text-center">
              {[
                { icon: Mail, title: 'Received', desc: 'Lands in shared inbox instantly' },
                { icon: ArrowRight, title: 'Triaged', desc: 'Routed to right person in <4 hours' },
                { icon: CheckCircle, title: 'Responded', desc: 'Substantive reply within 48 hours' },
              ].map((step) => (
                <div key={step.title} className="p-5 rounded-2xl border border-white/8 bg-white/[0.02]">
                  <div className="grid h-12 w-12 place-items-center mx-auto rounded-xl bg-bio-500/20 text-bio-400 mb-4">
                    <step.icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-lg font-semibold text-mist-50">{step.title}</h3>
                  <p className="mt-1 text-sm text-mist-400">{step.desc}</p>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  )
}