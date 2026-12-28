import { useEffect, useRef } from 'react'
import type { ReactNode } from 'react'
import { motion } from 'motion/react'
import CloseButton from './CloseButton'

type ModalTone = 'blush' | 'cream' | 'dreamy' | 'birthday'

interface ModalProps {
  onClose: () => void
  children: ReactNode
  /** id of the heading that names the dialog. */
  labelledBy?: string
  ariaLabel?: string
  tone?: ModalTone
  /** Extra classes for the panel (max-width, etc.). */
  className?: string
  /** Pauses Escape / backdrop dismissal and the focus trap while a nested overlay is open. */
  paused?: boolean
  /** Hide the built-in top-right close button. */
  showClose?: boolean
  closeLabel?: string
}

const TONES: Record<ModalTone, string> = {
  blush: 'bg-[linear-gradient(160deg,#fff8f6_0%,#ffedf2_55%,#ffdfea_100%)]',
  cream: 'bg-[linear-gradient(170deg,#fffdfa_0%,#fff6f2_100%)]',
  dreamy: 'bg-[linear-gradient(160deg,#fff5f9_0%,#ffe5f0_45%,#f5e3ff_100%)]',
  birthday: 'birthday-wash',
}

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'

/**
 * Shared popup shell: blurred backdrop, centred panel, entrance/exit motion
 * (fade + scale), Escape and backdrop dismissal, focus trap and scroll lock.
 * Mount it inside an <AnimatePresence> so the exit animation can play.
 */
export default function Modal({
  onClose,
  children,
  labelledBy,
  ariaLabel,
  tone = 'blush',
  className = '',
  paused = false,
  showClose = true,
  closeLabel = 'Close popup',
}: ModalProps) {
  const panelRef = useRef<HTMLDivElement>(null)

  // Lock page scrolling while the popup is open.
  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [])

  // Focus the close button on open and hand focus back to the trigger on close.
  useEffect(() => {
    const panel = panelRef.current
    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null
    const initial = panel?.querySelector<HTMLElement>('[data-modal-close]')
    ;(initial ?? panel)?.focus({ preventScroll: true })
    return () => {
      previouslyFocused?.focus?.({ preventScroll: true })
    }
  }, [])

  // Escape to dismiss + keep Tab focus inside the panel. Paused while a nested overlay is open.
  useEffect(() => {
    if (paused) return

    const handleKeyDown = (event: KeyboardEvent) => {
      const panel = panelRef.current

      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
        return
      }

      if (event.key !== 'Tab' || !panel) return
      const focusables = Array.from(panel.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
        (el) => el.getClientRects().length > 0,
      )
      if (focusables.length === 0) {
        event.preventDefault()
        panel.focus()
        return
      }
      const first = focusables[0]
      const last = focusables[focusables.length - 1]
      const active = document.activeElement

      if (event.shiftKey) {
        if (active === first || !panel.contains(active)) {
          event.preventDefault()
          last.focus()
        }
      } else if (active === last || !panel.contains(active)) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [onClose, paused])

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2.5 sm:p-6">
      <motion.div
        aria-hidden="true"
        className="absolute inset-0 bg-[#41152b]/45 backdrop-blur-[6px]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.28, ease: 'easeOut' }}
        onClick={paused ? undefined : onClose}
      />

      <motion.div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={labelledBy}
        aria-label={labelledBy ? undefined : ariaLabel}
        tabIndex={-1}
        className={`relative flex max-h-[calc(100svh-1.25rem)] w-full flex-col overflow-hidden rounded-[1.75rem] border border-white/80 text-ink shadow-panel outline-none sm:max-h-[calc(100svh-3rem)] sm:rounded-[2.25rem] ${TONES[tone]} ${className}`}
        initial={{ opacity: 0, scale: 0.94, y: 18 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 10 }}
        transition={{ type: 'spring', stiffness: 250, damping: 24, mass: 0.9 }}
      >
        {showClose && (
          <CloseButton onClick={onClose} label={closeLabel} className="absolute top-3.5 right-3.5 z-30 sm:top-4 sm:right-4" />
        )}
        {children}
      </motion.div>
    </div>
  )
}
