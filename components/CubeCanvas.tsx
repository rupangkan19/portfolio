'use client'
import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { Environment } from '@react-three/drei'
import { FaceId, Phase } from '@/lib/cubeConstants'
import RubikCube from './RubikCube'

interface CubeCanvasProps {
  activeFace: FaceId
  phase: Phase
  onFaceClick: (face: FaceId) => void
}

export default function CubeCanvas(props: CubeCanvasProps) {
  return (
    // The menu offers the same destinations to keyboard and screen reader users
    <div className="cube-canvas" aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0, 7], fov: 50 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        onCreated={({ gl }) => {
          gl.setClearColor(0x000000, 0)
        }}
      >
        <ambientLight intensity={0.8} />
        <directionalLight position={[5, 8, 5]} intensity={1.6} />
        <directionalLight position={[-4, -2, 3]} intensity={0.5} color="#aaccff" />
        <pointLight position={[0, 0, 6]} intensity={0.4} />

        <Suspense fallback={null}>
          <Environment preset="city" />
        </Suspense>

        <RubikCube {...props} />
      </Canvas>
    </div>
  )
}
