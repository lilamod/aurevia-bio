import { lazy, Suspense, type ReactNode, type ComponentType } from 'react'
import ErrorBoundary from '../ErrorBoundary'

/** Heavy 3D components — code-split to avoid blocking initial paint */
const DNAHelix3D = lazy(() =>
  import('./DNAHelix3D').then((m) => ({ default: m.default }))
)
const NeuralNetworkViz = lazy(() =>
  import('./NeuralNetworkViz').then((m) => ({ default: m.default }))
)
const Molecule3D = lazy(() =>
  import('./Molecule3D').then((m) => ({ default: m.default }))
)

interface Lazy3DProps {
  /** Fallback while chunk loads */
  fallback?: ReactNode
  /** Class for the canvas wrapper */
  className?: string
  /** Pass through to the inner component */
  [key: string]: unknown
}

/**
 * Graceful WebGL-failure fallback — renders a styled placeholder instead of crashing.
 * Matches the aesthetic of the loading state so the visual rhythm is preserved.
 */
function WebGLFallback({ label, accent = 'bio' }: { label: string; accent?: 'bio' | 'ion' | 'helix' }) {
  const accentColors = {
    bio: 'text-bio-500',
    ion: 'text-ion-500',
    helix: 'text-helix-500',
  }
  return (
    <div
      role="img"
      aria-label={label}
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(180deg, rgb(255 255 255 / 0.02), transparent)',
        border: '1px solid rgb(255 255 255 / 0.05)',
        borderRadius: '1.5rem',
      }}
    >
      <div className="flex flex-col items-center gap-3 text-mist-400">
        <svg
          className={`h-10 w-10 ${accentColors[accent]}`}
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <circle
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="2"
            strokeDasharray="31.4 31.4"
            strokeLinecap="round"
          />
          <path
            d="M12 2a10 10 0 0 1 10 10A10 10 0 0 1 12 22 10 10 0 0 1 2 12 10 10 0 0 1 12 2"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            opacity="0.5"
          />
        </svg>
        <span className="font-mono text-[0.7rem] uppercase tracking-[0.2em] text-mist-500">
          {label}
        </span>
      </div>
    </div>
  )
}

/**
 * Wrap a lazy 3D component with Suspense (loading) + ErrorBoundary (WebGL failure).
 * Keeps the visual contract: loading spinner → live 3D OR graceful static fallback.
 */
function with3DFallback<T extends ComponentType<any>>(
  LazyComponent: T,
  fallbackLabel: string,
  accent: 'bio' | 'ion' | 'helix'
) {
  return function WrappedComponent(props: Omit<React.ComponentProps<T>, 'fallback'> & { fallback?: ReactNode }) {
    const { fallback: customFallback, ...rest } = props
    return (
      <ErrorBoundary label={`3d-${fallbackLabel}`} fallback={<WebGLFallback label={fallbackLabel} accent={accent} />}>
        <Suspense
          fallback={
            customFallback ?? (
              <div
                role="img"
                aria-label={`Loading ${fallbackLabel.toLowerCase()}...`}
                style={{
                  width: '100%',
                  height: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: 'linear-gradient(180deg, rgb(255 255 255 / 0.02), transparent)',
                  border: '1px solid rgb(255 255 255 / 0.05)',
                  borderRadius: '1.5rem',
                }}
              >
                <div className="flex flex-col items-center gap-3 text-mist-400">
                  <svg
                    className={`h-10 w-10 animate-spin ${accent === 'bio' ? 'text-bio-500' : accent === 'ion' ? 'text-ion-500' : 'text-helix-500'}`}
                    viewBox="0 0 24 24"
                    fill="none"
                    aria-hidden="true"
                  >
                    <circle
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeDasharray="31.4 31.4"
                    />
                  </svg>
                  <span className="font-mono text-[0.7rem] uppercase tracking-[0.2em]">
                    loading {fallbackLabel.toLowerCase()}...
                  </span>
                </div>
              </div>
            )
          }
        >
          <LazyComponent {...(rest as React.ComponentProps<T>)} />
        </Suspense>
      </ErrorBoundary>
    )
  }
}

/**
 * Render a code-split 3D component with a lightweight placeholder.
 * - Chunk loads only when this Suspense boundary mounts.
 * - Three.js (~524 KB) never blocks the critical path.
 * - Gracefully falls back to a static placeholder if WebGL is unavailable.
 */

// Pre-wrapped versions with ErrorBoundary for WebGL failures
const LazyDNAHelix3DWrapped = with3DFallback(DNAHelix3D, 'DNA helix', 'bio')
const LazyNeuralNetworkVizWrapped = with3DFallback(NeuralNetworkViz, 'neural network', 'helix')
const LazyMolecule3DWrapped = with3DFallback(Molecule3D, 'molecular model', 'ion')

export function LazyDNAHelix3D({
  fallback,
  className = '',
  ...props
}: Lazy3DProps) {
  return <LazyDNAHelix3DWrapped className={className} fallback={fallback} {...props} />
}

export function LazyNeuralNetworkViz({
  fallback,
  className = '',
  ...props
}: Lazy3DProps) {
  return <LazyNeuralNetworkVizWrapped className={className} fallback={fallback} {...props} />
}

export function LazyMolecule3D({
  fallback,
  className = '',
  ...props
}: Lazy3DProps) {
  return <LazyMolecule3DWrapped className={className} fallback={fallback} {...props} />
}