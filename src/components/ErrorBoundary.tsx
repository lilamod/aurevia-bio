import { Component, type ErrorInfo, type ReactNode } from 'react'

type Props = {
  children: ReactNode
  /** Rendered if a child throws (e.g. WebGL unavailable) */
  fallback?: ReactNode
  /** Used in the console error so failures are traceable */
  label?: string
}

type State = { hasError: boolean }

/**
 * Guards the WebGL canvases. If a browser blocks WebGL or a render throws,
 * we swap in a quiet fallback instead of crashing the whole page.
 */
export default class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false }

  static getDerivedStateFromError(): State {
    return { hasError: true }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.warn(`[ErrorBoundary${this.props.label ? `:${this.props.label}` : ''}]`, error.message, info.componentStack)
  }

  render() {
    if (this.state.hasError) return this.props.fallback ?? null
    return this.props.children
  }
}
