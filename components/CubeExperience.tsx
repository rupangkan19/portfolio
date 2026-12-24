'use client'
import { Component, ReactNode } from 'react'
import dynamic from 'next/dynamic'
import { MotionConfig } from 'framer-motion'
import { CubeProvider, useCube } from '@/context/CubeContext'
import { useSound } from '@/hooks/useSound'
import { FaceId } from '@/lib/cubeConstants'
import HeroOverlay from './ui/HeroOverlay'
import Sidebar from './ui/Sidebar'
import ContentPanel from './ui/ContentPanel'

// Only the 3D cube needs the browser; the text renders without waiting for it
const CubeCanvas = dynamic(() => import('./CubeCanvas'), { ssr: false })

// No WebGL: drop the cube and keep the rest of the site usable
class CubeBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  render() {
    return this.state.failed ? null : this.props.children
  }
}

function Scene() {
  const { phase, activeFace, navigateTo } = useCube()
  const { playClick } = useSound()

  const handleFaceClick = (face: FaceId) => {
    // The white front face is the biggest target, so it opens the projects
    const target: FaceId = face === 'identity' ? 'work' : face
    if (target === activeFace) return
    playClick()
    navigateTo(target)
  }

  return (
    <>
      <CubeBoundary>
        <CubeCanvas activeFace={activeFace} phase={phase} onFaceClick={handleFaceClick} />
      </CubeBoundary>
      <HeroOverlay visible={phase === 'hero'} />
      <Sidebar />
      <ContentPanel />
    </>
  )
}

export default function CubeExperience() {
  return (
    <MotionConfig reducedMotion="user">
      <CubeProvider>
        <main className="experience-root">
          <Scene />
        </main>
      </CubeProvider>
    </MotionConfig>
  )
}
