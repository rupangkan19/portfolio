'use client'
import { motion, AnimatePresence } from 'framer-motion'
import { useCube } from '@/context/CubeContext'
import { FACES, NAV_FACES } from '@/lib/cubeConstants'

export default function Sidebar() {
  const { phase, activeFace, navigateTo } = useCube()
  const visible = phase === 'section'

  return (
    <AnimatePresence>
      {visible && (
        <motion.aside
          initial={{ x: -80, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: -80, opacity: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="sidebar"
        >
          {/* Back button */}
          <button
            onClick={() => navigateTo('identity')}
            className="sidebar-back"
            aria-label="Home"
          >
            ← <span>Home</span>
          </button>

          {/* Section nav */}
          <nav className="sidebar-nav" aria-label="Sections">
            {NAV_FACES.map((face) => {
              const isActive = activeFace === face
              const color = FACES[face].color
              return (
                <button
                  key={face}
                  onClick={() => navigateTo(face)}
                  className={`sidebar-nav-item ${isActive ? 'active' : ''}`}
                  aria-current={isActive ? 'page' : undefined}
                  style={{ '--face': color } as React.CSSProperties}
                >
                  <span
                    className="sidebar-dot"
                    style={{ background: isActive ? color : 'transparent', borderColor: color }}
                  />
                  {FACES[face].label}
                </button>
              )
            })}
          </nav>

          {/* Cube face color indicator */}
          <div
            className="sidebar-face-indicator"
            style={{ background: FACES[activeFace]?.color ?? '#0A2463' }}
          />
        </motion.aside>
      )}
    </AnimatePresence>
  )
}
