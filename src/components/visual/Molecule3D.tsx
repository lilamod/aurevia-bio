import { useRef } from 'react'
import * as THREE from 'three'
import { useThreeScene } from '../../hooks/useThreeScene'

/**
 * Interactive 3D protein/molecule visualization (Three.js).
 * - Central sphere with orbiting connected atoms (ball-and-stick style)
 * - Auto-rotates; full drag-to-rotate interaction (pointer events)
 * - Slows/pauses off-screen; static under reduced-motion
 */
export default function Molecule3D({
  className = '',
  ariaLabel = 'Interactive 3D molecular model',
}: {
  className?: string
  ariaLabel?: string
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const groupRef = useRef<THREE.Group | null>(null)
  const dragRef = useRef({ active: false, lastX: 0, lastY: 0, velX: 0, velY: 0 })
  const rotRef = useRef({ x: 0, y: 0 })

  useThreeScene(canvasRef, {
    clearAlpha: 0,
    fov: 55,
    cameraZ: 28,
    onInit: (scene, _camera, _renderer) => {
      const group = new THREE.Group()
      groupRef.current = group
      scene.add(group)

      const coreMat = new THREE.MeshStandardMaterial({
        color: 0x1fd3b0,
        emissive: 0x0c6456,
        emissiveIntensity: 0.6,
        roughness: 0.25,
        metalness: 0.5,
      })
      const atomMatA = new THREE.MeshStandardMaterial({
        color: 0x4c7bff,
        emissive: 0x1b2a66,
        emissiveIntensity: 0.4,
        roughness: 0.3,
        metalness: 0.4,
      })
      const atomMatB = new THREE.MeshStandardMaterial({
        color: 0x9682ff,
        emissive: 0x3a1f5e,
        emissiveIntensity: 0.4,
        roughness: 0.3,
        metalness: 0.4,
      })
      const bondMat = new THREE.MeshStandardMaterial({
        color: 0x6e7d99,
        emissive: 0x141f36,
        emissiveIntensity: 0.15,
        roughness: 0.7,
        metalness: 0.1,
        transparent: true,
        opacity: 0.5,
      })

      const coreGeo = new THREE.SphereGeometry(2.4, 32, 32)
      const atomGeo = new THREE.SphereGeometry(1.1, 24, 24)
      const bondGeo = new THREE.CylinderGeometry(0.25, 0.25, 1, 8)

      const core = new THREE.Mesh(coreGeo, coreMat)
      group.add(core)

      // Orbiting atoms in a fibonacci-sphere arrangement
      const shell = 11
      const golden = Math.PI * (3 - Math.sqrt(5))
      const count = 14
      const positions: THREE.Vector3[] = []
      for (let i = 0; i < count; i++) {
        const y = 1 - (i / (count - 1)) * 2
        const r = Math.sqrt(1 - y * y)
        const theta = golden * i
        positions.push(new THREE.Vector3(Math.cos(theta) * r * shell, y * shell, Math.sin(theta) * r * shell))
      }

      positions.forEach((pos, i) => {
        const mat = i % 2 === 0 ? atomMatA : atomMatB
        const atom = new THREE.Mesh(atomGeo, mat)
        atom.position.copy(pos)
        group.add(atom)

        const bond = new THREE.Mesh(bondGeo, bondMat)
        bond.position.copy(pos.clone().multiplyScalar(0.5))
        bond.scale.y = pos.length()
        bond.lookAt(pos)
        bond.rotateX(Math.PI / 2)
        group.add(bond)
      })

      scene.add(new THREE.AmbientLight(0x404060, 1.4))
      const key = new THREE.DirectionalLight(0x9dbdff, 2.5)
      key.position.set(15, 20, 25)
      scene.add(key)
      const fill = new THREE.DirectionalLight(0x1fd3b0, 1.2)
      fill.position.set(-20, -10, 10)
      scene.add(fill)
      const rim = new THREE.PointLight(0x9682ff, 2.5, 80)
      rim.position.set(0, 0, -20)
      scene.add(rim)

      // Drag-to-rotate
      const canvas = canvasRef.current
      const onDown = (e: PointerEvent) => {
        dragRef.current.active = true
        dragRef.current.lastX = e.clientX
        dragRef.current.lastY = e.clientY
        canvas?.setPointerCapture(e.pointerId)
      }
      const onMove = (e: PointerEvent) => {
        if (!dragRef.current.active) return
        const dx = e.clientX - dragRef.current.lastX
        const dy = e.clientY - dragRef.current.lastY
        dragRef.current.lastX = e.clientX
        dragRef.current.lastY = e.clientY
        dragRef.current.velX = (dx / 120) * 2
        dragRef.current.velY = (dy / 120) * 2
      }
      const onUp = (e: PointerEvent) => {
        dragRef.current.active = false
        canvas?.releasePointerCapture(e.pointerId)
      }
      canvas?.addEventListener('pointerdown', onDown)
      canvas?.addEventListener('pointermove', onMove)
      canvas?.addEventListener('pointerup', onUp)
      canvas?.addEventListener('pointercancel', onUp)

      return () => {
        canvas?.removeEventListener('pointerdown', onDown)
        canvas?.removeEventListener('pointermove', onMove)
        canvas?.removeEventListener('pointerup', onUp)
        canvas?.removeEventListener('pointercancel', onUp)
        group.traverse((obj) => {
          if (obj instanceof THREE.Mesh) obj.geometry.dispose()
        })
        coreMat.dispose()
        atomMatA.dispose()
        atomMatB.dispose()
        bondMat.dispose()
        coreGeo.dispose()
        atomGeo.dispose()
        bondGeo.dispose()
        scene.remove(group)
      }
    },
    onRender: (_scene, _camera, delta) => {
      const group = groupRef.current
      if (!group) return
      const drag = dragRef.current

      if (drag.active) {
        rotRef.current.y += drag.velX
        rotRef.current.x += drag.velY
        drag.velX *= 0.92
        drag.velY *= 0.92
      } else if (delta > 0) {
        rotRef.current.y += delta * 0.25 // gentle auto-spin
      }

      // Clamp tilt
      rotRef.current.x = Math.max(-Math.PI / 3, Math.min(Math.PI / 3, rotRef.current.x))
      group.rotation.x = rotRef.current.x
      group.rotation.y = rotRef.current.y
    },
  })

  return (
    <canvas
      ref={canvasRef}
      className={className}
      role="img"
      aria-label={ariaLabel}
      style={{ width: '100%', height: '100%', display: 'block', cursor: 'grab', touchAction: 'none' }}
    />
  )
}
