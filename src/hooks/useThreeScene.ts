import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'

type SceneOptions = {
  /** Clear color (hex) */
  clearColor?: number
  /** Clear alpha */
  clearAlpha?: number
  /** FOV in degrees */
  fov?: number
  /** Camera Z distance */
  cameraZ?: number
  /** Optional custom render loop: (scene, camera, delta) => void */
  onRender?: (scene: THREE.Scene, camera: THREE.Camera, delta: number) => void
  /** Optional resize handler */
  onResize?: (width: number, height: number, camera: THREE.Camera, renderer: THREE.WebGLRenderer) => void
  /** Called once the scene/renderer are ready — build objects here. */
  onInit?: (scene: THREE.Scene, camera: THREE.PerspectiveCamera, renderer: THREE.WebGLRenderer) => void
}

/**
 * Shared Three.js scene hook — creates a renderer, scene, camera, and loop.
 * Respects prefers-reduced-motion and pauses when off-screen via IntersectionObserver.
 *
 * Pass scene-building logic to `onInit` so it runs exactly once the GL context
 * is live. Callbacks are held in refs so the init effect stays stable (no
 * dispose-without-recreate churn on re-render).
 */
export function useThreeScene(
  canvasRef: React.RefObject<HTMLCanvasElement | null>,
  options: SceneOptions = {},
) {
  const {
    clearColor = 0x04060b,
    clearAlpha = 0,
    fov = 45,
    cameraZ = 60,
  } = options

  // Hold callbacks in refs so init() stays referentially stable.
  const cb = useRef(options)
  cb.current = options

  const [initialized, setInitialized] = useState(false)
  const rafRef = useRef<number | undefined>(undefined)
  const ioRef = useRef<IntersectionObserver | undefined>(undefined)
  const runningRef = useRef(false)
  const reducedRef = useRef(false)
  const sceneRef = useRef<THREE.Scene | null>(null)
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null)
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    reducedRef.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const rect = canvas.getBoundingClientRect()
    const width = rect.width || canvas.clientWidth || 300
    const height = rect.height || canvas.clientHeight || 300
    const dpr = Math.min(window.devicePixelRatio || 1, 2)

    const renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    })
    renderer.setPixelRatio(dpr)
    renderer.setSize(width, height, false)
    renderer.setClearColor(clearColor, clearAlpha)
    renderer.outputColorSpace = THREE.SRGBColorSpace
    rendererRef.current = renderer

    const scene = new THREE.Scene()
    sceneRef.current = scene

    const camera = new THREE.PerspectiveCamera(fov, width / height, 0.1, 1000)
    camera.position.z = cameraZ
    cameraRef.current = camera

    cb.current.onInit?.(scene, camera, renderer)

    const handleResize = () => {
      const r = canvas.getBoundingClientRect()
      const w = r.width || canvas.clientWidth || 300
      const h = r.height || canvas.clientHeight || 300
      const d = Math.min(window.devicePixelRatio || 1, 2)
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setPixelRatio(d)
      renderer.setSize(w, h, false)
      cb.current.onResize?.(w, h, camera, renderer)
    }
    window.addEventListener('resize', handleResize)

    let lastTime = 0
    const loop = (time: number) => {
      if (!runningRef.current) return
      const delta = (time - lastTime) / 1000
      lastTime = time
      if (cb.current.onRender) cb.current.onRender(scene, camera, delta)
      else renderer.render(scene, camera)
      rafRef.current = requestAnimationFrame(loop)
    }

    if (!reducedRef.current) {
      ioRef.current = new IntersectionObserver(
        ([entry]) => {
          runningRef.current = entry.isIntersecting
          if (runningRef.current) {
            lastTime = performance.now()
            rafRef.current = requestAnimationFrame(loop)
          } else if (rafRef.current) {
            cancelAnimationFrame(rafRef.current)
          }
        },
        { rootMargin: '120px', threshold: 0 },
      )
      ioRef.current.observe(canvas)
      runningRef.current = true
      rafRef.current = requestAnimationFrame(loop)
    } else {
      // Reduced motion: render a single static frame.
      if (cb.current.onRender) cb.current.onRender(scene, camera, 0)
      else renderer.render(scene, camera)
    }

    setInitialized(true)

    return () => {
      cancelAnimationFrame(rafRef.current ?? 0)
      ioRef.current?.disconnect()
      window.removeEventListener('resize', handleResize)
      renderer.dispose()
      sceneRef.current = null
      cameraRef.current = null
      rendererRef.current = null
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [canvasRef, clearColor, clearAlpha, fov, cameraZ])

  return {
    scene: sceneRef.current,
    camera: cameraRef.current,
    renderer: rendererRef.current,
    initialized,
    reduced: reducedRef.current,
  }
}
