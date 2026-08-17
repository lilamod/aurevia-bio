import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Team from './pages/Team'
import Newsroom from './pages/Newsroom'
import Publications from './pages/Publications'
import Careers from './pages/Careers'
import Pipeline from './pages/Pipeline'
import Investors from './pages/Investors'
import Contact from './pages/Contact'
import Legal from './pages/Legal'
import NotFound from './pages/NotFound'
import ShaderBackground from './components/visual/ShaderBackground'
import ErrorBoundary from './components/ErrorBoundary'

export default function App() {
  return (
    <BrowserRouter>
      {/* Skip link for keyboard users */}
      <a
        href="#main"
        className="sr-only z-[60] rounded-lg bg-bio-500 px-4 py-2 text-sm font-semibold text-ink-950 focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>

      {/* GPU-driven animated gradient (degrades gracefully) */}
      <ErrorBoundary label="shader-bg" fallback={<></>}>
        <ShaderBackground />
      </ErrorBoundary>

      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/team" element={<Team />} />
          <Route path="/newsroom" element={<Newsroom />} />
          <Route path="/publications" element={<Publications />} />
          <Route path="/careers" element={<Careers />} />
          <Route path="/pipeline" element={<Pipeline />} />
          <Route path="/investors" element={<Investors />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/legal" element={<Legal />} />
          <Route path="/legal/:doc?" element={<Legal />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
