import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { ArrowUp, Heart } from 'lucide-react'
import { audio } from '../lib/audio'
import { burst } from '../lib/confetti'
import { Clover, Flower, Sparkle, Starburst } from './Doodles'

interface EnvelopeIntroProps {
  name: string
  onOpen: () => void
}

/**
 * The sealed envelope that greets the birthday star. Opening it starts the
 * music, lifts the flap, lets the letter rise and releases a burst of confetti
 * before handing over to the main page.
 */
export function EnvelopeIntro({ name, onOpen }: EnvelopeIntroProps) {
  const [opening, setOpening] = useState(false)
  const [letterUp, setLetterUp] = useState(false)
  const reducedMotion = useReducedMotion()
  const startedRef = useRef(false)
  const timersRef = useRef<number[]>([])

  useEffect(() => {
    const timers = timersRef.current
    return () => {
      timers.forEach((id) => window.clearTimeout(id))
    }
  }, [])

  const later = (fn: () => void, delay: number) => {
    timersRef.current.push(window.setTimeout(fn, delay))
  }

  const handleOpen = () => {
    if (startedRef.current) return
    startedRef.current = true

    audio.unlock()
    audio.playSfx('sparkle')
    setOpening(true)

    if (reducedMotion) {
      onOpen()
      return
    }

    later(() => setLetterUp(true), 330)
    later(() => {
      burst({
        x: window.innerWidth / 2,
        y: window.innerHeight * 0.42,
        angle: -90,
        spread: 115,
        count: window.innerWidth < 640 ? 70 : 105,
        power: window.innerWidth < 640 ? 13 : 16,
      })
    }, 640)
    later(() => onOpen(), 1400)
  }

  const initial = name.charAt(0).toUpperCase()

  return (
    <motion.div
      className="fixed inset-0 z-[60] flex flex-col overflow-hidden bg-[#f3ead8]"
      role="dialog"
      aria-modal="true"
      aria-label={`A birthday surprise for ${name}`}
      exit={
        reducedMotion
          ? { opacity: 0, transition: { duration: 0.2 } }
          : {
              opacity: 0,
              scale: 1.04,
              filter: 'blur(5px)',
              transition: { duration: 0.55, ease: [0.65, 0, 0.35, 1] },
            }
      }
    >
      {/* Backdrop */}
      <div className="hero-wash absolute inset-0" aria-hidden="true" />
      <div
        className="dot-grid absolute -left-6 bottom-16 hidden h-44 w-44 text-ink/20 sm:block"
        aria-hidden="true"
      />
      <div
        className="dot-grid absolute -right-6 top-24 hidden h-40 w-40 text-tomato/25 md:block"
        aria-hidden="true"
      />
      <div
        className="absolute left-1/2 top-1/2 h-[min(94vw,720px)] w-[min(94vw,720px)] -translate-x-1/2 -translate-y-[54%] rounded-full border border-ink/10 sm:border-ink/15"
        aria-hidden="true"
      />
      <div
        className="absolute left-1/2 top-1/2 h-[min(82vw,620px)] w-[min(82vw,620px)] -translate-x-1/2 -translate-y-[54%] rounded-full border border-dashed border-ink/15"
        aria-hidden="true"
      />

      <Flower
        className="absolute -left-7 top-[14%] h-28 w-28 rotate-12 opacity-90 sm:left-8 sm:h-32 sm:w-32 lg:left-24"
        petals="#f3b6c3"
        center="#f2b441"
      />
      <Flower
        className="absolute -bottom-8 -right-6 h-32 w-32 -rotate-12 opacity-90 sm:bottom-8 sm:right-8 sm:h-36 sm:w-36 lg:right-24"
        petals="#f8d570"
        center="#d94a28"
      />
      <Clover className="absolute right-[16%] top-[17%] hidden h-8 w-8 rotate-12 text-cobalt md:block" />
      <Starburst className="absolute bottom-[19%] left-[15%] hidden h-10 w-10 -rotate-12 text-tomato md:block" />
      <Sparkle className="absolute left-[26%] top-[22%] hidden h-5 w-5 text-gold lg:block" />
      <Sparkle className="absolute bottom-[28%] right-[24%] hidden h-4 w-4 text-cobalt lg:block" />

      <div className="relative z-10 mx-auto flex h-full w-full max-w-6xl flex-col px-5 py-5 sm:px-8 sm:py-7">
        <header className="flex items-center justify-between gap-3 text-[10px] font-bold uppercase tracking-[0.2em] text-ink/70 sm:text-[11px]">
          <span className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap">
            <span className="grid h-7 w-7 place-items-center rounded-full bg-ink text-butter">
              <Sparkle className="h-3.5 w-3.5" />
            </span>
            A Little Wish
          </span>
          <span className="min-w-0 truncate rounded-full border border-ink/15 bg-paper/70 px-3 py-1.5 tracking-[0.16em] whitespace-nowrap backdrop-blur-sm">
            For {name}
            <span className="hidden sm:inline"> · Special delivery</span>
          </span>
        </header>

        <div className="flex flex-1 flex-col items-center justify-center gap-5 py-3 sm:gap-7">
          <motion.div
            className="px-2 text-center"
            initial={reducedMotion ? false : { opacity: 0, y: 16 }}
            animate={opening ? { opacity: 0, y: -14 } : { opacity: 1, y: 0 }}
            transition={
              opening
                ? { duration: 0.3, ease: 'easeIn' }
                : { duration: 0.65, ease: [0.22, 1, 0.36, 1], delay: 0.08 }
            }
          >
            <p className="-rotate-1 inline-flex items-center gap-2 rounded-full bg-butter px-4 py-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-ink shadow-pop-sm sm:text-[11px]">
              <Starburst className="h-3.5 w-3.5 text-tomato" />
              You&rsquo;ve got mail
            </p>
            <h1 className="mt-4 max-w-[17ch] text-balance font-display text-[clamp(2rem,5.4vw,3.6rem)] font-semibold leading-[0.98] tracking-[-0.035em] text-ink">
              Something special is <em className="italic text-tomato">waiting</em> inside.
            </h1>
          </motion.div>
          
          {/* Mail box  */}
          <motion.button
            type="button"
            onClick={handleOpen}
            disabled={opening}
            autoFocus
            aria-label={`Open your birthday surprise, ${name}`}
            className="group relative shrink-0 rounded-[22px] p-1 disabled:cursor-default"
            initial={reducedMotion ? false : { opacity: 0, y: 24, rotate: -4, scale: 0.94 }}
            animate={{ opacity: 1, y: 1, rotate: -2, scale: 1 }}
            whileHover={opening || reducedMotion ? undefined : { y: -8, rotate: -3.4, scale: 1.018 }}
            whileTap={opening || reducedMotion ? undefined : { scale: 0.975 }}
            transition={{
              opacity: { duration: 0.5, delay: 0.18 },
              y: { type: 'spring', stiffness: 190, damping: 17, delay: 0.18 },
              rotate: { type: 'spring', stiffness: 190, damping: 17, delay: 0.18 },
              scale: { type: 'spring', stiffness: 260, damping: 18 },
            }}
          >
            <span
              className="absolute -inset-8 rounded-full bg-gold/45 blur-3xl transition-opacity duration-500 group-hover:opacity-100 sm:-inset-10"
              aria-hidden="true"
            />
            <span className="relative block" aria-hidden="true">
              <span
                className="relative block aspect-[1.48/1] w-[min(80vw,430px)]"
                style={{ perspective: '1200px' }}
              >
                {/* Envelope back / inside */}
                <span className="absolute inset-0 z-0 block overflow-hidden rounded-[16px] bg-[linear-gradient(180deg,#8c5b1d_0%,#b57925_55%,#d19531_100%)] shadow-[0_38px_65px_-28px_rgba(30,26,21,0.65)] ring-1 ring-ink/10">
                  <span className="absolute inset-x-0 bottom-0 block h-1/2 bg-gradient-to-t from-ink/30 to-transparent" />
                </span>

                {/* Flap — rotates up and over the top edge */}
                <motion.span
                  className="absolute inset-x-0 top-0 z-10 block h-[62%] origin-top [clip-path:polygon(0_0,100%_0,50%_100%)]"
                  style={{ transformPerspective: 1200 }}
                  initial={false}
                  animate={{ rotateX: opening ? 180 : 0 }}
                  transition={
                    reducedMotion
                      ? { duration: 0 }
                      : { duration: 0.58, ease: [0.55, 0, 0.35, 1] }
                  }
                >
                  <span className="block h-full w-full bg-[linear-gradient(160deg,#fbcf6b_0%,#f2b441_50%,#e3a02d_100%)]" />
                  <span className="absolute inset-x-[12%] top-[8%] block h-[2px] rounded-full bg-paper/35" />
                </motion.span>

                {/* Letter — peeks out, then rises once the flap is open */}
                <motion.span
                  className="absolute left-[6%] right-[6%] top-[10%] z-[5] block h-[88%] overflow-hidden rounded-[10px] bg-paper shadow-[0_12px_26px_-14px_rgba(30,26,21,0.55)] ring-1 ring-ink/5"
                  style={{ zIndex: letterUp ? 25 : 5 }}
                  initial={false}
                  animate={{
                    y: letterUp ? '-56%' : '0%',
                    rotate: letterUp ? -1.4 : 0,
                    opacity: letterUp ? 1 : 0,
                  }}
                  transition={
                    reducedMotion
                      ? { duration: 0 }
                      : {
                          duration: 0.72,
                          ease: [0.22, 1, 0.36, 1],
                          opacity: { duration: 0.2, delay: 0.14 },
                        }
                  }
                >
                  <span className="dot-grid absolute inset-0 block text-gold/35" />
                  <span className="relative flex h-full flex-col items-center px-4 pt-4 text-center sm:px-8 sm:pt-5">
                    <span className="font-hand text-[1.15rem] leading-none text-tomato sm:text-[1.4rem]">
                      a little note for
                    </span>
                    <span className="mt-1 block font-display text-[clamp(1.5rem,4.4vw,2.35rem)] font-bold italic leading-[1.05] tracking-[-0.02em] text-ink">
                      Happy birthday, {name}!
                    </span>
                    <span className="mt-2.5 flex w-full max-w-[17rem] items-center gap-2 text-tomato">
                      <span className="h-px flex-1 bg-ink/10" />
                      <Heart className="h-3.5 w-3.5 fill-current" />
                      <span className="h-px flex-1 bg-ink/10" />
                    </span>
                    <span className="mt-2 block max-w-[17rem] font-hand text-[clamp(1.05rem,2.7vw,1.35rem)] leading-[1.15] text-ink/70">
                      Something tells me this year is going to be a really good one.
                    </span>
                  </span>
                </motion.span>

                {/* Front pocket */}
                <span className="pointer-events-none absolute inset-0 z-30 block overflow-hidden rounded-[16px] shadow-[inset_0_0_0_1px_rgba(30,26,21,0.08)]">
                  <span className="absolute inset-0 block bg-[linear-gradient(135deg,#f8c963_0%,#f0b13f_100%)] [clip-path:polygon(0_10%,50%_57%,0_100%)]" />
                  <span className="absolute inset-0 block bg-[linear-gradient(225deg,#f2b544_0%,#e4a02d_100%)] [clip-path:polygon(100%_10%,50%_57%,100%_100%)]" />
                  <span className="absolute inset-0 block bg-[linear-gradient(180deg,#f9cc66_0%,#edac38_100%)] [clip-path:polygon(0_100%,50%_49%,100%_100%)]" />
                  <span className="absolute inset-0 block bg-gradient-to-b from-white/25 via-transparent to-transparent opacity-70 [clip-path:polygon(0_100%,50%_49%,100%_100%)]" />
                  {/* Airmail trim along the bottom edge */}
                  <span className="absolute inset-x-0 bottom-0 block h-[7px] bg-[repeating-linear-gradient(135deg,#fffaf0_0_9px,#d94a28_9px_18px,#fffaf0_18px_27px,#3658c9_27px_36px)] opacity-95" />
                </span>

                {/* Wax seal */}
                <motion.span
                  className="absolute left-1/2 top-[56%] z-40 -ml-[36px] -mt-[36px] grid h-[72px] w-[72px] place-items-center sm:-ml-[43px] sm:-mt-[43px] sm:h-[86px] sm:w-[86px]"
                  initial={true}
                  animate={
                    opening
                      ? { scale: 0, rotate: -40, opacity: 0, y: -14 }
                      : { scale: 1, rotate: 0, opacity: 1, y: 0 }
                  }
                  transition={{ duration: 0.28, ease: 'easeIn' }}
                >
                  <span className="animate-seal-ring absolute inset-0 block rounded-full bg-tomato/55" />
                  <span className="relative grid h-full w-full place-items-center rounded-full bg-[radial-gradient(circle_at_32%_28%,#f0704f_0%,#d94a28_46%,#a93419_100%)] text-paper shadow-[0_10px_18px_-8px_rgba(30,26,21,0.65),inset_0_0_0_1px_rgba(255,250,240,0.28)]">
                    <span className="grid h-[82%] w-[82%] place-items-center rounded-full border border-dashed border-paper/50">
                      <span className="font-display text-[1.9rem] font-bold italic leading-none sm:text-[2.25rem]">
                        {initial}
                      </span>
                    </span>
                  </span>
                </motion.span>
              </span>
            </span>
          </motion.button>

          <motion.div
            className="flex h-10 flex-col items-center justify-start gap-1"
            animate={{ opacity: opening ? 0 : 1 }}
            transition={{ duration: 0.25 }}
          >
            <span className="text-[11px] font-bold uppercase tracking-[0.26em] text-ink/65">
              {opening ? 'Opening…' : 'Tap to open'}
            </span>
            <ArrowUp className="animate-hint h-4 w-4 text-tomato" strokeWidth={2.5} />
          </motion.div>
        </div>

        <footer className="flex items-center justify-between gap-4 text-[10px] font-medium uppercase tracking-[0.18em] text-ink/50 sm:text-[11px]">
          <span className="hidden sm:inline">Warning: may cause excessive smiling</span>
          <span className="inline-flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-tomato" />
            Best enjoyed with sound on
          </span>
        </footer>
      </div>
    </motion.div>
  )
}
