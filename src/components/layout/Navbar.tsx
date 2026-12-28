import { Cake, Heart } from 'lucide-react'
import { birthday, dateLabel, firstName } from '../../config'

/** Compact sticky header: brand on the left, birthday date chip on the right. */
export default function Navbar() {
  return (
    <header className="sticky top-0 z-30 border-b border-white/60 bg-[#fff4f6]/75 backdrop-blur-xl">
      <div className="mx-auto flex h-14 w-full max-w-5xl items-center justify-between gap-3 px-4 sm:h-16 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="inline-flex items-center gap-2.5 rounded-full py-1 pr-2 text-ink transition-opacity duration-200 hover:opacity-80"
          aria-label={`Back to top — a birthday surprise for ${birthday.name}`}
        >
          <span className="grid size-9 place-items-center rounded-full bg-gradient-to-br from-rose-400 to-pink-500 text-white shadow-petal-sm">
            <Heart className="size-4 fill-current" aria-hidden="true" />
          </span>
          <span className="font-hand text-2xl leading-none sm:text-[1.7rem]">For {firstName}</span>
        </a>

        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/80 bg-white/70 px-3 py-1.5 text-xs font-medium whitespace-nowrap text-rose-600 shadow-petal-sm sm:gap-2 sm:px-4 sm:py-2 sm:text-sm">
          <Cake className="size-3.5 sm:size-4" aria-hidden="true" />
          {dateLabel}
          <span className="text-rose-300" aria-hidden="true">
            ·
          </span>
          <span>{birthday.age}</span>
        </span>
      </div>
    </header>
  )
}
