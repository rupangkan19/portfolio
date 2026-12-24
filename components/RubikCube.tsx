'use client'
import { useRef, useMemo, useEffect, useState } from 'react'
import { useFrame, useThree, ThreeEvent } from '@react-three/fiber'
import * as THREE from 'three'
import gsap from 'gsap'
import Cubie from './Cubie'
import FaceLabel from './FaceLabel'
import {
  CUBIE_POSITIONS,
  getCubieFaceColors,
  detectFaceFromNormal,
  shortestAngle,
  FACES,
  FaceId,
  Phase,
} from '@/lib/cubeConstants'

interface RubikCubeProps {
  activeFace: FaceId
  phase: Phase
  onFaceClick: (face: FaceId) => void
}

const CUBIE_COLORS = CUBIE_POSITIONS.map(([x, y, z]) => getCubieFaceColors(x, y, z))

// Quarter turns that solve the cube on load; the scramble is these undone in reverse
type Axis = 'x' | 'y' | 'z'
const SOLVE: Array<[Axis, -1 | 1, -1 | 1]> = [
  ['x', 1, 1], ['y', 1, -1], ['z', 1, 1], ['x', -1, 1], ['y', 1, 1], ['x', 1, -1],
]
const AXES: Record<Axis, THREE.Vector3> = {
  x: new THREE.Vector3(1, 0, 0),
  y: new THREE.Vector3(0, 1, 0),
  z: new THREE.Vector3(0, 0, 1),
}

const layerOf = (cubies: THREE.Mesh[], axis: Axis, layer: number) =>
  cubies.filter((c) => Math.round(c.position[axis]) === layer)

function turn(cubies: THREE.Mesh[], axis: Axis, angle: number) {
  const q = new THREE.Quaternion().setFromAxisAngle(AXES[axis], angle)
  cubies.forEach((c) => {
    c.position.applyQuaternion(q)
    c.quaternion.premultiply(q)
  })
}

const clamp = (min: number, v: number, max: number) => Math.min(max, Math.max(min, v))

// Where the cube sits, in pixels. Mirrors the panel sizes in globals.css.
function layoutFor(phase: Phase, w: number, h: number) {
  if (w <= 768) {
    return phase === 'hero'
      ? { x: w / 2, y: h * 0.27, size: Math.min(w * 0.8, h * 0.42) }
      : { x: w / 2, y: 52 + 64, size: 112 }
  }
  if (phase === 'hero') return { x: w * 0.68, y: h / 2, size: Math.min(w * 0.48, h * 0.82) }
  const sidebar = clamp(140, w * 0.16, 200)
  const gap = clamp(200, w * 0.28, 380)
  return { x: sidebar + gap / 2, y: h * 0.42, size: gap * 0.82 }
}

// On-screen width of the full-size cube at its widest idle angle, in world units
const CUBE_SPAN = 4.6

export default function RubikCube({ activeFace, phase, onFaceClick }: RubikCubeProps) {
  const layoutRef = useRef<THREE.Group>(null)
  const cubeRef = useRef<THREE.Group>(null)
  const cubiesRef = useRef<THREE.Mesh[]>([])
  const isTurning = useRef(false)
  const placed = useRef(false)
  const [solved, setSolved] = useState(false)
  const { width, height } = useThree((s) => s.size)
  const viewport = useThree((s) => s.viewport)
  const reducedMotion = useMemo(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches, [])

  // Solve on load
  useEffect(() => {
    const cubies = cubiesRef.current
    const reset = () =>
      cubies.forEach((c, i) => {
        c.position.set(...CUBIE_POSITIONS[i])
        c.quaternion.identity()
      })
    reset()
    const timeline = gsap.timeline({
      delay: 0.5,
      onComplete: () => {
        reset()
        setSolved(true)
      },
    })
    if (!reducedMotion) {
      ;[...SOLVE].reverse().forEach(([axis, layer, dir]) => {
        turn(layerOf(cubies, axis, layer), axis, (-dir * Math.PI) / 2)
      })
      SOLVE.forEach(([axis, layer, dir]) => {
        const progress = { angle: 0 }
        let last = 0
        let moving: THREE.Mesh[] = []
        timeline.to(progress, {
          angle: (dir * Math.PI) / 2,
          duration: 0.32,
          ease: 'power2.inOut',
          onStart: () => {
            moving = layerOf(cubies, axis, layer)
          },
          onUpdate: () => {
            turn(moving, axis, progress.angle - last)
            last = progress.angle
          },
        })
      })
    }
    return () => {
      timeline.kill()
    }
  }, [reducedMotion])

  // Place and size the cube for the current view
  useEffect(() => {
    const group = layoutRef.current
    if (!group) return
    const pxPerUnit = height / viewport.height
    const { x, y, size } = layoutFor(phase, width, height)
    const scale = size / (CUBE_SPAN * pxPerUnit)
    const duration = placed.current && !reducedMotion ? 0.75 : 0
    placed.current = true
    const ease = 'power3.inOut'
    gsap.to(group.position, {
      x: (x - width / 2) / pxPerUnit,
      y: (height / 2 - y) / pxPerUnit,
      duration, ease, overwrite: true,
    })
    gsap.to(group.scale, { x: scale, y: scale, z: scale, duration, ease, overwrite: true })
  }, [phase, width, height, viewport.height, reducedMotion])

  // Turn the active face to the front
  useEffect(() => {
    if (!cubeRef.current) return
    const rot = cubeRef.current.rotation
    const [x, y] = FACES[activeFace].rotation
    isTurning.current = true
    gsap.to(rot, {
      x: shortestAngle(rot.x, x),
      y: shortestAngle(rot.y, y),
      duration: reducedMotion ? 0 : 0.55,
      ease: 'power3.inOut',
      overwrite: true,
      onComplete: () => {
        rot.set(x, y, 0)
        isTurning.current = false
      },
    })
  }, [activeFace, reducedMotion])

  // Idle sway on the home screen, wide enough to reveal the coloured sides
  useFrame(({ clock }) => {
    const cube = cubeRef.current
    if (!cube || isTurning.current || reducedMotion) return
    const t = clock.getElapsedTime()
    const hero = phase === 'hero'
    const ease = (from: number, to: number) => from + (to - from) * 0.04
    cube.position.y = ease(cube.position.y, hero ? Math.sin(t * 0.6) * 0.08 : 0)
    if (!hero) return
    cube.rotation.y = ease(cube.rotation.y, Math.sin(t * 0.32) * 0.5)
    cube.rotation.x = ease(cube.rotation.x, 0.12 + Math.sin(t * 0.25) * 0.3)
  })

  const handleClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation()
    if (!cubeRef.current || !e.face) return
    const worldQuaternion = e.object.getWorldQuaternion(new THREE.Quaternion())
    const toCube = cubeRef.current.getWorldQuaternion(new THREE.Quaternion()).invert()
    // Compare in the cube's own space so the face you click is the one that opens
    const normal = e.face.normal.clone().applyQuaternion(worldQuaternion).applyQuaternion(toCube)
    onFaceClick(detectFaceFromNormal(normal))
  }

  const setCursor = (cursor: string) => () => {
    document.body.style.cursor = cursor
  }

  return (
    <group ref={layoutRef}>
      <group ref={cubeRef}>
        {/* Invisible hitbox covering the entire cube — catches clicks in the gaps between cubies */}
        <mesh onClick={handleClick} onPointerEnter={setCursor('pointer')} onPointerLeave={setCursor('default')}>
          <boxGeometry args={[3.1, 3.1, 3.1]} />
          <meshBasicMaterial transparent opacity={0} depthWrite={false} />
        </mesh>
        {CUBIE_POSITIONS.map((position, i) => (
          <Cubie
            key={position.join()}
            ref={(mesh) => {
              if (mesh) cubiesRef.current[i] = mesh
            }}
            position={position}
            faceColors={CUBIE_COLORS[i]}
          />
        ))}
        {solved && (Object.keys(FACES) as FaceId[]).map((face) => <FaceLabel key={face} face={face} />)}
      </group>
    </group>
  )
}
