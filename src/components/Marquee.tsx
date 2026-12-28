import type { CSSProperties } from 'react'
import { Sparkle } from './Doodles'

const ROW_ONE = [
  'Cake',
  'Confetti',
  'Good music',
  'Big wishes',
  'Extra sprinkles',
  'Belly laughs',
  'Dance breaks',
]

const ROW_TWO = [
  'Slow mornings',
  'Brave leaps',
  'Second helpings',
  'Long lunches',
  'Silly selfies',
  'Little adventures',
  'Main character energy',
]

interface RibbonProps {
  words: string[]
  variant: 'tomato' | 'cobalt'
  direction?: 'left' | 'right'
  duration: string
  tilt: string
}

function Ribbon({ words, variant, direction = 'left', duration, tilt }: RibbonProps) {
  const bg = variant === 'tomato' ? 'bg-tomato' : 'bg-cobalt'
  return (
    <div
      className={`marquee relative left-[-4%] w-[108%] border-y-2 border-ink/15 ${bg} py-3 text-paper shadow-[0_10px_24px_-14px_rgba(30,26,21,0.5)] sm:py-3.5`}
      style={{ transform: `rotate(${tilt})` }}
    >
      <div
        className="marquee-track"
        data-direction={direction}
        style={{ '--marquee-duration': duration } as CSSProperties}
      >
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0 items-center" aria-hidden={copy === 1}>
            {words.map((word) => (
              <span
                key={word}
                className="flex items-center gap-5 px-5 text-[13px] font-bold uppercase tracking-[0.22em] sm:gap-7 sm:px-7 sm:text-[15px]"
              >
                {word}
                <Sparkle className="h-3.5 w-3.5 shrink-0 text-butter" aria-hidden="true" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

/** Two tilted, looping ribbons of good vibes between the hero and the cake. */
export function Marquee() {
  return (
    <section
      className="marquee relative z-20 -my-7 select-none overflow-hidden py-12 sm:py-14"
      aria-hidden="true"
    >
      <Ribbon words={ROW_ONE} variant="tomato" duration="34s" tilt="-1.7deg" />
      <div className="-mt-1.5 sm:-mt-2">
        <Ribbon words={ROW_TWO} variant="cobalt" direction="right" duration="40s" tilt="1.5deg" />
      </div>
    </section>
  )
}
