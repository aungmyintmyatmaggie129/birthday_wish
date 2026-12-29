import { Heart } from 'lucide-react'
import { birthday, dateLabel, signature } from '../../config'
import { numberToWords } from '../../lib/numberToWords'

/**
 * The paper of the love letter. It scrolls inside itself on small screens so
 * the popup and its close button always stay reachable.
 */
export default function LetterContent() {
  return (
    <div className="letter-paper scroll-soft relative max-h-[min(58svh,32rem)] overflow-y-auto rounded-[1.6rem] border border-rose-100 px-5 py-7 shadow-[0_24px_46px_-24px_rgba(150,55,92,0.45)] sm:max-h-[min(60svh,34rem)] sm:rounded-[1.8rem] sm:px-10 sm:py-10">
      {/* washi tape */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-2.5 left-1/2 h-5 w-24 -translate-x-1/2 -rotate-2 rounded-[4px] bg-rose-200/80 opacity-80 shadow-sm"
        style={{
          backgroundImage:
            'repeating-linear-gradient(115deg, rgba(255,255,255,0.55) 0 6px, rgba(255,255,255,0) 6px 12px)',
        }}
      />

      <div className="mb-4 flex items-center justify-between gap-3 text-[11px] font-semibold tracking-[0.2em] text-rose-400 uppercase">
        <span>{dateLabel}</span>
        <Heart className="size-3.5 fill-rose-300 text-rose-300" aria-hidden="true" />
      </div>

      <p className="font-hand text-[1.9rem] leading-none text-rose-500 sm:text-4xl">My dearest {birthday.name},</p>

      <div className="mt-5 space-y-4 text-[0.95rem] leading-[1.8] text-ink sm:text-base sm:leading-[1.85]">
        <p>
          Happy birthday, my love. {numberToWords(birthday.age, true)} looks so beautiful on you — but honestly, you
          have made every single age look like my favourite one.
        </p>
        <p>
          Thank you for the laughter that turns ordinary days into memories, for your patience when I am being a
          little too much, and for the way your presence makes even the quietest moments feel full.
        </p>
        <p>
          I hope this year is as gentle and bright as you are. I hope you get every little thing your heart has been
          quietly wishing for — and I hope I get to stand right beside you for all of it.
        </p>
        <p>
          No matter how many birthdays we get to celebrate together, I will still be the luckiest person in the
          room, because I get to love you.
        </p>
      </div>

      <div className="mt-6 flex flex-col items-end">
        <p className="text-sm text-ink-soft">Forever yours,</p>
        <p className="mt-0.5 pr-1 font-hand text-3xl leading-none text-rose-500 sm:text-4xl">{signature}</p>
        <span className="mt-2 inline-flex items-center gap-1 text-rose-400" aria-hidden="true">
          <Heart className="size-4 fill-current" />
          <Heart className="size-2.5 fill-rose-300 text-rose-300" />
        </span>
      </div>

      <p className="mt-6 border-t border-dashed border-rose-200/80 pt-4 text-center font-hand text-xl leading-snug text-rose-500/90 sm:text-2xl">
        P.S. The best part of today is still waiting for you — close this letter and open another little surprise ♡
      </p>
    </div>
  )
}
