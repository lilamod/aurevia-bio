import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ChevronDown, FileText, Shield, Scale } from 'lucide-react'
import ScrollReveal from '../components/ui/ScrollReveal'
import SectionHeading from '../components/ui/SectionHeading'

const LEGAL_DOCS = [
  {
    id: 'privacy',
    title: 'Privacy Policy',
    icon: Shield,
    lastUpdated: 'August 1, 2026',
    version: '2.1',
    sections: [
      { heading: '1. Data We Collect', content: `We collect information you provide directly: name, email, organization, and message content when you contact us. We also collect technical data: IP address, browser type, pages visited, and interaction patterns via privacy-respecting analytics (no third-party trackers). We do not sell personal data.` },
      { heading: '2. How We Use Your Data', content: `To respond to your inquiries, route messages to the right team, improve our website, comply with legal obligations, and protect our rights. We never use your data for marketing unless you explicitly opt in (e.g., newsletter).` },
      { heading: '3. Data Sharing', content: `We share data only: (a) with your consent, (b) with service providers who process data on our behalf (hosting, email, analytics) under strict DPAs, (c) when required by law, (d) in connection with a merger/acquisition (with notice).` },
      { heading: '4. Your Rights', content: `Under GDPR/CCPA: access, rectify, erase, restrict, port, and object to processing. Email privacy@aurion.bio. We respond within 30 days. You can unsubscribe from emails anytime via link in footer.` },
      { heading: '5. Data Retention', content: `Contact form data: 2 years after last interaction. Analytics: 14 months. Newsletter: until unsubscribe. Legal holds override retention schedules.` },
      { heading: '6. International Transfers', content: `If we process data across regions, we apply appropriate safeguards such as Standard Contractual Clauses where needed. (Illustrative — this is a demo site.)` },
      { heading: '7. Security', content: `We describe encryption in transit and at rest, regular testing, and an incident-response plan as our target posture. This demo site does not assert any active certification.` },
      { heading: '8. Children', content: `Our site is not directed at children under 16. We do not knowingly collect children's data. Contact us if you believe we have.` },
      { heading: '9. Changes', content: `We'll post updates here with revised date. Material changes notified via email (if we have it) or prominent site notice.` },
      { heading: '10. Contact', content: `Data Protection contact: dpo@aurion.bio. (Illustrative — this is a demo site with no real EU entity.)` },
    ],
  },
  {
    id: 'terms',
    title: 'Terms of Service',
    icon: FileText,
    lastUpdated: 'August 1, 2026',
    version: '1.3',
    sections: [
      { heading: '1. Acceptance', content: `By accessing aurion.bio, you agree to these terms. If you disagree, do not use the site.` },
      { heading: '2. Use License', content: `We grant you a limited, revocable, non-exclusive license to access and use the site for personal, non-commercial purposes. No scraping, reverse engineering, or automated access without permission.` },
      { heading: '3. Intellectual Property', content: `All content, trademarks, logos, code, and designs are Aurion Bio property or licensed. "Aurion Bio", the helix logo, and "Biology, decoded. Medicine, redefined." are registered trademarks. No license granted by implication.` },
      { heading: '4. User Content', content: `You retain ownership of content you submit (forms, emails). By submitting, you grant us a worldwide, royalty-free license to use, reproduce, and display it solely to operate our business.` },
      { heading: '5. Disclaimers', content: `THE SITE IS PROVIDED "AS IS" WITHOUT WARRANTIES OF ANY KIND. WE DISCLAIM ALL WARRANTIES, EXPRESS OR IMPLIED, INCLUDING MERCHANTABILITY, FITNESS FOR PURPOSE, AND NON-INFRINGEMENT. MEDICAL INFO ON THIS SITE IS NOT MEDICAL ADVICE.` },
      { heading: '6. Limitation of Liability', content: `TO THE MAXIMUM EXTENT PERMITTED BY LAW, AURION BIO SHALL NOT BE LIABLE FOR INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES, OR LOSS OF PROFITS, DATA, OR GOODWILL. TOTAL LIABILITY CAPPED AT $100.` },
      { heading: '7. Indemnification', content: `You agree to indemnify and hold harmless Aurion Bio from claims arising from your use of the site, violation of these terms, or infringement of any IP right.` },
      { heading: '8. Governing Law', content: `These terms governed by Delaware law, USA. Exclusive jurisdiction: state/federal courts in San Francisco County, California.` },
      { heading: '9. Changes', content: `We may modify terms anytime. Updated version posted here with effective date. Continued use = acceptance.` },
      { heading: '10. Contact', content: `Questions: legal@aurion.bio` },
    ],
  },
  {
    id: 'human-subjects',
    title: 'Human Subjects Protections (illustrative)',
    icon: Scale,
    lastUpdated: 'August 1, 2026',
    version: '1.0',
    sections: [
      { heading: 'Purpose', content: `This page illustrates the kind of human-subjects protections a real clinical-stage company would document. It is not an active policy — this is a demo site with no clinical trials.` },
      { heading: 'Principles', content: `A real program would follow FDA 21 CFR 50/56, ICH E6 (GCP), Declaration of Helsinki, and local regulations. Patient safety and autonomy would be non-negotiable.` },
      { heading: 'Oversight', content: `Protocols would be reviewed by independent IRBs (US) or Ethics Committees (EU) before enrollment, with continuing review at least annually.` },
      { heading: 'Informed Consent', content: `Participants would provide documented, voluntary consent in their native language, covering purpose, procedures, risks, benefits, alternatives, confidentiality, compensation, contacts, and right to withdraw.` },
      { heading: 'Vulnerable Populations', content: `Additional safeguards would apply for children, pregnant women, prisoners, cognitively impaired, and disadvantaged groups — per applicable subparts and guidance.` },
      { heading: 'Safety Monitoring', content: `Independent DSMBs would oversee interventional trials with charter-defined stopping rules and pre-specified unblinded reviews.` },
      { heading: 'Event Reporting', content: `SAEs would be reported to IRB/EC, regulators (IND safety reports), and sponsor within required timelines. SUSARs per applicable regulation. Participants notified of new safety information.` },
      { heading: 'Privacy & Confidentiality', content: `PHI would be protected per HIPAA (US) and GDPR (EU). De-identified data used for research. Certificates of Confidentiality obtained where appropriate. No sharing with employers/insurers.` },
      { heading: 'Post-Trial Access', content: `Where appropriate, continued access to investigational product would be offered per Declaration of Helsinki paragraph 34, with transition plans in the protocol.` },
      { heading: 'Complaints & Whistleblower', content: `Participants could raise concerns to IRB/EC, regulators, or a compliance contact. No retaliation permitted. (Illustrative — no live hotline on this demo.)` },
      { heading: 'Contact', content: `Human Subjects Protection contact (illustrative): hsp@aurion.bio. CMO: Dr. James Okafor (demo role).` },
    ],
  },
  {
    id: 'patents',
    title: 'Patents & IP Notice',
    icon: FileText,
    lastUpdated: 'August 1, 2026',
    version: '1.0',
    sections: [
      { heading: 'Patent Portfolio (illustrative)', content: `This is a demo site: no real patents are held. The fictional portfolio described here (127 illustrative design iterations, multiple patent families) is for display only. No US/EP/JP/CN/PCT numbers are real.` },
      { heading: 'Licensing', content: `We describe a licensing posture for demonstration: platform IP licensed for non-competitive applications. Out-licensing inquiries: bd@aurion.bio. (Illustrative.)` },
      { heading: 'Open Science Commitment', content: `We describe depositing research tools and open-sourcing methods as our stated posture. Pre-prints posted at submission. We do not assert patents on naturally occurring sequences. (Illustrative.)` },
      { heading: 'Freedom to Operate', content: `We describe maintaining FTO analyses for programs and negotiating third-party licenses in good faith. (Illustrative — no real programs.)` },
      { heading: 'Marking', content: `Products and services would be marked per applicable virtual-marking rules where real. (Illustrative.)` },
      { heading: 'Contact', content: `IP Counsel (illustrative): ip@aurion.bio` },
    ],
  },
  {
    id: 'cookies',
    title: 'Cookie Policy',
    icon: FileText,
    lastUpdated: 'August 1, 2026',
    version: '1.1',
    sections: [
      { heading: 'What Are Cookies', content: `Small text files stored on your device. We use only first-party, essential cookies. No third-party advertising or tracking cookies.` },
      { heading: 'Categories', content: `Essential (required): session auth, security, form integrity. Analytics (optional, opt-in): privacy-respecting page view counts, no personal identifiers. Preference (optional): theme, language, reduced-motion setting.` },
      { heading: 'Your Control', content: `Browser settings can block/delete cookies. Blocking essential cookies breaks site functionality. Analytics/preference cookies only set after explicit consent via banner.` },
      { heading: 'Specific Cookies', content: `aurion_session: 30 days, authentication. aurion_csrf: session, CSRF protection. aurion_consent: 1 year, cookie preferences. aurion_theme: 1 year, dark/light preference. aurion_analytics: 14 months, opt-in only.` },
      { heading: 'Contact', content: `privacy@aurion.bio` },
    ],
  },
]

export default function Legal() {
  const location = useLocation()
  const [activeDoc, setActiveDoc] = useState(() => {
    const hash = location.hash.replace('#', '')
    return LEGAL_DOCS.some(d => d.id === hash) ? hash : 'privacy'
  })
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({})

  const doc = LEGAL_DOCS.find(d => d.id === activeDoc) || LEGAL_DOCS[0]

  useEffect(() => {
    const hash = location.hash.replace('#', '')
    if (hash && LEGAL_DOCS.some(d => d.id === hash)) {
      setActiveDoc(hash)
      setOpenSections({})
    }
  }, [location.hash])

  const toggleSection = (heading: string) => {
    setOpenSections(prev => ({ ...prev, [heading]: !prev[heading] }))
  }

  return (
    <div className="relative">
      {/* Hero */}
      <section aria-labelledby="legal-hero-heading" className="relative min-h-[50vh] flex items-center justify-center px-5 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-7xl w-full text-center">
          <ScrollReveal distance={30} delay={0.1}>
            <span className="eyebrow">Legal</span>
          </ScrollReveal>
          <ScrollReveal distance={30} delay={0.2}>
            <h1 id="legal-hero-heading" className="mt-4 font-display text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-mist-50">
              Legal & Compliance
            </h1>
          </ScrollReveal>
          <ScrollReveal distance={30} delay={0.3}>
            <p className="mt-6 max-w-2xl mx-auto text-lg sm:text-xl text-mist-400 leading-relaxed">
              Policies written in plain language. No dark patterns. No hidden clauses. If you can't understand it, we didn't write it well enough.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Doc navigator */}
      <section className="relative py-8 px-5 sm:px-8 lg:px-12 border-y border-white/5">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-wrap justify-center gap-3" role="tablist" aria-label="Legal documents">
            {LEGAL_DOCS.map((d, i) => (
              <ScrollReveal key={d.id} delay={i * 0.05} variant="scaleIn">
                <button
                  role="tab"
                  aria-selected={activeDoc === d.id}
                  aria-controls={`panel-${d.id}`}
                  id={`tab-${d.id}`}
                  onClick={() => { setActiveDoc(d.id); setOpenSections({}) }}
                  className={activeDoc === d.id
                    ? 'px-4 py-2 rounded-full font-mono text-[0.7rem] uppercase tracking-[0.2em] bg-bio-500/20 text-bio-300 border border-bio-500/30'
                    : 'px-4 py-2 rounded-full font-mono text-[0.7rem] uppercase tracking-[0.2em] text-mist-400 hover:text-mist-100 hover:border-white/10 border border-transparent'
                  }
                >
                  {d.title}
                </button>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Document content */}
      <section id="legal-content" aria-labelledby={doc.title} className="relative py-16 lg:py-24 px-5 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-3xl">
          <ScrollReveal distance={20}>
            <header className="mb-12">
              <div className="flex items-center gap-3 mb-4">
                <div className="grid h-10 w-10 place-items-center rounded-xl bg-bio-500/20 text-bio-400">
                  <doc.icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h1 className="font-display text-2xl lg:text-3xl font-semibold text-mist-50">{doc.title}</h1>
                  <div className="flex items-center gap-4 mt-1 text-sm text-mist-500">
                    <span className="font-mono">v{doc.version}</span>
                    <span>·</span>
                    <time dateTime={doc.lastUpdated}>{doc.lastUpdated}</time>
                  </div>
                </div>
              </div>
              <p className="text-mist-400">
                This document is effective as of the date above. Prior versions available upon request (legal@aurion.bio).
              </p>
            </header>
          </ScrollReveal>

          <div className="space-y-4" role="feed" aria-label={`${doc.title} sections`}>
            {doc.sections.map((section, i) => (
              <ScrollReveal key={section.heading} delay={i * 0.05} distance={15} variant="fadeUp">
                <article className="group p-6 rounded-2xl border border-white/8 bg-white/[0.02] hover:border-white/15 transition-colors">
                  <button
                    type="button"
                    onClick={() => toggleSection(section.heading)}
                    className="flex w-full items-center justify-between text-left"
                    aria-expanded={openSections[section.heading] || false}
                  >
                    <h2 className="font-display text-lg font-semibold text-mist-50 pr-8">{section.heading}</h2>
                    <motion.span
                      animate={{ rotate: openSections[section.heading] ? 180 : 0 }}
                      transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                      className="text-mist-400 flex-shrink-0"
                      aria-hidden="true"
                    >
                      <ChevronDown className="h-5 w-5" />
                    </motion.span>
                  </button>
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: openSections[section.heading] ? 'auto' : 0, opacity: openSections[section.heading] ? 1 : 0 }}
                    style={{ overflow: 'hidden' }}
                    className="pt-4"
                  >
                    <div className="prose prose-invert max-w-none text-sm text-mist-400 leading-relaxed">
                      {section.content.split('\n\n').map((para, j) => (
                        <p key={j}>{para}</p>
                      ))}
                    </div>
                  </motion.div>
                </article>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal delay={0.2}>
            <div className="mt-12 pt-8 border-t border-white/8 text-center">
              <p className="font-mono text-xs text-mist-500 mb-4">Need a prior version or have questions?</p>
              <a href="mailto:legal@aurion.bio" className="font-mono text-sm text-bio-400 hover:text-bio-300 transition-colors">legal@aurion.bio</a>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Compliance badges */}
      <section aria-labelledby="compliance-heading" className="relative py-20 lg:py-28 px-5 sm:px-8 lg:px-12 bg-white/[0.02]">
        <div className="mx-auto max-w-7xl">
          <ScrollReveal>
            <SectionHeading
              id="compliance-heading"
              eyebrow="Standards we target"
              title="Frameworks we align with"
              description="Illustrative targets for a real company — this demo site asserts no active certifications."
              align="center"
            />
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { title: 'SOC 2 Type II', desc: 'Security, availability, confidentiality (target)', icon: Shield },
                { title: 'ISO 27001', desc: 'Information security management (target)', icon: Shield },
                { title: 'GDPR', desc: 'EU data protection regulation (target)', icon: Scale },
                { title: 'HIPAA', desc: 'US health data privacy & security (target)', icon: Scale },
                { title: 'ICH E6 (GCP)', desc: 'Clinical trial conduct standards (target)', icon: FileText },
                { title: '21 CFR Part 11', desc: 'Electronic records & signatures (target)', icon: FileText },
                { title: 'ISO 13485', desc: 'Medical device quality (target)', icon: Shield },
                { title: 'ISO 14001', desc: 'Environmental management (target)', icon: Shield },
              ].map((item) => (
                <div key={item.title} className="p-5 rounded-2xl border border-white/8 bg-white/[0.02] text-center">
                  <div className="grid h-12 w-12 place-items-center mx-auto rounded-xl bg-bio-500/20 text-bio-400 mb-3">
                    <item.icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-base font-semibold text-mist-50">{item.title}</h3>
                  <p className="mt-1 text-xs text-mist-400">{item.desc}</p>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  )
}