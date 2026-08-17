import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'

interface ParticleBurstProps {
  /** Trigger the burst programmatically */
  trigger?: number
  /** Canvas className */
  className?: string
  /** Particle color (hex) */
  color?: number
  /** Number of particles */
  count?: number
  /** Burst radius */
  radius?: number
  /** Duration in seconds */
  duration?: number
}

export default function ParticleBurst({
  trigger = 0,
  className = '',
  color = 0x1fd3b0,
  count = 60,
  radius = 120,
  duration = 1.6,
}: ParticleBurstProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [active, setActive] = useState(false)
  const particlesRef = useRef<Array<{
    pos: THREE.Vector3
    vel: THREE.Vector3
    size: number
    life: number
    color: THREE.Color
  }>>([])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      canvas.width = Math.max(1, Math.round(rect.width * dpr))
      canvas.height = Math.max(1, Math.round(rect.height * dpr))
      canvas.style.width = `${rect.width}px`
      canvas.style.height = `${rect.height}px`
    }
    resize()
    window.addEventListener('resize', resize)

    const ctx = canvas.getContext('2d')!
    ctx.scale(dpr, dpr)

    let lastTime = 0
    let animating = false

    const spawn = (cx: number, cy: number) => {
      particlesRef.current = Array.from({ length: count }, () => {
        const angle = Math.random() * Math.PI * 2
        const phi = Math.acos(2 * Math.random() - 1)
        const speed = 80 + Math.random() * 180
        return {
          pos: new THREE.Vector3(cx, cy, 0),
          vel: new THREE.Vector3(
            Math.sin(phi) * Math.cos(angle) * speed,
            Math.sin(phi) * Math.sin(angle) * speed,
            Math.cos(phi) * speed * 0.3
          ),
          size: 1.5 + Math.random() * 3,
          life: 1,
          color: new THREE.Color(color).offsetHSL((Math.random() - 0.5) * 0.15, 0, (Math.random() - 0.5) * 0.2),
        }
      })
    }

    const loop = (time: number) => {
      const dt = (time - lastTime) / 1000
      lastTime = time

      const canvasRect = canvas.getBoundingClientRect()
      const w = canvasRect.width
      const h = canvasRect.height

      ctx.clearRect(0, 0, w, h)

      let alive = 0
      for (const p of particlesRef.current) {
        if (p.life <= 0) continue
        alive++

        p.vel.y += 120 * dt // gravity
        p.vel.multiplyScalar(0.985) // drag
        p.pos.addScaledVector(p.vel, dt)
        p.life -= dt / duration

        const alpha = Math.max(0, p.life)
        const size = p.size * alpha * 1.2
        ctx.globalAlpha = alpha * 0.9
        ctx.fillStyle = `rgb(${Math.round(p.color.r * 255)}, ${Math.round(p.color.g * 255)}, ${Math.round(p.color.b * 255)})`
        ctx.beginPath()
        ctx.arc(p.pos.x, p.pos.y, Math.max(0.5, size), 0, Math.PI * 2)
        ctx.fill()
      }

      ctx.globalAlpha = 1

      if (alive > 0) {
        requestAnimationFrame(loop)
      } else {
        animating = false
        setActive(false)
      }
    }

    const start = (cx?: number, cy?: number) => {
      const canvasRect = canvas.getBoundingClientRect()
      spawn(cx ?? canvasRect.width / 2, cy ?? canvasRect.height / 2)
      if (!animating) {
        animating = true
        lastTime = performance.now()
        setActive(true)
        requestAnimationFrame(loop)
      }
    }

    // Auto-trigger on prop change
    if (trigger > 0) {
      start()
    }

    // Click to burst
    const onClick = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect()
      start(e.clientX - rect.left, e.clientY - rect.top)
    }
    canvas.addEventListener('click', onClick)

    return () => {
      window.removeEventListener('resize', resize)
      canvas.removeEventListener('click', onClick)
    }
  }, [trigger, color, count, radius, duration])

  return (
    <canvas
      ref={canvasRef}
      className={`pointer-events-none absolute inset-0 ${className}`}
      aria-hidden="true"
      style={{ display: active ? 'block' : 'none' }}
    />
  )
}