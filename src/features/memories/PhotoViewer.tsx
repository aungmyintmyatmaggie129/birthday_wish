import { useCallback, useEffect, useRef } from 'react'
import type { TouchEvent as ReactTouchEvent } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'motion/react'
import { ChevronLeft, ChevronRight, Heart, X } from 'lucide-react'
import type { Memory } from '../../types'

interface PhotoViewerProps {
  photos: Memory[]
  index: number
  onClose: () => void
  onNavigate: (index: number) => void
}

/**
 * Full-screen photo viewer rendered in a portal above the gallery popup.
 * Supports arrow keys, Escape, on-screen buttons and left/right swipe.
 */
export default function PhotoViewer({ photos, index, onClose, onNavigate }: PhotoViewerProps) {
  const photo = photos[index]
  const dialogRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const touchStartX = useRef<number | null>(null)
  const touchStartY = useRef<number | null>(null)

  const goPrev = useCallback(
    () => onNavigate((index - 1 + photos.length) % photos.length),
    [index, onNavigate, photos.length],
  )
  const goNext = useCallback(
    () => onNavigate((index + 1) % photos.length),
    [index, onNavigate, photos.length],
  )

  useEffect(() => {
    closeRef.current?.focus({ preventScroll: true })
  }, [])

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        event.stopPropagation()
        onClose()
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault()
        goPrev()
      } else if (event.key === 'ArrowRight') {
        event.preventDefault()
        goNext()
      }
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [goPrev, goNext, onClose])

  const handleTouchStart = (event: ReactTouchEvent<HTMLDivElement>) => {
    const touch = event.touches[0]
    touchStartX.current = touch.clientX
    touchStartY.current = touch.clientY
  }

  const handleTouchEnd = (event: ReactTouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null || touchStartY.current === null) return
    const touch = event.changedTouches[0]
    const dx = touch.clientX - touchStartX.current
    const dy = touch.clientY - touchStartY.current
    touchStartX.current = null
    touchStartY.current = null
    if (Math.abs(dx) < 48 || Math.abs(dx) < Math.abs(dy) * 1.2) return
    if (dx < 0) goNext()
    else goPrev()
  }

  if (!photo) return null

  return createPortal(
    <motion.div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={`Photo ${index + 1} of ${photos.length}: ${photo.caption}`}
      className="fixed inset-0 z-[80] flex flex-col bg-[#26101d]/94 text-white backdrop-blur-md"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25, ease: 'easeOut' }}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <header className="relative z-10 flex items-center justify-between gap-3 px-4 pt-4 sm:px-6 sm:pt-5">
        <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-2 text-xs font-semibold tracking-wider text-white/90 ring-1 ring-white/15 backdrop-blur-md">
          <Heart className="size-3.5 fill-rose-300 text-rose-300" aria-hidden="true" />
          {index + 1} / {photos.length}
        </span>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close photo viewer"
          className="grid size-11 place-items-center rounded-full bg-white/12 text-white ring-1 ring-white/20 backdrop-blur-md transition duration-200 hover:rotate-90 hover:bg-white/25 active:scale-90 focus-visible:outline-white"
        >
          <X className="size-5" strokeWidth={2.4} aria-hidden="true" />
        </button>
      </header>

      <div
        className="relative flex min-h-0 flex-1 items-center justify-center px-3 py-3 sm:px-20 sm:py-4"
        onClick={(event) => {
          if (event.target === event.currentTarget) onClose()
        }}
      >
        <AnimatePresence mode="wait">
          <motion.img
            key={photo.id}
            src={photo.src}
            alt={photo.caption}
            draggable={false}
            initial={{ opacity: 0, scale: 0.93 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none max-h-full max-w-full rounded-xl object-contain shadow-[0_30px_70px_-20px_rgba(0,0,0,0.7)] select-none sm:rounded-2xl"
          />
        </AnimatePresence>

        <button
          type="button"
          onClick={goPrev}
          aria-label="Previous photo"
          className="absolute top-1/2 left-2 z-10 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-white/12 text-white ring-1 ring-white/20 backdrop-blur-md transition duration-200 hover:scale-105 hover:bg-white/25 active:scale-95 focus-visible:outline-white sm:left-4 sm:size-12"
        >
          <ChevronLeft className="size-6" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={goNext}
          aria-label="Next photo"
          className="absolute top-1/2 right-2 z-10 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-white/12 text-white ring-1 ring-white/20 backdrop-blur-md transition duration-200 hover:scale-105 hover:bg-white/25 active:scale-95 focus-visible:outline-white sm:right-4 sm:size-12"
        >
          <ChevronRight className="size-6" aria-hidden="true" />
        </button>
      </div>

      <footer className="relative z-10 px-6 pb-[max(1.25rem,env(safe-area-inset-bottom))] text-center sm:pb-7">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={photo.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.25 }}
          >
            <p className="font-hand text-2xl leading-tight text-rose-100 sm:text-3xl">{photo.caption}</p>
            {photo.date && (
              <p className="mt-1 text-[11px] font-medium tracking-[0.18em] text-rose-200/70 uppercase sm:text-xs">
                {photo.date}
              </p>
            )}
          </motion.div>
        </AnimatePresence>
        <p className="mt-3 hidden items-center justify-center gap-3 text-[11px] text-rose-100/50 sm:flex">
          <span>← → browse</span>
          <span aria-hidden="true">·</span>
          <span>Esc to close</span>
        </p>
      </footer>
    </motion.div>,
    document.body,
  )
}
