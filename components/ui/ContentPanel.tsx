'use client'
import { motion, AnimatePresence } from 'framer-motion'
import { useCube } from '@/context/CubeContext'
import { FACES } from '@/lib/cubeConstants'
import WorkSection from '@/components/sections/WorkSection'
import ExperienceSection from '@/components/sections/ExperienceSection'
import StorySection from '@/components/sections/StorySection'
import SkillsSection from '@/components/sections/SkillsSection'
import LifeSection from '@/components/sections/LifeSection'
import ContactSection from '@/components/sections/ContactSection'

const SECTION_MAP = {
  work: WorkSection,
  experience: ExperienceSection,
  story: StorySection,
  skills: SkillsSection,
  life: LifeSection,
  contact: ContactSection,
}

export default function ContentPanel() {
  const { phase, activeFace } = useCube()
  const visible = phase === 'section' && activeFace !== 'identity'
  const SectionComponent = SECTION_MAP[activeFace as keyof typeof SECTION_MAP]
  const accentColor = FACES[activeFace]?.color ?? '#0A2463'

  return (
    <AnimatePresence mode="wait">
      {visible && SectionComponent && (
        <motion.div
          key={activeFace}
          initial={{ x: 60, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: -40, opacity: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="content-panel"
        >
          {/* Accent bar */}
          <div
            className="content-accent-bar"
            style={{ background: accentColor }}
          />
          <div className="content-scroll">
            <SectionComponent />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
