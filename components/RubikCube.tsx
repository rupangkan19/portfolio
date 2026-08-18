'use client'
import { useRef, useMemo, useEffect, forwardRef, useImperativeHandle } from 'react'
import { useFrame, ThreeEvent } from '@react-three/fiber'
import * as THREE from 'three'
import gsap from 'gsap'
import Cubie from './Cubie'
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
  onAssembled: () => void
}

export interface RubikCubeHandle {
  groupRef: React.RefObject<THREE.Group | null>
}

const SECTION_SCALE = 0.38

const RubikCube = forwardRef<RubikCubeHandle, RubikCubeProps>(function RubikCube(
  { activeFace, phase, onFaceClick, onAssembled },
  ref
) {
  const groupRef = useRef<THREE.Group>(null)
  const isHovered = useRef(false)
  const isAnimating = useRef(false)

  useImperativeHandle(ref, () => ({ groupRef }))

  // Kick into hero on mount — no assembly animation, cube appears immediately
  useEffect(() => {
    const timer = setTimeout(() => {
      onAssembled()
    }, 400)
    return () => clearTimeout(timer)
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  // Animate cube position/scale when phase changes
  useEffect(() => {
    if (!groupRef.current) return
    const group = groupRef.current
    if (phase === 'hero') {
      gsap.to(group.position, { x: 0, y: 0, z: 0, duration: 0.75, ease: 'power3.inOut' })
      gsap.to(group.scale, { x: 1, y: 1, z: 1, duration: 0.75, ease: 'power3.inOut' })
    } else if (phase === 'section') {
      gsap.to(group.position, { x: -2.6, y: 1.6, z: 0, duration: 0.75, ease: 'power3.inOut' })
      gsap.to(group.scale, { x: SECTION_SCALE, y: SECTION_SCALE, z: SECTION_SCALE, duration: 0.75, ease: 'power3.inOut' })
    }
  }, [phase])

  // Animate cube rotation when activeFace changes
  useEffect(() => {
    if (!groupRef.current) return
    const target = FACES[activeFace].rotation
    const rot = groupRef.current.rotation
    isAnimating.current = true
    gsap.to(rot, {
      x: shortestAngle(rot.x, target[0]),
      y: shortestAngle(rot.y, target[1]),
      z: 0,
      duration: 0.55,
      ease: 'power3.inOut',
      onComplete: () => {
        rot.x = target[0]; rot.y = target[1]; rot.z = 0
        isAnimating.current = false
      },
    })
  }, [activeFace])

  // Idle float in hero mode — wide enough to reveal coloured side faces
  useFrame(({ clock }) => {
    if (!groupRef.current || phase !== 'hero' || isAnimating.current) return
    const t = clock.getElapsedTime()
    groupRef.current.position.y = Math.sin(t * 0.6) * 0.08
    groupRef.current.rotation.y = Math.sin(t * 0.22) * 0.45   // ±26° — shows story/skills
    groupRef.current.rotation.x = Math.sin(t * 0.17) * 0.28   // ±16° — shows life/contact
  })

  const handleCubieClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation()
    if (!groupRef.current || !e.face) return
    const localNormal = e.face.normal.clone()
    const worldQuaternion = new THREE.Quaternion()
    groupRef.current.getWorldQuaternion(worldQuaternion)
    const worldNormal = localNormal.applyQuaternion(worldQuaternion).normalize()
    onFaceClick(detectFaceFromNormal(worldNormal))
  }

  const handlePointerEnter = () => {
    if (!isHovered.current) { isHovered.current = true; document.body.style.cursor = 'grab' }
  }
  const handlePointerLeave = () => {
    isHovered.current = false; document.body.style.cursor = 'default'
  }

  const faceColorsList = useMemo(() =>
    CUBIE_POSITIONS.map(([x, y, z]) => getCubieFaceColors(x, y, z)), [])

  return (
    <group ref={groupRef}>
      {/* Invisible hitbox covering the entire cube — catches clicks in the gaps between cubies */}
      <mesh onClick={handleCubieClick} onPointerEnter={handlePointerEnter} onPointerLeave={handlePointerLeave}>
        <boxGeometry args={[3.1, 3.1, 3.1]} />
        <meshBasicMaterial transparent opacity={0} depthWrite={false} />
      </mesh>
      {CUBIE_POSITIONS.map(([x, y, z], i) => (
        <Cubie
          key={`${x}-${y}-${z}`}
          position={[x, y, z]}
          faceColors={faceColorsList[i]}
          onCubieClick={handleCubieClick}
          onPointerEnter={handlePointerEnter}
          onPointerLeave={handlePointerLeave}
        />
      ))}
    </group>
  )
})

export default RubikCube
