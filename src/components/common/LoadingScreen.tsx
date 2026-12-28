import { useEffect, useState } from 'react'
import { motion } from 'motion/react'
import FloatingHearts from './FloatingHearts'
import { firstName } from '../../config'

interface LoadingScreenProps {
  onFinished: () => void
}

const HEART_PATH =
  'M50 88 C20 64 4 46 4 28 C4 13 16 4 29 4 C39 4 46 10 50 19 C54 10 61 4 71 4 C84 4 96 13 96 28 C96 46 80 64 50 88 Z'

function prefersReducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

/**
 * Full-screen pastel pink curtain with drifting hearts, a beating heart and a
 * progress bar. Calls `onFinished` once the surprise is "ready" (and fades out
 * through AnimatePresence in App).
 */
export default function LoadingScreen({ onFinished }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const reduced = prefersReducedMotion()
    const duration = reduced ? 500 : 2800
    let raf = 0
    let doneTimer = 0
    const startedAt = performance.now()

    const tick = (now: number) => {
      const t = Math.min(1, (now - startedAt) / duration)
      // Ease out so the bar glides to a gentle stop at 100%.
      const eased = 1 - Math.pow(1 - t, 2.2)
      setProgress(Math.round(eased * 100))
      if (t < 1) {
        raf = requestAnimationFrame(tick)
      } else {
        doneTimer = window.setTimeout(onFinished, reduced ? 0 : 320)
      }
    }

    raf = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(raf)
      window.clearTimeout(doneTimer)
    }
  }, [onFinished])

  return (
    <motion.section
      role="status"
      aria-live="polite"
      aria-label="Preparing a little surprise for you"
      className="loading-wash fixed inset-0 z-[100] overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.025 }}
      transition={{ duration: 0.55, ease: 'easeOut' }}
    >
      <FloatingHearts count={24} />

      <div className="relative z-10 flex min-h-[100svh] flex-col items-center justify-center px-6 text-center">
        <div className="relative flex size-48 items-center justify-center sm:size-56">
          <span className="pulse-ring absolute size-32 rounded-full border border-white/80 bg-white/25 sm:size-36" />
          <span className="pulse-ring pulse-ring--late absolute size-32 rounded-full border border-white/70 bg-white/20 sm:size-36" />
          <span className="absolute size-36 rounded-full bg-rose-300/45 blur-2xl" />

          <svg viewBox="0 0 100 92" className="animate-heartbeat relative size-28 drop-shadow-[0_16px_28px_rgba(190,70,110,0.35)] sm:size-32" aria-hidden="true">
            <defs>
              <linearGradient id="loader-heart" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#ff9db6" />
                <stop offset="0.55" stopColor="#f2729a" />
                <stop offset="1" stopColor="#d94d7d" />
              </linearGradient>
            </defs>
            <path d={HEART_PATH} fill="url(#loader-heart)" />
            <path
              d="M27 18 C16 22 11 33 13 44"
              fill="none"
              stroke="rgba(255,255,255,0.6)"
              strokeWidth="6"
              strokeLinecap="round"
            />
            <path d="M66 26 C72 30 75 36 76 42" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="4" strokeLinecap="round" />
          </svg>

          {/* tiny sparkles around the heart */}
          <svg viewBox="-14 -14 28 28" className="animate-twinkle absolute -left-1 top-5 size-5 text-white sm:size-6" aria-hidden="true">
            <path
              d="M0 -12 C1.5 -4 4 -1.5 12 0 C4 1.5 1.5 4 0 12 C-1.5 4 -4 1.5 -12 0 C-4 -1.5 -1.5 -4 0 -12Z"
              fill="currentColor"
            />
          </svg>
          <svg
            viewBox="-14 -14 28 28"
            className="animate-twinkle absolute -right-2 bottom-8 size-4 text-amber-200 [animation-delay:1.2s] sm:size-5"
            aria-hidden="true"
          >
            <path
              d="M0 -12 C1.5 -4 4 -1.5 12 0 C4 1.5 1.5 4 0 12 C-1.5 4 -4 1.5 -12 0 C-4 -1.5 -1.5 -4 0 -12Z"
              fill="currentColor"
            />
          </svg>
          <svg
            viewBox="-14 -14 28 28"
            className="animate-twinkle absolute right-5 top-1 size-3 text-rose-100 [animation-delay:2s] sm:size-4"
            aria-hidden="true"
          >
            <path
              d="M0 -12 C1.5 -4 4 -1.5 12 0 C4 1.5 1.5 4 0 12 C-1.5 4 -4 1.5 -12 0 C-4 -1.5 -1.5 -4 0 -12Z"
              fill="currentColor"
            />
          </svg>
        </div>

        <p className="mt-7 font-hand text-2xl text-rose-600/90 sm:text-3xl">for {firstName}, with all my love</p>
        <h1 className="mt-1.5 max-w-md text-balance font-display text-[1.45rem] leading-snug font-medium text-ink sm:text-3xl">
          Preparing a little surprise for you...
        </h1>

        <div className="mt-8 w-56 sm:w-64">
          <div
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={progress}
            aria-label="Loading your surprise"
            className="h-2 overflow-hidden rounded-full bg-white/60 ring-1 ring-white/70"
          >
            <div
              className="h-full rounded-full bg-gradient-to-r from-rose-400 via-pink-400 to-fuchsia-300 transition-[width] duration-150 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="mt-2.5 flex items-center justify-between text-rose-500/90">
            <span className="text-[11px] font-medium tracking-[0.22em] uppercase">Loading</span>
            <span className="font-hand text-lg leading-none">{progress}%</span>
          </div>
        </div>
      </div>
    </motion.section>
  )
}
