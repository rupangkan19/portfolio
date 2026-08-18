'use client'
import { Suspense, useRef } from 'react'
import { Canvas } from '@react-three/fiber'
import { Environment } from '@react-three/drei'
import { CubeProvider, useCube } from '@/context/CubeContext'
import { useSound } from '@/hooks/useSound'
import { FaceId } from '@/lib/cubeConstants'
import RubikCube, { RubikCubeHandle } from './RubikCube'
import HeroOverlay from './ui/HeroOverlay'
import Sidebar from './ui/Sidebar'
import ContentPanel from './ui/ContentPanel'

function Scene() {
  const { phase, activeFace, navigateTo, setPhase } = useCube()
  const { playClick } = useSound()
  const cubeRef = useRef<RubikCubeHandle>(null)

  const handleFaceClick = (face: FaceId) => {
    if (phase === 'loading' || phase === 'assembling') return
    // White (identity) and red (story) both navigate to Story
    const effectiveFace: FaceId = face === 'identity' ? 'story' : face
    if (effectiveFace === activeFace && phase === 'section') return
    playClick()
    navigateTo(effectiveFace)
  }

  const handleAssembled = () => {
    setPhase('hero')
  }

  return (
    <>
      <Canvas
        className="cube-canvas"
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

        <RubikCube
          ref={cubeRef}
          activeFace={activeFace}
          phase={phase}
          onFaceClick={handleFaceClick}
          onAssembled={handleAssembled}
        />
      </Canvas>

      <HeroOverlay visible={phase === 'hero'} />
      <Sidebar />
      <ContentPanel />
    </>
  )
}

export default function CubeExperience() {
  return (
    <CubeProvider>
      <div className="experience-root">
        <Scene />
      </div>
    </CubeProvider>
  )
}
