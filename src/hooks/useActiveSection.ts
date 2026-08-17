import { useEffect, useState } from 'react'

export const SECTION_IDS = ['home', 'innovation', 'technology', 'capabilities', 'impact', 'contact'] as const

/**
 * Tracks which section currently occupies the vertical center of the viewport,
 * used to highlight the matching nav link.
 */
export function useActiveSection(): string {
  const [active, setActive] = useState<string>(SECTION_IDS[0])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id)
        }
      },
      { rootMargin: '-40% 0px -55% 0px', threshold: 0 },
    )

    for (const id of SECTION_IDS) {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    }
    return () => observer.disconnect()
  }, [])

  return active
}
