import { useCallback, useRef, useState } from 'react'
import { AnimatePresence } from 'motion/react'
import Modal from '../../components/common/Modal'
import PhotoHeader from './PhotoHeader'
import PhotoGallery from './PhotoGallery'
import PhotoViewer from './PhotoViewer'
import { memories } from './memoriesData'

interface PhotoModalProps {
  onClose: () => void
}

/** Memories album popup: scrollable Polaroid gallery + full-screen viewer. */
export default function PhotoModal({ onClose }: PhotoModalProps) {
  const [viewerIndex, setViewerIndex] = useState<number | null>(null)
  const lastViewedRef = useRef<number | null>(null)

  const openViewer = (index: number) => {
    lastViewedRef.current = index
    setViewerIndex(index)
  }

  const navigateViewer = useCallback((index: number) => {
    lastViewedRef.current = index
    setViewerIndex(index)
  }, [])

  const closeViewer = useCallback(() => {
    const last = lastViewedRef.current
    setViewerIndex(null)
    if (last !== null) {
      requestAnimationFrame(() => {
        document.querySelector<HTMLElement>(`[data-photo-index="${last}"]`)?.focus({ preventScroll: true })
      })
    }
  }, [])

  return (
    <Modal onClose={onClose} labelledBy="memories-title" tone="blush" className="max-w-5xl" paused={viewerIndex !== null}>
      <div className="flex min-h-0 flex-1 flex-col">
        <PhotoHeader count={memories.length} />
        <div className="scroll-soft min-h-0 flex-1 overflow-y-auto px-3.5 pt-4 pb-5 sm:px-8 sm:pt-5 sm:pb-8">
          <PhotoGallery photos={memories} onSelect={openViewer} />
        </div>
      </div>

      <AnimatePresence>
        {viewerIndex !== null && (
          <PhotoViewer
            photos={memories}
            index={viewerIndex}
            onClose={closeViewer}
            onNavigate={navigateViewer}
          />
        )}
      </AnimatePresence>
    </Modal>
  )
}
