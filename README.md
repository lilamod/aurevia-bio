# Aurion Bio — Biology, Engineered.

A premium, animation-driven landing page for a **fictional** synthetic-biology
company, built with React, TypeScript, Tailwind CSS, Framer Motion and
Three.js. Demonstrates strong frontend engineering, creative design,
responsive implementation, and modern interaction design.

## Features

- Animation-driven biotech hero with an interactive 3D DNA helix
- Scroll-based transitions and parallax across every section
- Interactive technology platform with direction-aware tab transitions
- Draggable before/after scientific-imaging comparison
- Scroll-driven "DNA → Protein → Cell → Therapeutic" story flow
- The Biological Challenge narrative section
- Research-pipeline visualization with animated phase bars
- Six interactive, tilt-enabled capability cards
- Magnetic cursor interactions and micro-interactions throughout
- Animated, accessible counters and a partner/publication marquee
- Responsive mobile navigation with a slide-down menu
- Reduced-motion support and full keyboard navigation
- Clean skip-link + ARIA structure for screen readers

## Setup

Requires Node.js 18+.

```bash
npm install
npm run dev       # start the dev server (Vite prints the local URL, default http://localhost:5174)
npm run build     # type-check + production build to /dist
npm run preview   # serve the production build locally
npm run lint      # run oxlint
```

No environment variables or API keys are required — this is a fully
static, client-side site.

## Tech stack

- **React 19 + TypeScript** — component structure, strict typing
- **Vite** — build tooling, dev server, code-splitting
- **Tailwind CSS v4** — utility-first styling, custom design tokens
- **Framer Motion** — scroll-triggered reveals, tab transitions, magnetic/tilt interactions, spring physics
- **Three.js** — the hero DNA helix and About-section molecule model
- **Raw WebGL** — the ambient background shader (no Three.js overhead for a simple gradient)
- **lucide-react** — icon set

## Design approach

The visual identity is built around a "lab-terminal-meets-editorial" idea:
dark, near-black surfaces (`ink-950`) so the bio-luminescent accent palette
(`bio` teal, `ion` blue, `helix` violet) reads like signal against a dark
scope, paired with a display serif/grotesk heading font for warmth against
the otherwise technical, monospaced UI chrome (the `aurion::sequencer`
labels, HUD readouts, base-pair strips). The goal was a site that feels
like real lab software occasionally interrupted by big, confident
editorial type — not a generic "AI startup" gradient template.

Layout leans on a bento-grid pattern in the About section and a vertical
tabbed console in the Technology section, both chosen so the page reads
as a *system* (interconnected modules) rather than a flat scroll of equal-
weight cards.

## Animation approach

Motion is used to reinforce meaning, not as decoration:

- **Scroll-triggered reveals** (`Reveal`, `ScrollReveal`, `RevealLine` in
  `src/components/ui/`) fade/slide content into view once, on first scroll
  intersection — used consistently across every section, including the
  footer.
- **Direction-aware tab transitions** in the Technology section: the panel
  slides forward or backward depending on whether the selected tab is
  later or earlier than the previous one, rather than always animating
  the same way.
- **Magnetic & tilt interactions** (`useMagnetic`, `useCardTilt` in
  `src/hooks/useMagnetic.ts`) pull buttons and cards gently toward the
  cursor. These are explicitly disabled on coarse/touch pointers
  (`matchMedia('(pointer: fine)')`) so they never interfere with mobile
  scrolling.
- **Interactive scientific visuals**: a live-rotating 3D DNA helix (hero)
  and molecule model (About) built in Three.js, a draggable before/after
  comparison slider (Technology) illustrating the imaging pipeline, and a
  canvas particle field reacting to scroll position.
- **Micro-interactions**: a text-scramble effect on the hero headline, a
  smoothed scroll-progress bar in the header, and a particle burst behind
  the final CTA.
- **Accessibility-aware motion**: every animation respects
  `prefers-reduced-motion` (checked in three separate places — the
  Three.js hooks, the particle canvas, and a global CSS media query), and
  the Counter component announces its final value once to screen readers
  instead of every intermediate frame of the count-up.

## Performance notes

Three.js is the heaviest dependency in the project (~525 KB uncompressed).
It's lazy-loaded via `React.lazy`/`Suspense` (see `src/components/visual/Lazy3D.tsx`)
so it ships as its own chunk and never blocks the initial paint — confirmed
in the production build output, where `three-*.js` is split out from the
main `index-*.js` bundle. Each Three.js canvas is also wrapped in an
`ErrorBoundary` so a WebGL failure (unsupported browser, lost context)
degrades to a static gradient panel instead of crashing the page.

## Project structure

```
src/
  components/
    ui/        reusable primitives (Button, Reveal, Counter, MagneticWrapper, ...)
    visual/     Three.js + WebGL visuals, all lazy-loaded
    Hero.tsx, Navbar.tsx, Footer.tsx, Background.tsx, ErrorBoundary.tsx
  sections/     page sections (About, Technology, Capabilities, Impact, CallToAction, BiologicalChallenge, HowItWorks, ResearchPipeline, ResearchNotes)
  hooks/        useMagnetic, useCardTilt, useActiveSection, useThreeScene
  lib/          shared motion constants, className helper
```

## Deployment

- **Platform**: Vercel (configured via `vercel.json`)
- **Build command**: `npm run build`
- **Output directory**: `dist`
- **Zero-config**: `vercel.json` handles SPA routing and cache headers
