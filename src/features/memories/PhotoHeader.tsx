import { Camera, Heart } from 'lucide-react'

interface PhotoHeaderProps {
  count: number
}

/** Title block for the memories popup. */
export default function PhotoHeader({ count }: PhotoHeaderProps) {
  return (
    <header className="flex items-start gap-3 px-5 pt-5 pr-16 sm:px-8 sm:pt-7 sm:pr-20">
      <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-orange-300 to-rose-400 text-white shadow-petal-sm sm:size-12">
        <Camera className="size-5.5 sm:size-6" aria-hidden="true" />
      </span>
      <div className="min-w-0 flex-1">
        <p className="font-hand text-xl leading-none text-orange-500 sm:text-2xl">a few moments I keep close</p>
        <div className="mt-0.5 flex flex-wrap items-center gap-x-3 gap-y-1">
          <h2 id="memories-title" className="font-display text-xl leading-tight font-semibold text-ink sm:text-2xl">
            Memories Album
          </h2>
          <span className="inline-flex items-center gap-1 rounded-full bg-white/75 px-2.5 py-0.5 text-[11px] font-semibold text-rose-500 ring-1 ring-rose-100">
            {count} photos
            <Heart className="size-2.5 fill-rose-400 text-rose-400" aria-hidden="true" />
          </span>
        </div>
        <p className="mt-1.5 text-xs leading-relaxed text-ink-soft sm:text-sm">
          Tap a Polaroid to open it full screen — then browse with the arrows.
        </p>
      </div>
    </header>
  )
}
