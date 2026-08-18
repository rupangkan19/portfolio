'use client'
import dynamic from 'next/dynamic'

// Load the 3D experience only on the client — Three.js requires browser APIs
const CubeExperience = dynamic(() => import('@/components/CubeExperience'), {
  ssr: false,
  loading: () => (
    <div className="loader-screen">
      <div className="loader-label">Loading experience…</div>
    </div>
  ),
})

export default function Home() {
  return <CubeExperience />
}
