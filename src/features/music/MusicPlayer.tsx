import { Heart, LoaderCircle, Pause, Play, SkipBack, SkipForward } from 'lucide-react'
import type { Song } from '../../types'

interface MusicPlayerProps {
  song: Song
  trackNumber: number
  total: number
  /** True once the listener has started a track (nothing plays on open). */
  isActive: boolean
  isPlaying: boolean
  isLoading: boolean
  time: number
  duration: number
  error: string | null
  onTogglePlay: () => void
  onPrev: () => void
  onNext: () => void
  onSeek: (time: number) => void
}

function formatTime(seconds: number) {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00'
  const whole = Math.floor(seconds)
  const minutes = Math.floor(whole / 60)
  const secs = whole % 60
  return `${minutes}:${String(secs).padStart(2, '0')}`
}

/** Now-playing artwork, seek bar and transport controls. */
export default function MusicPlayer({
  song,
  trackNumber,
  total,
  isActive,
  isPlaying,
  isLoading,
  time,
  duration,
  error,
  onTogglePlay,
  onPrev,
  onNext,
  onSeek,
}: MusicPlayerProps) {
  const progress = duration > 0 ? Math.min(100, Math.max(0, (time / duration) * 100)) : 0
  const canSeek = isActive && duration > 0
  const sliderMax = duration > 0 ? duration : 1
  const sliderValue = canSeek ? Math.min(time, duration) : 0

  let statusLine = 'Press play whenever you are ready — no rush.'
  if (error) statusLine = ''
  else if (isActive && isPlaying) statusLine = 'Playing softly, just for you.'
  else if (isActive) statusLine = 'Paused — press play to keep listening.'

  return (
    <section
      aria-label="Now playing"
      className="flex flex-col items-center rounded-[1.6rem] border border-white/80 bg-white/65 p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_18px_38px_-26px_rgba(170,60,100,0.5)] backdrop-blur-sm sm:p-5"
    >
      <div className="relative w-full max-w-[13.5rem] min-[480px]:max-w-[15rem] sm:max-w-[16.5rem]">
        <span
          aria-hidden="true"
          className={`absolute inset-0 rounded-[1.6rem] bg-gradient-to-br from-rose-300/70 to-fuchsia-300/60 blur-xl transition-opacity duration-700 ${
            isPlaying ? 'opacity-85' : 'opacity-40'
          }`}
        />
        <div className="relative aspect-square overflow-hidden rounded-[1.5rem] bg-rose-100 shadow-[0_18px_34px_-18px_rgba(140,45,85,0.6)] ring-4 ring-white/85">
          <img
            key={song.id}
            src={song.cover}
            alt={`Cover art for ${song.title}`}
            className={`size-full object-cover transition-transform duration-700 ease-out ${
              isPlaying ? 'scale-[1.04]' : 'scale-100'
            }`}
            draggable={false}
          />
          {isPlaying && (
            <span
              aria-hidden="true"
              className="absolute right-3 bottom-3 inline-flex h-7 items-end gap-[3px] rounded-full bg-white/80 px-2.5 py-1.5 text-rose-500 backdrop-blur-sm"
            >
              <span className="eq-bars flex h-full items-end gap-[3px]" data-paused="false">
                <span className="eq-bar" />
                <span className="eq-bar" />
                <span className="eq-bar" />
                <span className="eq-bar" />
              </span>
            </span>
          )}
        </div>
        <span
          aria-hidden="true"
          className="absolute -top-2 -left-2 grid size-9 -rotate-12 place-items-center rounded-full bg-white text-rose-400 shadow-petal-sm"
        >
          <Heart className="size-4 fill-current" />
        </span>
      </div>

      <div className="mt-4 w-full text-center">
        <p className="text-[11px] font-semibold tracking-[0.2em] text-rose-400 uppercase">
          Track {String(trackNumber).padStart(2, '0')} of {String(total).padStart(2, '0')}
        </p>
        <h3 className="mt-1 truncate font-display text-[1.35rem] leading-tight font-semibold text-ink sm:text-2xl">
          {song.title}
        </h3>
        <p className="mt-0.5 truncate text-sm text-ink-soft">{song.artist}</p>
      </div>

      <div className="mt-4 w-full">
        <div className="relative flex h-5 items-center">
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-rose-100">
            <div
              className="h-full rounded-full bg-gradient-to-r from-rose-400 to-pink-400 transition-[width] duration-150 ease-linear"
              style={{ width: `${progress}%` }}
            />
          </div>
          <input
            type="range"
            min={0}
            max={sliderMax}
            step={0.05}
            value={sliderValue}
            onChange={(event) => onSeek(Number(event.target.value))}
            disabled={!canSeek}
            aria-label="Seek through song"
            className="range-pink absolute inset-0"
          />
        </div>
        <div className="mt-1 flex items-center justify-between text-xs font-medium tabular-nums text-ink-soft">
          <span>{formatTime(time)}</span>
          <span>{duration > 0 ? formatTime(duration) : '--:--'}</span>
        </div>
      </div>

      {error && (
        <p role="alert" className="mt-2 text-center text-xs font-medium text-rose-600">
          {error}
        </p>
      )}

      <div className="mt-3 flex w-full items-center justify-center gap-5">
        <button
          type="button"
          onClick={onPrev}
          aria-label="Previous song"
          className="grid size-11 place-items-center rounded-full border border-white/80 bg-white/85 text-rose-500 shadow-petal-sm transition duration-200 hover:scale-105 hover:text-rose-600 active:scale-90"
        >
          <SkipBack className="size-5 fill-current" aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={onTogglePlay}
          aria-label={isPlaying ? 'Pause song' : 'Play song'}
          aria-pressed={isPlaying}
          className="grid size-14 place-items-center rounded-full bg-gradient-to-br from-rose-400 to-pink-500 text-white shadow-[0_14px_26px_-12px_rgba(225,80,125,0.85)] transition duration-200 hover:scale-105 active:scale-95 sm:size-16"
        >
          {isLoading ? (
            <LoaderCircle className="size-6 animate-spin" aria-hidden="true" />
          ) : isPlaying ? (
            <Pause className="size-6 fill-current" aria-hidden="true" />
          ) : (
            <Play className="ml-0.5 size-6 fill-current" aria-hidden="true" />
          )}
        </button>

        <button
          type="button"
          onClick={onNext}
          aria-label="Next song"
          className="grid size-11 place-items-center rounded-full border border-white/80 bg-white/85 text-rose-500 shadow-petal-sm transition duration-200 hover:scale-105 hover:text-rose-600 active:scale-90"
        >
          <SkipForward className="size-5 fill-current" aria-hidden="true" />
        </button>
      </div>

      {statusLine && <p className="mt-2.5 text-center text-xs text-ink-faint">{statusLine}</p>}
    </section>
  )
}
