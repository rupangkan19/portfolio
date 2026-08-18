'use client'
import { createContext, useContext, useState, useCallback, ReactNode } from 'react'
import { FaceId, Phase } from '@/lib/cubeConstants'

interface CubeContextValue {
  phase: Phase
  activeFace: FaceId
  previousFace: FaceId | null
  navigateTo: (face: FaceId) => void
  setPhase: (phase: Phase) => void
}

const CubeContext = createContext<CubeContextValue | null>(null)

export function CubeProvider({ children }: { children: ReactNode }) {
  const [phase, setPhase] = useState<Phase>('loading')
  const [activeFace, setActiveFace] = useState<FaceId>('identity')
  const [previousFace, setPreviousFace] = useState<FaceId | null>(null)

  const navigateTo = useCallback((face: FaceId) => {
    setPreviousFace(activeFace)
    setActiveFace(face)
    if (face === 'identity') {
      setPhase('hero')
    } else {
      setPhase('section')
    }
  }, [activeFace])

  return (
    <CubeContext.Provider value={{ phase, activeFace, previousFace, navigateTo, setPhase }}>
      {children}
    </CubeContext.Provider>
  )
}

export function useCube() {
  const ctx = useContext(CubeContext)
  if (!ctx) throw new Error('useCube must be used inside CubeProvider')
  return ctx
}
