'use client'
import { motion, AnimatePresence } from 'framer-motion'

interface HeroOverlayProps {
  visible: boolean
}

export default function HeroOverlay({ visible }: HeroOverlayProps) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="hero-overlay"
        >
          {/* Top-left name block */}
          <div className="hero-name-block">
            <motion.div
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.1, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="hero-eyebrow"
            >
              Software Engineer · IIT Guwahati
            </motion.div>
            <motion.h1
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="hero-name"
            >
              Rupangkan<br />Mazumdar
            </motion.h1>
            <motion.p
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.6, ease: 'easeOut' }}
              className="hero-tagline"
            >
              A resilient dreamer. Always solving.
            </motion.p>
          </div>

          {/* Bottom instruction */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 0.8 }}
            className="hero-instruction"
          >
            <span className="instruction-dot" />
            Click any face to explore
          </motion.div>

          {/* Bottom-right location */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.6 }}
            className="hero-location"
          >
            Adobe Intern · IIT Guwahati · Tezpur, Assam
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
