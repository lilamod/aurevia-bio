import { useRef } from 'react'
import * as THREE from 'three'
import { useThreeScene } from '../../hooks/useThreeScene'
import { cn } from '../../lib/cn'

interface NeuralNetworkVizProps {
  className?: string
  /** Number of nodes per layer */
  layers?: number[]
  /** Animation speed */
  speed?: number
  /** Particle color */
  color?: string
  /** Connection probability */
  density?: number
}

/**
 * Generative neural network visualization — inspired by DeepPiction's
 * AI model visualizations. Animated nodes with signal propagation.
 */
export default function NeuralNetworkViz({
  className,
  layers = [6, 10, 8, 6, 4],
  speed = 0.8,
  color = '#1fd3b0',
  density = 0.3,
}: NeuralNetworkVizProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const nodesRef = useRef<THREE.Mesh[]>([])
  const edgesRef = useRef<THREE.Line[]>([])
  const signalParticlesRef = useRef<THREE.Points | null>(null)
  const timeRef = useRef(0)
  const layerPositionsRef = useRef<THREE.Vector3[][]>([])
  const signalPathsRef = useRef<Array<{ points: THREE.Vector3[]; progress: number }>>([])

  useThreeScene(canvasRef, {
    clearAlpha: 0,
    fov: 50,
    cameraZ: 80,
    onInit: initScene,
    onResize: handleResize,
    onRender: renderLoop,
  })

  // Initialize the neural network
  function initScene(scene: THREE.Scene, camera: THREE.PerspectiveCamera, _renderer: THREE.WebGLRenderer) {
    // Camera setup
    camera.position.set(0, 0, 80)
    camera.lookAt(0, 0, 0)

    // Calculate layer positions
    const layerCount = layers.length
    const layerSpacing = 90 / (layerCount - 1)
    const maxNodes = Math.max(...layers)
    const nodeSpacing = 60 / (maxNodes - 1 || 1)

    layerPositionsRef.current = layers.map((nodeCount, layerIdx) => {
      const x = -45 + layerIdx * layerSpacing
      const yOffset = -((nodeCount - 1) * nodeSpacing) / 2
      return Array.from({ length: nodeCount }, (_, i) =>
        new THREE.Vector3(x, yOffset + i * nodeSpacing, 0),
      )
    })

    // Create nodes
    const nodeGeometry = new THREE.SphereGeometry(1.8, 16, 16)
    const nodeMaterial = new THREE.MeshBasicMaterial({
      color: new THREE.Color(color),
      transparent: true,
      opacity: 0.9,
      depthWrite: false,
    })

    nodesRef.current = layerPositionsRef.current.flatMap((layer, layerIdx) =>
      layer.map((pos, nodeIdx) => {
        const mesh = new THREE.Mesh(nodeGeometry, nodeMaterial.clone())
        mesh.position.copy(pos)
        mesh.scale.setScalar(0.3)
        mesh.userData = { layer: layerIdx, index: nodeIdx, baseScale: 0.3 }
        scene.add(mesh)
        return mesh
      }),
    )

    // Create edges (connections)
    const edgeMaterial = new THREE.LineBasicMaterial({
      color: new THREE.Color(color),
      transparent: true,
      opacity: 0.08,
      depthWrite: false,
    })

    edgesRef.current = []
    for (let l = 0; l < layerCount - 1; l++) {
      const currentLayer = layerPositionsRef.current[l]
      const nextLayer = layerPositionsRef.current[l + 1]

      currentLayer.forEach((startPos, i) => {
        nextLayer.forEach((endPos, j) => {
          if (Math.random() < density) {
            const geometry = new THREE.BufferGeometry()
            geometry.setFromPoints([startPos.clone(), endPos.clone()])
            const line = new THREE.Line(geometry, edgeMaterial.clone())
            line.userData = { fromLayer: l, fromIndex: i, toLayer: l + 1, toIndex: j }
            scene.add(line)
            edgesRef.current.push(line)
          }
        })
      })
    }

    // Signal particles (moving dots along edges)
    const signalCount = 30
    const signalGeometry = new THREE.BufferGeometry()
    const signalPositions = new Float32Array(signalCount * 3)
    const signalSizes = new Float32Array(signalCount)
    const signalAlphas = new Float32Array(signalCount)
    const signalPaths = new Array(signalCount).fill(null).map(() => ({
      points: [] as THREE.Vector3[],
      progress: 0,
    }))

    signalGeometry.setAttribute('position', new THREE.BufferAttribute(signalPositions, 3))
    signalGeometry.setAttribute('size', new THREE.BufferAttribute(signalSizes, 1))
    signalGeometry.setAttribute('alpha', new THREE.BufferAttribute(signalAlphas, 1))

    const signalMaterial = new THREE.PointsMaterial({
      color: new THREE.Color(color),
      size: 3,
      vertexColors: false,
      transparent: true,
      opacity: 0.9,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      sizeAttenuation: true,
    })

    signalParticlesRef.current = new THREE.Points(signalGeometry, signalMaterial)
    scene.add(signalParticlesRef.current)
    signalPathsRef.current = signalPaths

    // Initialize signal paths
    if (edgesRef.current.length > 0) {
      for (let i = 0; i < signalCount; i++) {
        const edge = edgesRef.current[Math.floor(Math.random() * edgesRef.current.length)]
        const start = layerPositionsRef.current[edge.userData.fromLayer][edge.userData.fromIndex]
        const end = layerPositionsRef.current[edge.userData.toLayer][edge.userData.toIndex]
        signalPaths[i].points = [start.clone(), end.clone()]
        signalPaths[i].progress = Math.random()
      }
    }

    // Initial node animation
    nodesRef.current.forEach((node, i) => {
      const delay = (i / nodesRef.current.length) * 800
      setTimeout(() => {
        animateNodeIn(node)
      }, delay)
    })
  }

  function animateNodeIn(node: THREE.Mesh) {
    const { baseScale } = node.userData
    const start = { scale: 0 }
    const end = { scale: baseScale }
    const duration = 600
    const startTime = performance.now()

    const animate = () => {
      const elapsed = performance.now() - startTime
      const progress = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      node.scale.setScalar(start.scale + (end.scale - start.scale) * eased)
      if (progress < 1) requestAnimationFrame(animate)
    }
    animate()
  }

  function handleResize(w: number, h: number, camera: THREE.Camera, _renderer: THREE.WebGLRenderer) {
    if (camera instanceof THREE.PerspectiveCamera) {
      camera.aspect = w / h
      camera.updateProjectionMatrix()
    }
  }

  function renderLoop(_scene: THREE.Scene, camera: THREE.Camera, delta: number) {
    timeRef.current += delta * speed

    // Animate nodes - subtle breathing
    nodesRef.current.forEach((node, i) => {
      const { baseScale } = node.userData
      const phase = timeRef.current * 2 + i * 0.5
      node.scale.setScalar(baseScale * (1 + Math.sin(phase) * 0.08))

      // Color pulse based on signal activity
      const material = node.material as THREE.MeshBasicMaterial
      material.opacity = 0.7 + Math.sin(phase * 0.7) * 0.2
    })

    // Animate edges - subtle pulse
    edgesRef.current.forEach((edge, i) => {
      const material = edge.material as THREE.LineBasicMaterial
      material.opacity = 0.05 + Math.sin(timeRef.current * 1.5 + i * 0.1) * 0.03
    })

    // Animate signal particles
    if (signalParticlesRef.current && signalParticlesRef.current.geometry) {
      const geometry = signalParticlesRef.current.geometry as THREE.BufferGeometry
      const positions = geometry.getAttribute('position') as THREE.BufferAttribute
      const sizes = geometry.getAttribute('size') as THREE.BufferAttribute
      const alphas = geometry.getAttribute('alpha') as THREE.BufferAttribute

      for (let i = 0; i < positions.count; i++) {
        const path = signalPathsRef.current[i]
        if (!path.points.length) continue

        path.progress += delta * speed * 0.8
        if (path.progress > 1) {
          path.progress = 0
          // Pick new random edge
          const edge = edgesRef.current[Math.floor(Math.random() * edgesRef.current.length)]
          const start = layerPositionsRef.current[edge.userData.fromLayer][edge.userData.fromIndex]
          const end = layerPositionsRef.current[edge.userData.toLayer][edge.userData.toIndex]
          path.points = [start.clone(), end.clone()]
        }

        const p = path.progress
        const pos = path.points[0].clone().lerp(path.points[1], p)
        positions.setXYZ(i, pos.x, pos.y, pos.z)

        // Fade in/out at ends
        const fade = p < 0.1 ? p * 10 : p > 0.9 ? (1 - p) * 10 : 1
        alphas.setX(i, fade * 0.9)
        sizes.setX(i, 2.5 + Math.sin(timeRef.current * 8 + i) * 0.5)
      }

      positions.needsUpdate = true
      sizes.needsUpdate = true
      alphas.needsUpdate = true
    }

    // Slow camera orbit
    camera.position.x = Math.sin(timeRef.current * 0.15) * 8
    camera.position.y = Math.cos(timeRef.current * 0.1) * 4
    camera.lookAt(0, 0, 0)
  }

  return (
    <canvas
      ref={canvasRef}
      className={cn('block w-full h-full rounded-2xl', className)}
      role="img"
      aria-label="Neural network visualization — animated AI model with signal propagation"
      style={{ width: '100%', height: '100%', display: 'block' }}
    />
  )
}