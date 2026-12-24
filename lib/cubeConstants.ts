import * as THREE from 'three'

export type FaceId = 'identity' | 'experience' | 'work' | 'story' | 'skills' | 'life' | 'contact'
export type Phase = 'hero' | 'section'

// Each face's accent color and target cube rotation to bring it front (+Z toward camera)
export const FACES: Record<FaceId, {
  label: string
  color: string
  darkColor: string
  textColor: string
  // Euler rotation (x, y, z) of the cube group to show this face
  rotation: [number, number, number]
  // World-space normal when showing this face (used for click detection)
  normal: [number, number, number]
}> = {
  identity: {
    label: 'Home',
    color: '#FAFAF8',
    darkColor: '#E0E0DC',
    textColor: '#0D0D0D',
    rotation: [0, 0, 0],
    normal: [0, 0, 1],
  },
  // Shares the white front face with the home view; grey because white accents vanish on the page
  experience: {
    label: 'Experience',
    color: '#8C8C86',
    darkColor: '#6B6B6B',
    textColor: '#0D0D0D',
    rotation: [0, 0, 0],
    normal: [0, 0, 1],
  },
  work: {
    label: 'Projects',
    color: '#D4A500',
    darkColor: '#A07A00',
    textColor: '#0D0D0D',
    rotation: [0, Math.PI, 0],
    normal: [0, 0, -1],
  },
  story: {
    label: 'Story',
    color: '#B91C1C',
    darkColor: '#8B0000',
    textColor: '#FAFAF8',
    rotation: [0, -Math.PI / 2, 0],
    normal: [1, 0, 0],
  },
  skills: {
    label: 'Skills',
    color: '#C2612E',
    darkColor: '#A04A1F',
    textColor: '#FAFAF8',
    rotation: [0, Math.PI / 2, 0],
    normal: [-1, 0, 0],
  },
  life: {
    label: 'Life',
    color: '#1B52C9',
    darkColor: '#1040A0',
    textColor: '#FAFAF8',
    rotation: [Math.PI / 2, 0, 0],
    normal: [0, 1, 0],
  },
  contact: {
    label: 'Contact',
    color: '#1A7A43',
    darkColor: '#115530',
    textColor: '#FAFAF8',
    rotation: [-Math.PI / 2, 0, 0],
    normal: [0, -1, 0],
  },
}

// Menu order
export const NAV_FACES: Exclude<FaceId, 'identity'>[] = ['work', 'experience', 'story', 'skills', 'life', 'contact']

// Face color lookup by cubie axis position
export const FACE_COLORS = {
  experience: '#FAFAF8', // +Z white
  work: '#D4A500',     // -Z yellow (opposite white)
  story: '#B91C1C',    // +X red
  skills: '#C2612E',   // -X orange (opposite red)
  life: '#1B52C9',     // +Y blue
  contact: '#1A7A43',  // -Y green (opposite blue)
  inner: '#111111',    // interior faces
}

// Map cubie grid position to face material colors [+X, -X, +Y, -Y, +Z, -Z]
export function getCubieFaceColors(gx: number, gy: number, gz: number): string[] {
  return [
    gx === 1 ? FACE_COLORS.story : FACE_COLORS.inner,    // +X
    gx === -1 ? FACE_COLORS.skills : FACE_COLORS.inner,  // -X
    gy === 1 ? FACE_COLORS.life : FACE_COLORS.inner,     // +Y
    gy === -1 ? FACE_COLORS.contact : FACE_COLORS.inner, // -Y
    gz === 1 ? FACE_COLORS.experience : FACE_COLORS.inner, // +Z
    gz === -1 ? FACE_COLORS.work : FACE_COLORS.inner,    // -Z
  ]
}

// All 26 cubie positions in the 3×3×3 grid (excluding center)
export const CUBIE_POSITIONS: Array<[number, number, number]> = (() => {
  const positions: Array<[number, number, number]> = []
  for (let x = -1; x <= 1; x++) {
    for (let y = -1; y <= 1; y++) {
      for (let z = -1; z <= 1; z++) {
        if (x === 0 && y === 0 && z === 0) continue
        positions.push([x, y, z])
      }
    }
  }
  return positions
})()

// Shortest angular path for GSAP rotation
export function shortestAngle(current: number, target: number): number {
  let delta = target - current
  while (delta > Math.PI) delta -= 2 * Math.PI
  while (delta < -Math.PI) delta += 2 * Math.PI
  return current + delta
}

// Detect which face was clicked from a world-space normal vector
export function detectFaceFromNormal(worldNormal: THREE.Vector3): FaceId {
  const dirs: Array<{ face: FaceId; n: THREE.Vector3 }> = [
    { face: 'experience', n: new THREE.Vector3(0, 0, 1) },
    { face: 'work', n: new THREE.Vector3(0, 0, -1) },
    { face: 'story', n: new THREE.Vector3(1, 0, 0) },
    { face: 'skills', n: new THREE.Vector3(-1, 0, 0) },
    { face: 'life', n: new THREE.Vector3(0, 1, 0) },
    { face: 'contact', n: new THREE.Vector3(0, -1, 0) },
  ]
  let best: FaceId = 'experience'
  let maxDot = -Infinity
  for (const { face, n } of dirs) {
    const dot = worldNormal.dot(n)
    if (dot > maxDot) { maxDot = dot; best = face }
  }
  return best
}
