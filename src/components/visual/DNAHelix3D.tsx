import { useRef } from 'react'
import * as THREE from 'three'
import { useThreeScene } from '../../hooks/useThreeScene'

/**
 * 3D DNA double helix rendered with Three.js.
 * - Two helical strands of spheres connected by base-pair rungs
 * - Auto-rotates; reacts to pointer with subtle parallax tilt
 * - Pauses off-screen; static frame under reduced-motion
 */
export default function DNAHelix3D({
  className = '',
  ariaLabel = 'Interactive 3D DNA double helix',
}: {
  className?: string
  ariaLabel?: string
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const groupRef = useRef<THREE.Group | null>(null)
  const targetRef = useRef({ x: 0, y: 0 })

  useThreeScene(canvasRef, {
    clearAlpha: 0,
    fov: 50,
    cameraZ: 62,
    onInit: (scene, _camera, _renderer) => {
      const group = new THREE.Group()
      groupRef.current = group
      scene.add(group)

      const strandMatA = new THREE.MeshStandardMaterial({
        color: 0x1fd3b0,
        emissive: 0x0c6456,
        emissiveIntensity: 0.5,
        roughness: 0.3,
        metalness: 0.4,
      })
      const strandMatB = new THREE.MeshStandardMaterial({
        color: 0x4c7bff,
        emissive: 0x1b2a66,
        emissiveIntensity: 0.5,
        roughness: 0.3,
        metalness: 0.4,
      })
      const rungMat = new THREE.MeshStandardMaterial({
        color: 0x6e7d99,
        emissive: 0x141f36,
        emissiveIntensity: 0.2,
        roughness: 0.6,
        metalness: 0.1,
        transparent: true,
        opacity: 0.6,
      })

      const sphereGeo = new THREE.SphereGeometry(0.9, 16, 16)
      const rungGeo = new THREE.CylinderGeometry(0.12, 0.12, 1, 8)

      const turns = 4
      const pointsPerTurn = 10
      const totalPoints = turns * pointsPerTurn
      const radius = 12
      const height = 50
      const yStart = -height / 2

      for (let i = 0; i <= totalPoints; i++) {
        const t = i / pointsPerTurn
        const y = yStart + (i / totalPoints) * height
        const angle = t * Math.PI * 2

        const ax = Math.cos(angle) * radius
        const az = Math.sin(angle) * radius
        const beadA = new THREE.Mesh(sphereGeo, strandMatA)
        beadA.position.set(ax, y, az)
        group.add(beadA)

        const bx = Math.cos(angle + Math.PI) * radius
        const bz = Math.sin(angle + Math.PI) * radius
        const beadB = new THREE.Mesh(sphereGeo, strandMatB)
        beadB.position.set(bx, y, bz)
        group.add(beadB)

        const rung = new THREE.Mesh(rungGeo, rungMat)
        const midX = (ax + bx) / 2
        const midZ = (az + bz) / 2
        rung.position.set(midX, y, midZ)
        const dist = Math.sqrt((ax - bx) ** 2 + (az - bz) ** 2)
        rung.scale.y = dist
        rung.lookAt(new THREE.Vector3(ax, y, az))
        rung.rotateX(Math.PI / 2)
        group.add(rung)
      }

      const ambient = new THREE.AmbientLight(0x404060, 1.2)
      scene.add(ambient)

      const keyLight = new THREE.DirectionalLight(0x9dbdff, 2.5)
      keyLight.position.set(20, 30, 40)
      scene.add(keyLight)

      const fillLight = new THREE.DirectionalLight(0x1fd3b0, 1.5)
      fillLight.position.set(-30, -10, 20)
      scene.add(fillLight)

      const rimLight = new THREE.PointLight(0x9682ff, 3, 100)
      rimLight.position.set(0, 0, -30)
      scene.add(rimLight)

      const onPointerMove = (e: PointerEvent) => {
        const x = (e.clientX / window.innerWidth - 0.5) * 2
        const y = (e.clientY / window.innerHeight - 0.5) * 2
        targetRef.current.x = x * 0.15
        targetRef.current.y = y * 0.15
      }
      window.addEventListener('pointermove', onPointerMove)
      return () => {
        window.removeEventListener('pointermove', onPointerMove)
        group.traverse((obj) => {
          if (obj instanceof THREE.Mesh) obj.geometry.dispose()
        })
        strandMatA.dispose()
        strandMatB.dispose()
        rungMat.dispose()
        sphereGeo.dispose()
        rungGeo.dispose()
        scene.remove(group)
      }
    },
    onRender: (_scene, _camera, delta) => {
      const group = groupRef.current
      if (!group) return
      // Auto-rotate helix (skip when reduced motion → delta 0)
      group.rotation.y += delta * 0.35
      // Smooth pointer parallax
      group.rotation.x += (targetRef.current.y - group.rotation.x) * 0.06
      group.rotation.z += (targetRef.current.x - group.rotation.z) * 0.04
    },
  })

  return (
    <canvas
      ref={canvasRef}
      className={className}
      role="img"
      aria-label={ariaLabel}
      style={{ width: '100%', height: '100%', display: 'block' }}
    />
  )
}
