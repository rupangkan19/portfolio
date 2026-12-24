'use client'
import { Ref } from 'react'
import type { Mesh } from 'three'

interface CubieProps {
  ref?: Ref<Mesh>
  position: [number, number, number]
  faceColors: string[]  // [+X, -X, +Y, -Y, +Z, -Z]
}

const INNER = '#111111'

export default function Cubie({ ref, position, faceColors }: CubieProps) {
  return (
    // Clicks are handled by the hitbox around the whole cube
    <mesh ref={ref} position={position} raycast={() => null}>
      <boxGeometry args={[0.9, 0.9, 0.9]} />
      {/* R3F v9 multi-material: attach each material to its face slot */}
      {faceColors.map((color, i) => (
        <meshStandardMaterial
          key={i}
          attach={`material-${i}`}
          color={color}
          roughness={color === INNER ? 0.9 : 0.15}
          metalness={color === INNER ? 0 : 0.05}
        />
      ))}
    </mesh>
  )
}
