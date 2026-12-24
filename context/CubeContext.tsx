'use client'
import { createContext, useContext, useState, useCallback, useEffect, ReactNode } from 'react'
import { FACES, FaceId, Phase } from '@/lib/cubeConstants'

interface CubeContextValue {
  phase: Phase
  activeFace: FaceId
  navigateTo: (face: FaceId) => void
}

const CubeContext = createContext<CubeContextValue | null>(null)

// Section URLs use the visible label (#projects, #story) so they can be shared
const hashFor = (face: FaceId) => (face === 'identity' ? '' : `#${FACES[face].label.toLowerCase()}`)

function faceFromHash(): FaceId {
  const hash = window.location.hash.toLowerCase()
  return (Object.keys(FACES) as FaceId[]).find((f) => hash !== '' && hashFor(f) === hash) ?? 'identity'
}

export function CubeProvider({ children }: { children: ReactNode }) {
  const [activeFace, setActiveFace] = useState<FaceId>('identity')

  useEffect(() => {
    const sync = () => setActiveFace(faceFromHash())
    sync()
    window.addEventListener('popstate', sync)
    return () => window.removeEventListener('popstate', sync)
  }, [])

  const navigateTo = useCallback((face: FaceId) => {
    setActiveFace(face)
    if (face !== faceFromHash()) {
      window.history.pushState(null, '', hashFor(face) || window.location.pathname)
    }
  }, [])

  const phase: Phase = activeFace === 'identity' ? 'hero' : 'section'

  return (
    <CubeContext.Provider value={{ phase, activeFace, navigateTo }}>
      {children}
    </CubeContext.Provider>
  )
}

export function useCube() {
  const ctx = useContext(CubeContext)
  if (!ctx) throw new Error('useCube must be used inside CubeProvider')
  return ctx
}
