import { useEffect, useRef, useState } from 'react'
import { Howl } from 'howler'
import { Disc3 } from 'lucide-react'
import Modal from '../../components/common/Modal'
import MusicPlayer from './MusicPlayer'
import Playlist from './Playlist'
import { songs } from './musicData'

interface MusicModalProps {
  onClose: () => void
}

/**
 * Music album popup. Owns the Howler instance: nothing is created until the
 * listener presses play / picks a song, and everything is stopped, unloaded
 * and released when the popup closes.
 */
export default function MusicModal({ onClose }: MusicModalProps) {
  /** `null` until the listener starts a track, so nothing autoplays on open. */
  const [currentIndex, setCurrentIndex] = useState<number | null>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [time, setTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [error, setError] = useState<string | null>(null)

  const howlRef = useRef<Howl | null>(null)
  const rafRef = useRef<number | null>(null)
  const indexRef = useRef<number | null>(null)

  function stopLoop() {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current)
      rafRef.current = null
    }
  }

  /** Stop playback, detach listeners and free the audio resources. */
  function releaseAudio() {
    stopLoop()
    const howl = howlRef.current
    howlRef.current = null
    if (howl) {
      howl.off()
      howl.stop()
      howl.unload()
    }
  }

  function tick() {
    const howl = howlRef.current
    if (!howl) {
      rafRef.current = null
      return
    }
    const position = howl.seek()
    if (typeof position === 'number' && Number.isFinite(position)) setTime(position)
    const total = howl.duration()
    if (typeof total === 'number' && Number.isFinite(total) && total > 0) setDuration(total)
    if (howl.playing()) {
      rafRef.current = requestAnimationFrame(tick)
    } else {
      rafRef.current = null
    }
  }

  function startLoop() {
    stopLoop()
    rafRef.current = requestAnimationFrame(tick)
  }

  /** Create a fresh Howl for `index` and start playing it. */
  function playTrack(index: number) {
    const song = songs[index]
    if (!song) return

    releaseAudio()
    indexRef.current = index
    setCurrentIndex(index)
    setError(null)
    setIsLoading(true)
    setTime(0)
    setDuration(0)

    const howl = new Howl({
      src: [song.src],
      volume: 0.85,
      onplay: () => {
        setIsPlaying(true)
        setIsLoading(false)
        startLoop()
      },
      onpause: () => {
        setIsPlaying(false)
        stopLoop()
      },
      onstop: () => {
        setIsPlaying(false)
        stopLoop()
      },
      onend: () => {
        setIsPlaying(false)
        stopLoop()
        const current = indexRef.current ?? 0
        playTrack((current + 1) % songs.length)
      },
      onload: () => {
        const total = howl.duration()
        if (typeof total === 'number' && Number.isFinite(total) && total > 0) setDuration(total)
      },
      onloaderror: () => {
        setIsLoading(false)
        setIsPlaying(false)
        setError('This song could not be loaded. Please try again in a moment.')
      },
      onplayerror: () => {
        setIsLoading(false)
        setIsPlaying(false)
        setError('Tap play once more to start the music.')
      },
    })

    howlRef.current = howl
    howl.play()
  }

  function handleTogglePlay() {
    const howl = howlRef.current
    if (!howl || error) {
      playTrack(currentIndex ?? 0)
      return
    }
    if (howl.playing()) {
      howl.pause()
    } else {
      setError(null)
      setIsLoading(true)
      howl.play()
    }
  }

  function handleSelect(index: number) {
    if (index === indexRef.current && howlRef.current && !error) {
      handleTogglePlay()
      return
    }
    playTrack(index)
  }

  function handlePrev() {
    const howl = howlRef.current
    if (howl && !error) {
      const position = howl.seek()
      if (typeof position === 'number' && position > 3) {
        howl.seek(0)
        setTime(0)
        if (!howl.playing()) howl.play()
        return
      }
    }
    const current = indexRef.current
    playTrack(current === null ? 0 : (current - 1 + songs.length) % songs.length)
  }

  function handleNext() {
    const current = indexRef.current
    playTrack(current === null ? 0 : (current + 1) % songs.length)
  }

  function handleSeek(value: number) {
    const howl = howlRef.current
    if (!howl) return
    howl.seek(value)
    setTime(value)
  }

  function handleClose() {
    // Stop immediately on close, then let App unmount the popup.
    releaseAudio()
    onClose()
  }

  // Safety net: if the popup unmounts for any reason, release the audio too.
  useEffect(() => releaseAudio, [])

  const song = songs[currentIndex ?? 0]

  return (
    <Modal onClose={handleClose} labelledBy="music-title" tone="blush" className="max-w-4xl">
      <div className="flex min-h-0 flex-1 flex-col">
        <header className="flex items-center gap-3 px-5 pt-5 pr-16 sm:px-8 sm:pt-7 sm:pr-20">
          <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-rose-400 to-pink-500 text-white shadow-petal-sm sm:size-12">
            <Disc3 className="size-5.5 sm:size-6" aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <p className="font-hand text-xl leading-none text-rose-500 sm:text-2xl">a little mixtape for you</p>
            <h2 id="music-title" className="font-display text-xl leading-tight font-semibold text-ink sm:text-2xl">
              Music Album
            </h2>
          </div>
        </header>

        <div className="scroll-soft min-h-0 flex-1 overflow-y-auto px-4 pt-4 pb-5 sm:px-8 sm:pt-5 sm:pb-8">
          <div className="grid gap-5 lg:grid-cols-[minmax(0,1.02fr)_minmax(0,0.98fr)] lg:items-start lg:gap-7">
            <MusicPlayer
              song={song}
              trackNumber={(currentIndex ?? 0) + 1}
              total={songs.length}
              isActive={currentIndex !== null}
              isPlaying={isPlaying}
              isLoading={isLoading}
              time={time}
              duration={duration}
              error={error}
              onTogglePlay={handleTogglePlay}
              onPrev={handlePrev}
              onNext={handleNext}
              onSeek={handleSeek}
            />
            <Playlist
              songs={songs}
              currentIndex={currentIndex}
              isPlaying={isPlaying}
              onSelect={handleSelect}
            />
          </div>
        </div>
      </div>
    </Modal>
  )
}
