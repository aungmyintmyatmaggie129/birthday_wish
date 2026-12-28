import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { Flame, RotateCcw, Sparkles, Wind } from 'lucide-react'
import { audio } from '../lib/audio'
import { celebrateBig } from '../lib/confetti'
import { birthday } from '../config'
import { CANDLE_COUNT, CANDLE_TAP_SLOTS } from '../lib/cake'
import { CakeStage } from './CakeStage'
import { Starburst } from './Doodles'

export function CakeSection() {
  const [lit, setLit] = useState<boolean[]>(() => Array<boolean>(CANDLE_COUNT).fill(true))
  const [blowing, setBlowing] = useState(false)
  const [wishGranted, setWishGranted] = useState(false)
  const [hasInteracted, setHasInteracted] = useState(false)
  const [hoveredCandle, setHoveredCandle] = useState<number | null>(null)
  const [focusedCandle, setFocusedCandle] = useState<number | null>(null)
  const litRef = useRef(lit)
  const timersRef = useRef<number[]>([])
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    const timers = timersRef.current
    return () => {
      timers.forEach((id) => window.clearTimeout(id))
    }
  }, [])

  const addTimer = (fn: () => void, delay: number) => {
    const id = window.setTimeout(() => {
      timersRef.current = timersRef.current.filter((timer) => timer !== id)
      fn()
    }, delay)
    timersRef.current.push(id)
  }

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id))
    timersRef.current = []
  }

  const updateLit = (next: boolean[]) => {
    litRef.current = next
    setLit(next)
  }

  const finishWish = (delay: number) => {
    addTimer(() => {
      setBlowing(false)
      setWishGranted(true)
      addTimer(() => audio.playSfx('fanfare'), 180)
      if (!reducedMotion) celebrateBig()
    }, delay)
  }

  const blowOne = (index: number) => {
    if (blowing) return
    const current = litRef.current
    if (!current[index]) return

    const next = current.map((value, i) => (i === index ? false : value))
    updateLit(next)
    setHasInteracted(true)
    audio.playSfx('puff')

    if (next.every((value) => !value)) {
      setBlowing(true)
      finishWish(320)
    }
  }

  const blowAll = () => {
    if (blowing) return
    const litIndexes = litRef.current
      .map((value, index) => (value ? index : -1))
      .filter((index) => index >= 0)
    if (litIndexes.length === 0) return

    setBlowing(true)
    setHasInteracted(true)
    audio.playSfx('blow')

    litIndexes.forEach((candleIndex, order) => {
      const isLast = order === litIndexes.length - 1
      addTimer(
        () => {
          const current = litRef.current
          if (!current[candleIndex]) return
          const next = current.map((value, i) => (i === candleIndex ? false : value))
          updateLit(next)
          if (!isLast) audio.playSfx('puff')
          if (next.every((value) => !value)) {
            finishWish(360)
          }
        },
        260 + order * (reducedMotion ? 40 : 230),
      )
    })
  }

  const relight = () => {
    clearTimers()
    updateLit(Array<boolean>(CANDLE_COUNT).fill(true))
    setBlowing(false)
    setWishGranted(false)
    setHasInteracted(false)
    audio.playSfx('sparkle')
  }

  const litCount = lit.filter(Boolean).length
  const allOut = litCount === 0

  return (
    <section
      id="cake"
      aria-labelledby="cake-title"
      className="on-dark night-wash relative scroll-mt-16 overflow-hidden py-20 text-cream sm:py-24 lg:py-28"
    >
      {/* Night-sky decorations */}
      <div
        className="dot-grid pointer-events-none absolute -left-6 top-8 h-44 w-44 text-cream/10"
        aria-hidden="true"
      />
      <div
        className="dot-grid pointer-events-none absolute -right-8 bottom-10 h-52 w-52 text-cream/10"
        aria-hidden="true"
      />
      <Starburst
        className="animate-float-soft pointer-events-none absolute right-[8%] top-14 hidden h-8 w-8 text-gold/70 lg:block"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-24 top-1/2 h-80 w-80 -translate-y-1/2 rounded-full bg-cobalt/20 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-[1240px] gap-6 px-5 sm:px-8 lg:grid-cols-[0.82fr_1.18fr] lg:grid-rows-[auto_1fr] lg:gap-x-8 lg:gap-y-8">
        {/* Heading and copy */}
        <div className="order-1 mx-auto max-w-[34rem] text-center lg:col-start-1 lg:row-start-1 lg:mx-0 lg:self-end lg:text-left">
          <p className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.26em] text-butter">
            <Flame className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
            The main event
          </p>
          <h2
            id="cake-title"
            className="mt-5 text-balance font-display text-[clamp(2.75rem,12vw,4rem)] font-semibold leading-[0.94] tracking-[-0.035em] text-cream lg:text-[clamp(3.4rem,4.5vw,4.6rem)]"
          >
            Make a <em className="italic text-butter">wish</em>, {birthday.name}.
          </h2>
          <p className="mx-auto mt-5 max-w-[29rem] text-pretty text-[15px] leading-[1.75] text-cream/65 sm:text-base lg:mx-0">
            Three candles, one very important wish. Tap each flame — or take a deep breath and blow
            them all out at once. We won&rsquo;t tell anyone what you wished for.
          </p>
        </div>

        {/* Cake stage */}
        <div className="relative order-2 mx-auto w-full max-w-[700px] lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:max-w-none lg:self-center">
          <CakeStage
            lit={lit}
            hovered={hoveredCandle}
            focused={focusedCandle}
            className="relative z-0 block w-full"
          />

          {/* Accessible, keyboard-friendly hit areas over each candle */}
          {CANDLE_TAP_SLOTS.map((slot, index) => {
            const isLit = lit[index]
            return (
              <button
                key={index}
                type="button"
                aria-label={
                  isLit
                    ? `Blow out candle ${index + 1} of ${CANDLE_COUNT}`
                    : `Candle ${index + 1} is blown out`
                }
                aria-disabled={!isLit}
                onClick={() => blowOne(index)}
                onMouseEnter={() => setHoveredCandle(index)}
                onMouseLeave={() =>
                  setHoveredCandle((current) => (current === index ? null : current))
                }
                onFocus={() => setFocusedCandle(index)}
                onBlur={() => setFocusedCandle((current) => (current === index ? null : current))}
                className={`absolute z-10 rounded-full outline-none transition duration-200 focus-visible:ring-2 focus-visible:ring-butter focus-visible:ring-offset-4 focus-visible:ring-offset-transparent ${
                  isLit ? 'cursor-pointer' : 'cursor-default'
                }`}
                style={{
                  left: slot.left,
                  top: slot.top,
                  width: slot.width,
                  height: slot.height,
                }}
              >
                <span className="sr-only">Blow out candle {index + 1}</span>
              </button>
            )
          })}

          <motion.div
            className="pointer-events-none absolute right-1 top-1 z-20 hidden items-center gap-2 rounded-2xl rounded-br-sm border-2 border-ink/10 bg-paper px-4 py-2.5 font-hand text-xl leading-none text-ink shadow-lift sm:flex lg:right-4 lg:top-6"
            initial={false}
            animate={
              hasInteracted
                ? { opacity: 0, scale: 0.88, rotate: -1, y: -6 }
                : { opacity: 1, scale: 1, rotate: -4, y: 0 }
            }
            transition={
              hasInteracted
                ? { duration: 0.25, ease: 'easeIn' }
                : { opacity: { delay: 1, duration: 0.4 }, scale: { delay: 1, type: 'spring', stiffness: 200, damping: 15 }, rotate: { delay: 1 }, y: { delay: 1 } }
            }
          >
            psst… tap a flame!
            <Sparkles className="h-4 w-4 text-tomato" aria-hidden="true" />
          </motion.div>
        </div>

        {/* Status and controls */}
        <div className="order-3 mx-auto w-full max-w-[29rem] text-center lg:col-start-1 lg:row-start-2 lg:mx-0 lg:self-start lg:text-left">
          <div className="flex items-center justify-center gap-3 text-sm font-medium text-cream/70 lg:justify-start">
            <span className="flex gap-1.5" aria-hidden="true">
              {lit.map((isLit, index) => (
                <Flame
                  key={index}
                  className={`h-4 w-4 transition duration-300 ${
                    isLit
                      ? 'fill-gold text-gold drop-shadow-[0_0_7px_rgba(248,213,112,0.85)]'
                      : 'text-cream/20'
                  }`}
                />
              ))}
            </span>
            <span aria-live="polite">
              {litCount === 0
                ? 'All candles out — wish sent!'
                : `${litCount} ${litCount === 1 ? 'candle' : 'candles'} still glowing`}
            </span>
          </div>

          <div className="mt-5 flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-start">
            <button
              type="button"
              onClick={allOut ? relight : blowAll}
              disabled={blowing && !allOut}
              className="group inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-butter px-7 py-4 text-base font-semibold text-ink shadow-[0_0_0_6px_rgba(248,213,112,0.12),0_18px_28px_-16px_rgba(0,0,0,0.8)] transition duration-200 hover:-translate-y-1 hover:bg-gold disabled:cursor-wait disabled:opacity-80 disabled:hover:translate-y-0 sm:w-auto"
            >
              {allOut ? (
                <RotateCcw className="h-5 w-5 transition-transform duration-300 group-hover:-rotate-45" aria-hidden="true" />
              ) : (
                <Wind
                  className={`h-5 w-5 ${blowing ? 'animate-pulse' : 'transition-transform duration-300 group-hover:translate-x-0.5'}`}
                  aria-hidden="true"
                />
              )}
              {allOut ? 'Light them again' : blowing ? 'Here comes the wish…' : 'Blow out the candles'}
            </button>
            <span className="font-hand text-xl leading-none text-cream/55">
              {allOut ? 'one more time?' : 'or tap a candle'}
            </span>
          </div>

          <AnimatePresence>
            {wishGranted && (
              <motion.div
                initial={{ opacity: 0, y: 16, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.98 }}
                transition={{ type: 'spring', stiffness: 240, damping: 22 }}
                className="mt-6 rounded-[22px] border border-butter/30 bg-butter/[0.09] p-5 text-left backdrop-blur-sm"
                role="status"
              >
                <div className="flex items-start gap-3.5">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-butter text-ink">
                    <Sparkles className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-display text-xl font-semibold leading-tight text-butter">
                      Wish received by the universe.
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-cream/70">
                      Consider it handled. Now go have the year you deserve — cake first, obviously.
                    </p>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
