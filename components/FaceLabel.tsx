'use client'
import { useEffect, useMemo } from 'react'
import * as THREE from 'three'
import { FACES, FaceId } from '@/lib/cubeConstants'

function drawLabel(text: string, color: string) {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 256
  const ctx = canvas.getContext('2d')!
  const family = getComputedStyle(document.documentElement).getPropertyValue('--font-space') || 'sans-serif'
  ctx.fillStyle = color
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.font = `700 56px ${family}`
  ctx.fillText(text, 128, 128, 236)
  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  texture.anisotropy = 8
  return texture
}

// Name printed on the centre sticker of a face
export default function FaceLabel({ face }: { face: FaceId }) {
  const { label, textColor, rotation } = FACES[face]
  // The white front face opens the projects, so it carries that name
  const texture = useMemo(
    () => drawLabel(face === 'identity' ? FACES.work.label : label, textColor),
    [face, label, textColor],
  )
  useEffect(() => () => texture.dispose(), [texture])

  // Undoing the rotation that brings a face to the front lands the label upright on that face
  const { position, quaternion } = useMemo(() => {
    const quaternion = new THREE.Quaternion().setFromEuler(new THREE.Euler(...rotation)).invert()
    return { quaternion, position: new THREE.Vector3(0, 0, 1.455).applyQuaternion(quaternion) }
  }, [rotation])

  return (
    <mesh position={position} quaternion={quaternion} raycast={() => null}>
      <planeGeometry args={[0.88, 0.88]} />
      <meshBasicMaterial map={texture} transparent toneMapped={false} />
    </mesh>
  )
}
