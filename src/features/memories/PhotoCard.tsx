import type { CSSProperties } from 'react'
import { Expand, Heart } from 'lucide-react'
import type { Memory } from '../../types'

interface PhotoCardProps {
  photo: Memory
  index: number
  onOpen: () => void
}

const TILTS = [-1.7, 1.3, -0.9, 1.6, 1.1, -1.4, 0.8, -0.7]
const TAPES = ['#f9c6d4', '#fbd6b8', '#e6d0f5', '#fbe3a8']

/** One Polaroid-framed photo thumbnail. */
export default function PhotoCard({ photo, index, onOpen }: PhotoCardProps) {
  return (
    <button
      type="button"
      onClick={onOpen}
      data-photo-index={index}
      aria-label={`Open photo: ${photo.caption}`}
      style={{ '--tilt': `${TILTS[index % TILTS.length]}deg` } as CSSProperties}
      className="polaroid group relative block w-full rounded-[1.05rem] bg-white p-2 pb-2.5 text-left shadow-[0_16px_30px_-18px_rgba(160,60,95,0.5)] ring-1 ring-rose-100/80 hover:shadow-[0_24px_40px_-18px_rgba(160,60,95,0.55)] sm:rounded-[1.2rem] sm:p-2.5 sm:pb-3"
    >
      {/* washi tape */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-2 left-1/2 z-10 h-4 w-10 -translate-x-1/2 -rotate-3 rounded-[3px] opacity-80 shadow-sm sm:w-12"
        style={{
          backgroundColor: TAPES[index % TAPES.length],
          backgroundImage:
            'repeating-linear-gradient(115deg, rgba(255,255,255,0.5) 0 4px, rgba(255,255,255,0) 4px 9px)',
        }}
      />

      <span className="relative block aspect-[4/3] overflow-hidden rounded-[0.65rem] bg-rose-50">
        <img
          src={photo.src}
          alt={photo.caption}
          loading="lazy"
          draggable={false}
          className="size-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.06]"
        />
        <span
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-rose-900/25 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />
        <span
          aria-hidden="true"
          className="absolute right-2 bottom-2 inline-flex items-center gap-1 rounded-full bg-white/85 px-2 py-1 text-[10px] font-semibold text-rose-500 opacity-90 shadow-sm backdrop-blur-sm transition duration-300 group-hover:bg-white sm:opacity-0 sm:group-hover:opacity-100"
        >
          <Expand className="size-3" />
          View
        </span>
      </span>

      <span className="mt-2 flex items-start justify-between gap-1.5 px-0.5">
        <span className="line-clamp-2 min-h-[2.3em] font-hand text-[1.18rem] leading-[1.12] text-ink sm:text-[1.35rem]">
          {photo.caption}
        </span>
        <Heart
          aria-hidden="true"
          className="mt-1 size-3 shrink-0 fill-rose-200 text-rose-200 transition-colors duration-300 group-hover:fill-rose-400 group-hover:text-rose-400"
        />
      </span>
    </button>
  )
}
