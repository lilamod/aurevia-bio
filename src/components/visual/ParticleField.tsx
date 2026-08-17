import { useEffect, useRef } from 'react'

type ParticleFieldProps = {
  className?: string
  /** lower = denser particle field */
  density?: number
  /** max px distance for connecting lines */
  connectDist?: number
  /** rgb() triple for particle + line color */
  color?: string
}

type Particle = { x: number; y: number; vx: number; vy: number; r: number }

/**
 * Lightweight drifting particle network rendered on a <canvas>.
 * Auto-pauses when scrolled out of view; respects reduced motion.
 */
export default function ParticleField({
  className = '',
  density = 60,
  connectDist = 120,
  color = '31,211,176',
}: ParticleFieldProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    let width = 0
    let height = 0
    let raf = 0
    let running = true
    let particles: Particle[] = []

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      width = rect.width
      height = rect.height
      canvas.width = Math.max(1, Math.round(width * dpr))
      canvas.height = Math.max(1, Math.round(height * dpr))
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      const count = Math.max(14, Math.min(90, Math.round((width * height) / (density * 320))))
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        r: 0.8 + Math.random() * 1.6,
      }))
    }

    const draw = () => {
      ctx.clearRect(0, 0, width, height)

      for (const p of particles) {
        p.x += p.vx
        p.y += p.vy
        if (p.x < -10 || p.x > width + 10) p.vx *= -1
        if (p.y < -10 || p.y > height + 10) p.vy *= -1
      }

      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const a = particles[i]
          const b = particles[j]
          const dx = a.x - b.x
          const dy = a.y - b.y
          const d2 = dx * dx + dy * dy
          if (d2 < connectDist * connectDist) {
            const alpha = (1 - Math.sqrt(d2) / connectDist) * 0.22
            ctx.strokeStyle = `rgba(${color},${alpha.toFixed(3)})`
            ctx.lineWidth = 1
            ctx.beginPath()
            ctx.moveTo(a.x, a.y)
            ctx.lineTo(b.x, b.y)
            ctx.stroke()
          }
        }
      }

      for (const p of particles) {
        ctx.fillStyle = `rgba(${color},0.5)`
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    const loop = () => {
      if (!running) return
      draw()
      raf = requestAnimationFrame(loop)
    }

    const io = reduced
      ? null
      : new IntersectionObserver(
          ([entry]) => {
            running = entry.isIntersecting
            if (running) raf = requestAnimationFrame(loop)
            else cancelAnimationFrame(raf)
          },
          { threshold: 0 },
        )

    resize()
    if (reduced) draw()
    else raf = requestAnimationFrame(loop)
    if (io) io.observe(canvas)

    window.addEventListener('resize', resize)

    return () => {
      cancelAnimationFrame(raf)
      io?.disconnect()
      window.removeEventListener('resize', resize)
    }
  }, [density, connectDist, color])

  return <canvas ref={canvasRef} className={className} aria-hidden="true" />
}
