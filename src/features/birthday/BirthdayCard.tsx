import { useEffect, useState } from 'react'
import type { CSSProperties } from 'react'
import { motion } from 'motion/react'
import { Heart, Sparkles } from 'lucide-react'
import { birthday, dateLabel, signature } from '../../config'

interface Floater {
  left: string
  top: string
  size: number
  delay: string
  duration: string
  kind: 'heart' | 'spark'
  color: string
  rot: number
  opacity: number
}

const FLOATERS: Floater[] = [
  { left: '-7%', top: '14%', size: 24, delay: '0s', duration: '5.6s', kind: 'heart', color: '#f58ca6', rot: -14, opacity: 0.9 },
  { left: '95%', top: '24%', size: 17, delay: '1.1s', duration: '6.2s', kind: 'heart', color: '#f7a8bd', rot: 16, opacity: 0.85 },
  { left: '89%', top: '74%', size: 21, delay: '0.5s', duration: '5.1s', kind: 'spark', color: '#ffd27a', rot: 8, opacity: 0.95 },
  { left: '-3%', top: '72%', size: 15, delay: '1.6s', duration: '5.9s', kind: 'spark', color: '#e9b1f0', rot: -10, opacity: 0.9 },
  { left: '7%', top: '2%', size: 13, delay: '0.9s', duration: '6.4s', kind: 'spark', color: '#ffffff', rot: 0, opacity: 0.9 },
  { left: '83%', top: '5%', size: 13, delay: '1.9s', duration: '5.3s', kind: 'heart', color: '#ffb3c6', rot: 18, opacity: 0.9 },
  { left: '47%', top: '-5%', size: 12, delay: '2.3s', duration: '5.8s', kind: 'spark', color: '#ffd27a', rot: 0, opacity: 0.85 },
]

const SPARK_PATH =
  'M0 -12 C1.5 -4 4 -1.5 12 0 C4 1.5 1.5 4 0 12 C-1.5 4 -4 1.5 -12 0 C-4 -1.5 -1.5 -4 0 -12Z'
const HEART_PATH =
  'M50 88 C20 64 4 46 4 28 C4 13 16 4 29 4 C39 4 46 10 50 19 C54 10 61 4 71 4 C84 4 96 13 96 28 C96 46 80 64 50 88 Z'

/**
 * Two-faced birthday card. The whole card gently floats (CSS keyframes) while
 * the inner wrapper does a 3D flip from the cover to the message. It flips
 * automatically after a beat, or right away when the cover is tapped.
 */
export default function BirthdayCard() {
  const [flipped, setFlipped] = useState(false)

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const timer = window.setTimeout(() => setFlipped(true), reduced ? 250 : 950)
    return () => window.clearTimeout(timer)
  }, [])

  return (
    <div className="relative mx-auto w-full max-w-[21.5rem] sm:max-w-[23rem]">
      {/* floating hearts & sparkles around the card */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {FLOATERS.map((f, index) => (
          <span
            key={index}
            className="birthday-spark absolute"
            style={
              {
                left: f.left,
                top: f.top,
                width: `${f.size}px`,
                height: `${f.size}px`,
                color: f.color,
                '--hf-duration': f.duration,
                '--hf-delay': f.delay,
                '--hf-rot': `${f.rot}deg`,
                '--hf-opacity': f.opacity,
              } as CSSProperties
            }
          >
            {f.kind === 'heart' ? (
              <svg viewBox="0 0 100 92" className="size-full drop-shadow-[0_4px_6px_rgba(200,80,120,0.2)]">
                <path d={HEART_PATH} fill="currentColor" />
              </svg>
            ) : (
              <svg viewBox="-14 -14 28 28" className="size-full">
                <path d={SPARK_PATH} fill="currentColor" />
              </svg>
            )}
          </span>
        ))}
      </div>

      {/* gentle continuous float */}
      <div className="animate-float-card">
        <div className="flip-scene">
          <motion.div
            className="flip-card"
            initial={false}
            animate={{ rotateY: flipped ? 180 : 0 }}
            transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Cover */}
            <div className="flip-face flip-face--front">
              <button
                type="button"
                onClick={() => setFlipped(true)}
                aria-label="Flip the birthday card to read your birthday message"
                className="group relative flex h-full min-h-[25rem] w-full flex-col items-center justify-center overflow-hidden rounded-[1.9rem] bg-gradient-to-br from-[#ff9db6] via-[#f47da2] to-[#d95a8b] px-6 py-10 text-center text-white shadow-petal ring-1 ring-white/60 sm:min-h-[27rem] sm:px-8 sm:py-12"
              >
                <span
                  aria-hidden="true"
                  className="absolute -top-10 -right-10 size-40 rounded-full bg-white/15 blur-sm"
                />
                <span
                  aria-hidden="true"
                  className="absolute -bottom-12 -left-10 size-44 rounded-full bg-rose-900/15 blur-md"
                />
                <span
                  aria-hidden="true"
                  className="dot-texture pointer-events-none absolute inset-0 opacity-25"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-3 rounded-[1.4rem] border border-dashed border-white/35"
                />

                <span className="relative inline-flex items-center gap-1.5 rounded-full bg-white/20 px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.22em] uppercase ring-1 ring-white/35">
                  <Sparkles className="size-3.5" aria-hidden="true" />
                  For you
                </span>
                <span className="relative mt-5 font-hand text-3xl leading-none text-rose-50">
                  a little card for
                </span>
                <span className="relative mt-1.5 max-w-full text-balance font-display text-[1.85rem] leading-[1.08] font-semibold break-words sm:text-[2.1rem]">
                  {birthday.name}
                </span>
                <span className="relative mt-6 grid size-16 place-items-center rounded-full bg-white/20 ring-1 ring-white/40 transition-transform duration-500 group-hover:scale-110">
                  <Heart className="size-8 fill-white" aria-hidden="true" />
                </span>
                <span className="relative mt-6 inline-flex items-center gap-1.5 text-xs font-medium text-white/90">
                  <Sparkles className="size-3.5" aria-hidden="true" />
                  Tap to open
                </span>
              </button>
            </div>

            {/* Inside of the card */}
            <div className="flip-face flip-face--back">
              <article className="relative flex h-full min-h-[25rem] w-full flex-col items-center overflow-hidden rounded-[1.9rem] border border-rose-100 bg-[linear-gradient(170deg,#fffdf9_0%,#fff2f0_52%,#ffe6ee_100%)] px-5 py-7 text-center text-ink shadow-petal sm:min-h-[27rem] sm:px-7 sm:py-8">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-2.5 rounded-[1.45rem] border border-dashed border-rose-200/90"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-12 -right-12 size-36 rounded-full bg-rose-100/70 blur-xl"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-12 -left-12 size-36 rounded-full bg-amber-100/60 blur-xl"
                />

                <p className="relative font-hand text-2xl leading-none text-rose-500">
                  {dateLabel} · Chapter {birthday.age}
                </p>
                <Heart className="relative mt-2 size-4 fill-rose-300 text-rose-300" aria-hidden="true" />

                <h2
                  id="birthday-title"
                  className="relative mt-2 text-balance font-display text-[1.65rem] leading-[1.08] font-semibold break-words text-ink sm:text-[1.95rem]"
                >
                  Happy Birthday,{' '}
                  <span className="text-gradient-rose pr-1 font-medium italic">{birthday.name}</span>!
                </h2>

                <p className="relative mt-3 text-[0.9rem] leading-relaxed text-ink-soft sm:text-[0.95rem]">
                  May this year bring you quiet mornings, loud laughter and every little thing you have been wishing
                  for. Thank you for being the softest, sweetest part of my world. Here&rsquo;s to {birthday.age} —
                  and to every birthday we get to celebrate side by side.
                </p>

                <img
                  src="/images/decorations/cake.svg"
                  alt=""
                  aria-hidden="true"
                  draggable={false}
                  className="relative mt-2 h-24 w-auto drop-shadow-[0_10px_16px_rgba(190,90,120,0.25)] sm:h-28"
                />

                <p className="relative mt-1 text-xs text-ink-soft">Forever yours,</p>
                <p className="relative font-hand text-[1.7rem] leading-none text-rose-500">{signature}</p>

                <span className="relative mt-3 inline-flex items-center gap-1.5 text-rose-400" aria-hidden="true">
                  <Heart className="size-3.5 fill-current" />
                  <Heart className="size-2.5 fill-rose-300 text-rose-300" />
                  <Heart className="size-3.5 fill-current" />
                </span>
              </article>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
