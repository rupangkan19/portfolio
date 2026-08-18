'use client'
import { ThreeEvent } from '@react-three/fiber'

interface CubieProps {
  position: [number, number, number]
  faceColors: string[]  // [+X, -X, +Y, -Y, +Z, -Z]
  onCubieClick: (e: ThreeEvent<MouseEvent>) => void
  onPointerEnter: () => void
  onPointerLeave: () => void
}

const ROUGHNESS_OUTER = 0.15
const ROUGHNESS_INNER = 0.9
const METALNESS = 0.05
const INNER = '#111111'

export default function Cubie({
  position,
  faceColors,
  onCubieClick,
  onPointerEnter,
  onPointerLeave,
}: CubieProps) {
  return (
    <mesh
      position={position}
      onClick={onCubieClick}
      onPointerEnter={onPointerEnter}
      onPointerLeave={onPointerLeave}
    >
      <boxGeometry args={[0.9, 0.9, 0.9]} />
      {/* R3F v9 multi-material: attach each material to its face slot */}
      <meshStandardMaterial attach="material-0" color={faceColors[0]} roughness={faceColors[0] === INNER ? ROUGHNESS_INNER : ROUGHNESS_OUTER} metalness={faceColors[0] === INNER ? 0 : METALNESS} />
      <meshStandardMaterial attach="material-1" color={faceColors[1]} roughness={faceColors[1] === INNER ? ROUGHNESS_INNER : ROUGHNESS_OUTER} metalness={faceColors[1] === INNER ? 0 : METALNESS} />
      <meshStandardMaterial attach="material-2" color={faceColors[2]} roughness={faceColors[2] === INNER ? ROUGHNESS_INNER : ROUGHNESS_OUTER} metalness={faceColors[2] === INNER ? 0 : METALNESS} />
      <meshStandardMaterial attach="material-3" color={faceColors[3]} roughness={faceColors[3] === INNER ? ROUGHNESS_INNER : ROUGHNESS_OUTER} metalness={faceColors[3] === INNER ? 0 : METALNESS} />
      <meshStandardMaterial attach="material-4" color={faceColors[4]} roughness={faceColors[4] === INNER ? ROUGHNESS_INNER : ROUGHNESS_OUTER} metalness={faceColors[4] === INNER ? 0 : METALNESS} />
      <meshStandardMaterial attach="material-5" color={faceColors[5]} roughness={faceColors[5] === INNER ? ROUGHNESS_INNER : ROUGHNESS_OUTER} metalness={faceColors[5] === INNER ? 0 : METALNESS} />
    </mesh>
  )
}
