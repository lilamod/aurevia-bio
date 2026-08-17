import { Outlet, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Navbar from './Navbar'
import Footer from './Footer'
import Background from './Background'

/**
 * Shared layout with persistent Navbar and Footer.
 * - Background renders once here and stays fixed
 * - Navbar and Footer remain mounted during route transitions
 * - Outlet renders the active page
 */
export default function Layout() {
  const { pathname, hash } = useLocation()

  // Scroll to top on navigation (but not on hash-only changes within a page)
  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
    }
  }, [pathname, hash])

  // Handle hash-based scrolling when hash changes
  useEffect(() => {
    if (hash) {
      const id = hash.slice(1)
      const element = document.getElementById(id)
      if (element) {
        // Small delay to ensure content is rendered
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' })
        }, 100)
      }
    }
  }, [hash])

  return (
    <>
      <Background />
      <Navbar />
      <main id="main" className="relative">
        <Outlet />
      </main>
      <Footer />
    </>
  )
}