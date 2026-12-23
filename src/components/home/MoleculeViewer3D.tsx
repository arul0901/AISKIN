import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'

export type ElementType = 'C' | 'O' | 'H' | 'N' | 'P' | 'Co'

export interface Atom3D {
  id: number
  el: ElementType
  x: number
  y: number
  z: number
}

export interface Bond3D {
  a: number
  b: number
  double?: boolean
}

interface MoleculeViewer3DProps {
  atoms: Atom3D[]
  bonds: Bond3D[]
  autoRotate: boolean
  prefersReduced: boolean
  ariaLabel: string
  zoomLevel?: number
  resetTrigger?: number
  onHoverElement?: (elementName: string | null) => void
}

const ELEMENT_NAMES: Record<ElementType, string> = {
  C: 'Carbon (C)',
  O: 'Oxygen (O)',
  N: 'Nitrogen (N)',
  H: 'Hydrogen (H)',
  P: 'Phosphorus (P)',
  Co: 'Cobalt (Co)',
}

const ATOM_RADIUS: Record<ElementType, number> = {
  C: 0.44,
  O: 0.47,
  N: 0.44,
  P: 0.5,
  Co: 0.56,
  H: 0.28,
}

const ATOM_MATERIAL_CONFIG: Record<
  ElementType,
  { color: number; roughness: number; metalness: number; clearcoat: number; clearcoatRoughness: number }
> = {
  C: { color: 0x24222c, roughness: 0.22, metalness: 0.16, clearcoat: 0.9, clearcoatRoughness: 0.12 },
  O: { color: 0xb82430, roughness: 0.16, metalness: 0.08, clearcoat: 1.0, clearcoatRoughness: 0.08 },
  N: { color: 0x2d4d7e, roughness: 0.2, metalness: 0.1, clearcoat: 0.9, clearcoatRoughness: 0.1 },
  H: { color: 0xf4f1ed, roughness: 0.24, metalness: 0.04, clearcoat: 0.95, clearcoatRoughness: 0.1 },
  P: { color: 0xc97448, roughness: 0.26, metalness: 0.35, clearcoat: 0.75, clearcoatRoughness: 0.15 },
  Co: { color: 0x702d35, roughness: 0.16, metalness: 0.52, clearcoat: 1.0, clearcoatRoughness: 0.08 },
}

export function MoleculeViewer3D({
  atoms,
  bonds,
  autoRotate,
  prefersReduced,
  ariaLabel,
  zoomLevel = 1,
  resetTrigger = 0,
  onHoverElement,
}: MoleculeViewer3DProps) {
  const mountRef = useRef<HTMLDivElement>(null)
  const [isDragging, setIsDragging] = useState(false)

  const autoRotateRef = useRef(autoRotate && !prefersReduced)
  autoRotateRef.current = autoRotate && !prefersReduced

  const zoomRef = useRef(zoomLevel)
  zoomRef.current = zoomLevel

  const onHoverRef = useRef(onHoverElement)
  onHoverRef.current = onHoverElement

  const groupRef = useRef<THREE.Group | null>(null)
  const dragStateRef = useRef({
    active: false,
    lastX: 0,
    lastY: 0,
    velX: 0,
    velY: 0,
  })

  useEffect(() => {
    if (groupRef.current) {
      groupRef.current.rotation.set(0.24, 0.42, 0.05)
      dragStateRef.current.velX = 0
      dragStateRef.current.velY = 0
    }
  }, [resetTrigger])

  useEffect(() => {
    const container = mountRef.current
    if (!container) return

    const width = container.clientWidth || 500
    const height = container.clientHeight || 500

    const scene = new THREE.Scene()

    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 100)

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    })
    const maxDpr = window.innerWidth < 768 ? 1.5 : 2
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, maxDpr))
    renderer.setSize(width, height)
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.12
    container.appendChild(renderer.domElement)

    const hemi = new THREE.HemisphereLight(0xfffaf6, 0x702d35, 0.95)
    scene.add(hemi)

    const keyLight = new THREE.DirectionalLight(0xfff6ed, 2.35)
    keyLight.position.set(5, 7, 6)
    scene.add(keyLight)

    const fillLight = new THREE.DirectionalLight(0xf7c1c1, 0.9)
    fillLight.position.set(-6, -2, 4)
    scene.add(fillLight)

    const rimLight = new THREE.DirectionalLight(0xffffff, 1.35)
    rimLight.position.set(-2, 6, -7)
    scene.add(rimLight)

    const group = new THREE.Group()
    groupRef.current = group
    const scaleFactor = 0.032

    const box = new THREE.Box3()
    const atomVectors = new Map<number, THREE.Vector3>()
    atoms.forEach((a) => {
      const v = new THREE.Vector3(a.x * scaleFactor, -a.y * scaleFactor, a.z * scaleFactor)
      atomVectors.set(a.id, v)
      box.expandByPoint(v)
    })
    const center = new THREE.Vector3()
    box.getCenter(center)
    atomVectors.forEach((v) => v.sub(center))

    const size = new THREE.Vector3()
    box.getSize(size)
    const maxDim = Math.max(size.x, size.y, size.z, 3.2)
    const baseCameraZ = maxDim * 1.82
    camera.position.set(0, 0.1, baseCameraZ)

    const disposables: Array<{ dispose: () => void }> = []
    const atomMeshes: THREE.Mesh[] = []

    const sphereGeometries = new Map<ElementType, THREE.SphereGeometry>()
    const sphereMaterials = new Map<ElementType, THREE.MeshPhysicalMaterial>()

    ;(Object.keys(ATOM_RADIUS) as ElementType[]).forEach((el) => {
      const geo = new THREE.SphereGeometry(ATOM_RADIUS[el], 40, 32)
      const mat = new THREE.MeshPhysicalMaterial(ATOM_MATERIAL_CONFIG[el])
      sphereGeometries.set(el, geo)
      sphereMaterials.set(el, mat)
      disposables.push(geo, mat)
    })

    atoms.forEach((a) => {
      const pos = atomVectors.get(a.id)!
      const mesh = new THREE.Mesh(
        sphereGeometries.get(a.el)!,
        sphereMaterials.get(a.el)!
      )
      mesh.position.copy(pos)
      mesh.userData.elementLabel = ELEMENT_NAMES[a.el]
      atomMeshes.push(mesh)
      group.add(mesh)
    })

    const bondMat = new THREE.MeshPhysicalMaterial({
      color: 0xd8d5d0,
      roughness: 0.28,
      metalness: 0.62,
      clearcoat: 0.5,
      clearcoatRoughness: 0.2,
    })
    disposables.push(bondMat)

    const upAxis = new THREE.Vector3(0, 1, 0)

    bonds.forEach((bond) => {
      const p1 = atomVectors.get(bond.a)
      const p2 = atomVectors.get(bond.b)
      if (!p1 || !p2) return

      const dir = new THREE.Vector3().subVectors(p2, p1)
      const length = dir.length()
      if (length < 0.001) return

      const mid = new THREE.Vector3().addVectors(p1, p2).multiplyScalar(0.5)
      const quat = new THREE.Quaternion().setFromUnitVectors(
        upAxis,
        dir.clone().normalize()
      )

      if (bond.double) {
        const cylGeo = new THREE.CylinderGeometry(0.09, 0.09, length, 20)
        disposables.push(cylGeo)

        const ref = Math.abs(dir.y / length) > 0.9
          ? new THREE.Vector3(1, 0, 0)
          : new THREE.Vector3(0, 1, 0)
        const perp = new THREE.Vector3()
          .crossVectors(dir, ref)
          .normalize()
          .multiplyScalar(0.12)

        const m1 = new THREE.Mesh(cylGeo, bondMat)
        m1.position.copy(mid).add(perp)
        m1.quaternion.copy(quat)

        const m2 = new THREE.Mesh(cylGeo, bondMat)
        m2.position.copy(mid).sub(perp)
        m2.quaternion.copy(quat)

        group.add(m1, m2)
      } else {
        const cylGeo = new THREE.CylinderGeometry(0.12, 0.12, length, 24)
        disposables.push(cylGeo)
        const mesh = new THREE.Mesh(cylGeo, bondMat)
        mesh.position.copy(mid)
        mesh.quaternion.copy(quat)
        group.add(mesh)
      }
    })

    group.rotation.set(0.24, 0.42, 0.05)
    scene.add(group)

    const raycaster = new THREE.Raycaster()
    const pointerNdc = new THREE.Vector2()

    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = entry.contentRect.width
        const h = entry.contentRect.height
        if (w > 0 && h > 0) {
          camera.aspect = w / h
          camera.updateProjectionMatrix()
          renderer.setSize(w, h)
        }
      }
    })
    resizeObserver.observe(container)

    let rafId = 0
    let isVisible = true
    const intersectionObserver = new IntersectionObserver(([entry]) => { isVisible = entry.isIntersecting }, { threshold: 0.05 })
    intersectionObserver.observe(container)
    const animate = () => {
      rafId = requestAnimationFrame(animate)

      // Smoothly interpolate zoom
      const targetZ = baseCameraZ / zoomRef.current
      camera.position.z += (targetZ - camera.position.z) * 0.12

      const drag = dragStateRef.current
      if (!drag.active) {
        if (Math.abs(drag.velX) > 0.0002 || Math.abs(drag.velY) > 0.0002) {
          group.rotation.y += drag.velY
          group.rotation.x = Math.max(
            -Math.PI / 2.1,
            Math.min(Math.PI / 2.1, group.rotation.x + drag.velX)
          )
          drag.velX *= 0.93
          drag.velY *= 0.93
        } else if (autoRotateRef.current) {
          group.rotation.y += 0.0045
        }
      }

      if (isVisible) { renderer.render(scene, camera) }
    }
    animate()

    const dom = renderer.domElement

    const updateHover = (clientX: number, clientY: number) => {
      if (!onHoverRef.current) return
      const rect = dom.getBoundingClientRect()
      pointerNdc.x = ((clientX - rect.left) / rect.width) * 2 - 1
      pointerNdc.y = -((clientY - rect.top) / rect.height) * 2 + 1
      raycaster.setFromCamera(pointerNdc, camera)
      const hits = raycaster.intersectObjects(atomMeshes, false)
      if (hits.length > 0) {
        onHoverRef.current(hits[0].object.userData.elementLabel as string)
      } else {
        onHoverRef.current(null)
      }
    }

    const onPointerDown = (e: PointerEvent) => {
      dom.setPointerCapture(e.pointerId)
      dragStateRef.current.active = true
      dragStateRef.current.lastX = e.clientX
      dragStateRef.current.lastY = e.clientY
      dragStateRef.current.velX = 0
      dragStateRef.current.velY = 0
      setIsDragging(true)
    }

    const onPointerMove = (e: PointerEvent) => {
      const drag = dragStateRef.current
      if (!drag.active) {
        updateHover(e.clientX, e.clientY)
        return
      }
      const dx = e.clientX - drag.lastX
      const dy = e.clientY - drag.lastY
      drag.lastX = e.clientX
      drag.lastY = e.clientY

      const rotY = dx * 0.009
      const rotX = dy * 0.009

      group.rotation.y += rotY
      group.rotation.x = Math.max(
        -Math.PI / 2.1,
        Math.min(Math.PI / 2.1, group.rotation.x + rotX)
      )

      drag.velY = rotY
      drag.velX = rotX
    }

    const onPointerUp = (e: PointerEvent) => {
      if (dom.hasPointerCapture(e.pointerId)) {
        dom.releasePointerCapture(e.pointerId)
      }
      dragStateRef.current.active = false
      setIsDragging(false)
    }

    const onPointerLeave = () => {
      if (onHoverRef.current) onHoverRef.current(null)
    }

    const onDoubleClick = () => {
      group.rotation.set(0.24, 0.42, 0.05)
      dragStateRef.current.velX = 0
      dragStateRef.current.velY = 0
    }

    dom.addEventListener('pointerdown', onPointerDown)
    dom.addEventListener('pointermove', onPointerMove)
    dom.addEventListener('pointerup', onPointerUp)
    dom.addEventListener('pointercancel', onPointerUp)
    dom.addEventListener('pointerleave', onPointerLeave)
    dom.addEventListener('dblclick', onDoubleClick)

    return () => {
      cancelAnimationFrame(rafId)
      intersectionObserver.disconnect()
      resizeObserver.disconnect()
      dom.removeEventListener('pointerdown', onPointerDown)
      dom.removeEventListener('pointermove', onPointerMove)
      dom.removeEventListener('pointerup', onPointerUp)
      dom.removeEventListener('pointercancel', onPointerUp)
      dom.removeEventListener('pointerleave', onPointerLeave)
      dom.removeEventListener('dblclick', onDoubleClick)
      disposables.forEach((d) => d.dispose())
      renderer.dispose()
      if (dom.parentNode === container) {
        container.removeChild(dom)
      }
      groupRef.current = null
    }
  }, [atoms, bonds])

  return (
    <div
      ref={mountRef}
      role="img"
      aria-label={ariaLabel}
      className={`relative h-full w-full touch-none select-none ${
        isDragging ? 'cursor-grabbing' : 'cursor-grab'
      }`}
    />
  )
}

