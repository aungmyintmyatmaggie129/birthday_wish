import { Heart, Music2, Pause, Play } from 'lucide-react'
import type { Song } from '../../types'

interface PlaylistProps {
  songs: Song[]
  /** `null` until the listener starts something. */
  currentIndex: number | null
  isPlaying: boolean
  onSelect: (index: number) => void
}

/** Scrollable list of songs — clicking a row plays (or pauses) that track. */
export default function Playlist({ songs, currentIndex, isPlaying, onSelect }: PlaylistProps) {
  return (
    <section
      aria-label="Playlist"
      className="rounded-[1.6rem] border border-white/80 bg-white/55 p-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.9)] backdrop-blur-sm sm:p-4"
    >
      <header className="flex items-center justify-between px-1.5 pb-2.5">
        <h3 className="flex items-center gap-2 font-display text-base font-semibold text-ink">
          <Music2 className="size-4 text-rose-400" aria-hidden="true" />
          Playlist
        </h3>
        <span className="rounded-full bg-rose-100/80 px-2.5 py-0.5 text-[11px] font-semibold text-rose-500">
          {songs.length} songs
        </span>
      </header>

      <ol className="flex flex-col gap-1.5">
        {songs.map((song, index) => {
          const active = currentIndex === index
          const playingThis = active && isPlaying

          return (
            <li key={song.id}>
              <button
                type="button"
                onClick={() => onSelect(index)}
                aria-label={`${playingThis ? 'Pause' : 'Play'} ${song.title} by ${song.artist}`}
                aria-current={active ? 'true' : undefined}
                className={`group flex w-full items-center gap-3 rounded-2xl p-2 text-left transition duration-200 sm:gap-3.5 ${
                  active
                    ? 'bg-gradient-to-r from-rose-100 to-pink-50 shadow-[0_10px_22px_-16px_rgba(190,70,110,0.6)] ring-1 ring-rose-200'
                    : 'hover:bg-white/85'
                }`}
              >
                <span className="relative size-12 shrink-0 overflow-hidden rounded-xl bg-rose-100 shadow-[0_6px_14px_-8px_rgba(160,60,95,0.6)] sm:size-13">
                  <img src={song.cover} alt="" className="size-full object-cover" loading="lazy" draggable={false} />
                  {playingThis && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 grid place-items-center bg-rose-900/30 text-white"
                    >
                      <span className="eq-bars flex h-4 items-end gap-[2.5px]" data-paused="false">
                        <span className="eq-bar" />
                        <span className="eq-bar" />
                        <span className="eq-bar" />
                        <span className="eq-bar" />
                      </span>
                    </span>
                  )}
                </span>

                <span className="min-w-0 flex-1">
                  <span
                    className={`flex items-center gap-1.5 font-display text-[0.98rem] leading-snug font-semibold ${
                      active ? 'text-rose-600' : 'text-ink'
                    }`}
                  >
                    <span className="truncate">{song.title}</span>
                    {active && <Heart className="size-3 shrink-0 fill-rose-400 text-rose-400" aria-hidden="true" />}
                  </span>
                  <span className="mt-0.5 block truncate text-xs text-ink-soft sm:text-[0.8rem]">{song.artist}</span>
                </span>

                <span
                  aria-hidden="true"
                  className={`grid size-9 shrink-0 place-items-center rounded-full transition ${
                    active
                      ? 'bg-rose-500 text-white'
                      : 'bg-white/80 text-rose-400 group-hover:bg-rose-100 group-hover:text-rose-500'
                  }`}
                >
                  {playingThis ? (
                    <Pause className="size-3.5 fill-current" />
                  ) : (
                    <Play className="ml-0.5 size-3.5 fill-current" />
                  )}
                </span>
              </button>
            </li>
          )
        })}
      </ol>

      <p className="mt-3 px-1.5 text-center text-[11px] leading-relaxed text-ink-faint">
        The music stops on its own when you close this album.
      </p>
    </section>
  )
}
