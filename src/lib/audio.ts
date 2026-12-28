import { Howl } from 'howler'

export type SfxName = 'pop' | 'puff' | 'blow' | 'sparkle' | 'fanfare'

const AUDIO_BASE = `${import.meta.env.BASE_URL}audio/`
const MUSIC_VOLUME = 0.55

const SFX_CONFIG: Record<SfxName, { file: string; volume: number; rate?: number }> = {
  pop: { file: 'pop.wav', volume: 0.4 },
  puff: { file: 'puff.wav', volume: 0.55 },
  blow: { file: 'blow.wav', volume: 0.65 },
  sparkle: { file: 'sparkle.wav', volume: 0.55 },
  fanfare: { file: 'fanfare.wav', volume: 0.6 },
}

let enabled = true
let music: Howl | null = null
let musicWanted = false
let pauseTimer: number | null = null
const effects: Partial<Record<SfxName, Howl>> = {}

function ensureMusic(): Howl {
  if (!music) {
    music = new Howl({
      src: [`${AUDIO_BASE}birthday-waltz.m4a`, `${AUDIO_BASE}birthday-waltz.wav`],
      loop: true,
      preload: true,
      volume: 0,
      html5: false,
    })
    music.on('play', () => {
      musicWanted = true
    })
    music.on('stop', () => {
      musicWanted = false
    })
  }
  return music
}

function startMusic(): void {
  const sound = ensureMusic()
  if (!enabled || sound.playing()) return
  musicWanted = true
  sound.volume(0)
  sound.play()
  sound.fade(0, MUSIC_VOLUME, 900)
}

function getEffect(name: SfxName): Howl {
  let sound = effects[name]
  if (!sound) {
    const config = SFX_CONFIG[name]
    sound = new Howl({
      src: [`${AUDIO_BASE}${config.file}`],
      preload: true,
      volume: config.volume,
      rate: config.rate ?? 1,
    })
    effects[name] = sound
  }
  return sound
}

export const audio = {
  /** Call from a user gesture: starts the waltz and warms up the sound effects. */
  unlock(): void {
    const sound = ensureMusic()
    if (sound.state() === 'loaded') {
      startMusic()
    } else {
      sound.once('load', startMusic)
      if (sound.state() === 'unloaded') sound.load()
    }
    ;(Object.keys(SFX_CONFIG) as SfxName[]).forEach((name) => getEffect(name))
  },

  setEnabled(next: boolean): void {
    enabled = next
    if (pauseTimer !== null) {
      window.clearTimeout(pauseTimer)
      pauseTimer = null
    }

    if (!next) {
      if (music && music.playing()) {
        const current = music.volume() as number
        music.fade(current, 0, 180)
        pauseTimer = window.setTimeout(() => {
          if (!enabled && music) music.pause()
          pauseTimer = null
        }, 200)
      }
      ;(Object.keys(effects) as SfxName[]).forEach((name) => {
        const fx = effects[name]
        if (fx?.playing()) fx.stop()
      })
      return
    }

    if (musicWanted || music?.playing()) {
      startMusic()
    }
  },

  isEnabled(): boolean {
    return enabled
  },

  playSfx(name: SfxName): void {
    if (!enabled) return
    const sound = getEffect(name)
    sound.stop()
    sound.play()
  },
}
