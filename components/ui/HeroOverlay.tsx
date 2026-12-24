'use client'
import { motion, AnimatePresence } from 'framer-motion'
import { useCube } from '@/context/CubeContext'
import { FACES, FACE_COLORS, NAV_FACES } from '@/lib/cubeConstants'

export default function HeroOverlay({ visible }: { visible: boolean }) {
  const { navigateTo } = useCube()

  return (
    <AnimatePresence initial={false}>
      {visible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          className="hero-overlay"
        >
          <div className="hero-name-block">
            <p className="hero-eyebrow">Software Engineer · IIT Guwahati</p>
            <h1 className="hero-name">
              Rupangkan<br />Mazumdar
            </h1>
            <p className="hero-tagline">
              I like building apps and websites that are fun to use and useful in real life.
            </p>
            <nav className="hero-nav" aria-label="Sections">
              {NAV_FACES.map((face) => (
                <button key={face} onClick={() => navigateTo(face)} className="hero-nav-item">
                  <span className="hero-nav-dot" style={{ background: FACE_COLORS[face] }} />
                  {FACES[face].label}
                </button>
              ))}
            </nav>
          </div>
          <p className="hero-instruction">Or click a face of the cube</p>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
