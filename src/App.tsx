import { useCallback, useState } from 'react'
import { AnimatePresence, MotionConfig, motion } from 'motion/react'
import FloatingHearts from './components/common/FloatingHearts'
import LoadingScreen from './components/common/LoadingScreen'
import Navbar from './components/layout/Navbar'
import Homepage from './components/layout/Homepage'
import MusicModal from './features/music/MusicModal'
import PhotoModal from './features/memories/PhotoModal'
import LetterModal from './features/letter/LetterModal'
import BirthdayModal from './features/birthday/BirthdayModal'
import { useModal } from './hooks/useModal'

/**
 * App only decides two things: whether the loading curtain is still up, and
 * which popup (if any) is open. Each feature owns everything inside its popup.
 */
export default function App() {
  const [isLoading, setIsLoading] = useState(true)
  const { activeModal, openModal, closeModal } = useModal()

  const handleLoaded = useCallback(() => setIsLoading(false), [])

  return (
    <MotionConfig reducedMotion="user">
      <div className="home-wash relative min-h-[100svh] text-ink">
        {/* slow, low-opacity hearts & sparkles drifting behind the page */}
        <div className="pointer-events-none fixed inset-0 z-0" aria-hidden="true">
          <FloatingHearts count={18} />
        </div>

        <AnimatePresence>
          {isLoading && <LoadingScreen key="loading-screen" onFinished={handleLoaded} />}
        </AnimatePresence>

        {!isLoading && (
          <motion.div
            key="home"
            className="relative z-10 flex min-h-[100svh] flex-col"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.55, ease: 'easeOut' }}
          >
            <Navbar />
            <Homepage onOpen={openModal} />
          </motion.div>
        )}

        <AnimatePresence>
          {activeModal === 'music' && <MusicModal key="music" onClose={closeModal} />}
          {activeModal === 'memories' && <PhotoModal key="memories" onClose={closeModal} />}
          {activeModal === 'letter' && <LetterModal key="letter" onClose={closeModal} />}
          {activeModal === 'birthday' && <BirthdayModal key="birthday" onClose={closeModal} />}
        </AnimatePresence>
      </div>
    </MotionConfig>
  )
}
