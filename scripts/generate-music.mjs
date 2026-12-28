/**
 * Synthesises the four original instrumental tracks for the music album and
 * encodes them to MP3. Everything is generated from scratch, so the project
 * ships with no third-party recordings or licensing worries.
 *
 *   npm run music
 *
 * Output: public/music/song1.mp3 ... song4.mp3 (replace them with your own
 * songs whenever you like — just keep the file names or edit musicData.ts).
 */
import { Mp3Encoder } from '@breezystack/lamejs'
import { mkdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

const SR = 44100
const OUT = 'public/music'
mkdirSync(OUT, { recursive: true })

const TAU = Math.PI * 2
const midiToFreq = (m) => 440 * 2 ** ((m - 69) / 12)

function makeRng(seed) {
  let s = seed >>> 0
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0
    return s / 4294967296
  }
}

function panGains(pan) {
  const a = ((Math.max(-1, Math.min(1, pan)) + 1) * Math.PI) / 4
  return [Math.cos(a), Math.sin(a)]
}

/* ------------------------------------------------------------------ */
/*  Instruments                                                        */
/* ------------------------------------------------------------------ */

/** Music-box / celesta bell: a bright strike with inharmonic shimmer. */
function addBell(L, R, t, midi, opts = {}) {
  const { amp = 0.2, decay = 1.7, pan = 0, bright = 1 } = opts
  const n = L.length
  const f = midiToFreq(midi)
  const partials = [
    [1, 1],
    [2.0, 0.36 * bright],
    [3.0, 0.16 * bright],
    [4.16, 0.08 * bright],
    [5.43, 0.04 * bright],
  ]
  const start = Math.floor(t * SR)
  if (start >= n) return
  const count = Math.min(Math.floor(decay * 4.5 * SR), n - start)
  const [gl, gr] = panGains(pan)
  const attackSamples = Math.max(1, Math.floor(0.004 * SR))

  for (const [ratio, level] of partials) {
    const fk = f * ratio
    if (fk > SR * 0.45) continue
    const step = (TAU * fk) / SR
    const rate = Math.exp(-1 / (SR * (decay / Math.pow(ratio, 0.55))))
    const a = amp * level
    let phase = 0
    let decayNow = 1
    for (let i = 0; i < count; i++) {
      const attack = i < attackSamples ? i / attackSamples : 1
      const value = Math.sin(phase) * a * decayNow * attack
      const idx = start + i
      L[idx] += value * gl
      R[idx] += value * gr
      phase += step
      decayNow *= rate
    }
  }
}

/** Warm, slow-attack pad. Each note is two slightly detuned soft saw voices. */
function addPad(L, R, t, midis, opts = {}) {
  const { amp = 0.08, dur = 2, attack = 0.6, release = 1.3, pan = 0, bright = 1 } = opts
  const n = L.length
  const start = Math.floor(t * SR)
  if (start >= n) return
  const hold = dur * SR
  const rel = release * SR
  const count = Math.min(Math.floor(hold + rel), n - start)
  const harmonics = [
    [1, 1],
    [2, 0.3 * bright],
    [3, 0.14 * bright],
    [4, 0.05 * bright],
  ]

  for (const voice of [-1, 1]) {
    const cents = voice * 4.5
    for (const note of midis) {
      const f = midiToFreq(note) * 2 ** (cents / 1200)
      const notePan = pan + voice * 0.28
      const [gl, gr] = panGains(notePan)
      const g = (amp / midis.length) * 1.55
      const detuneLfo = 1 + 0.0009 * Math.sin((TAU * 0.31 * note) / 12)
      for (const [k, level] of harmonics) {
        const fk = f * k * detuneLfo
        if (fk > SR * 0.45) continue
        const step = (TAU * fk) / SR
        let phase = (note * 1.7 + voice * 0.9 + k * 0.4) % TAU
        for (let i = 0; i < count; i++) {
          let env
          if (i < attack * SR) {
            const x = i / (attack * SR)
            env = Math.sin((x * Math.PI) / 2) ** 2
          } else if (i > hold) {
            const x = (i - hold) / rel
            env = Math.cos((x * Math.PI) / 2) ** 2
          } else {
            env = 1
          }
          const breathe = 1 + 0.06 * Math.sin((TAU * 0.21 * i) / SR + note)
          const value = Math.sin(phase) * g * level * env * breathe
          const idx = start + i
          L[idx] += value * gl
          R[idx] += value * gr
          phase += step
        }
      }
    }
  }
}

/** Nylon/harp-like pluck built from decaying harmonics. */
function addPluck(L, R, t, midi, opts = {}) {
  const { amp = 0.12, decay = 1.25, pan = 0, bright = 1 } = opts
  const n = L.length
  const f = midiToFreq(midi)
  const start = Math.floor(t * SR)
  if (start >= n) return
  const count = Math.min(Math.floor(decay * 4 * SR), n - start)
  const [gl, gr] = panGains(pan)
  const attackSamples = Math.max(1, Math.floor(0.003 * SR))
  const maxK = Math.min(10, Math.floor((SR * 0.42) / f))

  for (let k = 1; k <= maxK; k++) {
    const fk = f * k
    const step = (TAU * fk) / SR
    const shape = 0.38 + 0.62 * Math.abs(Math.sin(k * Math.PI * 0.24))
    const level = (1 / Math.pow(k, 1.15)) * shape * (k > 2 ? bright : 1)
    const rate = Math.exp(-1 / (SR * (decay / (1 + 0.3 * (k - 1)))))
    const a = amp * level
    let phase = k * 0.35
    let decayNow = 1
    for (let i = 0; i < count; i++) {
      const attack = i < attackSamples ? i / attackSamples : 1
      const value = Math.sin(phase) * a * decayNow * attack
      const idx = start + i
      L[idx] += value * gl
      R[idx] += value * gr
      phase += step
      decayNow *= rate
    }
  }
}

/** Soft FM electric-piano voice. */
function addEPiano(L, R, t, midi, opts = {}) {
  const { amp = 0.1, dur = 2, pan = 0, tremolo = 0.16 } = opts
  const n = L.length
  const f = midiToFreq(midi)
  const start = Math.floor(t * SR)
  if (start >= n) return
  const count = Math.min(Math.floor(dur * SR), n - start)
  const [gl, gr] = panGains(pan)
  const w = (TAU * f) / SR
  const releaseLen = 0.22 * SR
  const modDecay = Math.exp(-1 / (SR * 0.3))

  for (let i = 0; i < count; i++) {
    const time = i / SR
    const carrier = time * w
    const index = 1.55 * modDecay ** i + 0.12
    let env = Math.exp(-time / (dur * 1.05))
    if (i < 0.006 * SR) env *= i / (0.006 * SR)
    if (i > count - releaseLen) env *= Math.max(0, (count - i) / releaseLen)
    const trem = 1 - tremolo * (0.5 + 0.5 * Math.sin((TAU * 3.1 * i) / SR))
    const tone =
      Math.sin(carrier + index * Math.sin(carrier)) +
      0.22 * Math.sin(2 * carrier) * (1 - 0.5 * Math.min(1, time / dur))
    const value = tone * env * trem * amp
    const idx = start + i
    L[idx] += value * gl
    R[idx] += value * gr
  }
}

/** Round upright-style bass. */
function addBass(L, R, t, midi, opts = {}) {
  const { amp = 0.15, dur = 1.5, pan = 0 } = opts
  const n = L.length
  const f = midiToFreq(midi)
  const start = Math.floor(t * SR)
  if (start >= n) return
  const count = Math.min(Math.floor(dur * SR), n - start)
  const [gl, gr] = panGains(pan)
  const w = (TAU * f) / SR
  const releaseLen = 0.22 * SR
  const attackSamples = 0.018 * SR

  for (let i = 0; i < count; i++) {
    const time = i / SR
    let env = 0.45 + 0.55 * Math.exp(-time / 0.55)
    if (i < attackSamples) env *= i / attackSamples
    if (i > count - releaseLen) env *= Math.max(0, (count - i) / releaseLen)
    const phase = time * w
    const tone = Math.sin(phase) + 0.24 * Math.sin(2 * phase) + 0.07 * Math.sin(3 * phase)
    const value = tone * env * amp
    const idx = start + i
    L[idx] += value * gl
    R[idx] += value * gr
  }
}

/** Soft kick drum with a pitch drop. */
function addKick(L, R, t, opts = {}) {
  const { amp = 0.28, pan = 0 } = opts
  const n = L.length
  const start = Math.floor(t * SR)
  if (start >= n) return
  const count = Math.min(Math.floor(0.5 * SR), n - start)
  const [gl, gr] = panGains(pan)
  let phase = 0
  for (let i = 0; i < count; i++) {
    const time = i / SR
    const freq = 46 + 78 * Math.exp(-time / 0.045)
    phase += (TAU * freq) / SR
    const attack = Math.min(1, time / 0.004)
    const value = Math.sin(phase) * Math.exp(-time / 0.16) * attack * amp
    const idx = start + i
    L[idx] += value * gl
    R[idx] += value * gr
  }
}

/** Brushed noise hit (snare-ish, very soft). */
function addBrush(L, R, t, opts = {}) {
  const { amp = 0.05, decay = 0.1, pan = 0, tone = 2300, rng = Math.random } = opts
  const n = L.length
  const start = Math.floor(t * SR)
  if (start >= n) return
  const count = Math.min(Math.floor(decay * 5 * SR), n - start)
  const [gl, gr] = panGains(pan)
  const lpA = 1 - Math.exp((-TAU * tone) / SR)
  const hpA = 1 - Math.exp((-TAU * 420) / SR)
  let lp1 = 0
  let lp2 = 0
  for (let i = 0; i < count; i++) {
    const time = i / SR
    const white = rng() * 2 - 1
    lp1 += (white - lp1) * lpA
    lp2 += (lp1 - lp2) * hpA
    const band = lp1 - lp2
    const env = Math.min(1, time / 0.002) * Math.exp(-time / decay)
    const value = band * env * amp
    const idx = start + i
    L[idx] += value * gl
    R[idx] += value * gr
  }
}

/** Tiny bright shaker. */
function addShaker(L, R, t, opts = {}) {
  const { amp = 0.03, pan = 0.25, decay = 0.04, rng = Math.random } = opts
  const n = L.length
  const start = Math.floor(t * SR)
  if (start >= n) return
  const count = Math.min(Math.floor(decay * 5.5 * SR), n - start)
  const [gl, gr] = panGains(pan)
  const lpA = 1 - Math.exp((-TAU * 5200) / SR)
  let lp = 0
  for (let i = 0; i < count; i++) {
    const time = i / SR
    const white = rng() * 2 - 1
    lp += (white - lp) * lpA
    const high = white - lp
    const env = Math.min(1, time / 0.004) * Math.exp(-time / decay)
    const value = high * env * amp
    const idx = start + i
    L[idx] += value * gl
    R[idx] += value * gr
  }
}

/** Vinyl crackle & faint hiss for the lo-fi track. */
function addCrackle(L, R, duration, opts = {}) {
  const { amp = 0.02, seed = 99 } = opts
  const rng = makeRng(seed)
  const n = L.length
  let t = 0.05
  while (t < duration) {
    const start = Math.floor(t * SR)
    const len = Math.floor((0.002 + rng() * 0.004) * SR)
    const level = amp * (0.35 + rng() * 0.65) * (rng() < 0.2 ? 1.8 : 1)
    const [gl, gr] = panGains(rng() * 1.6 - 0.8)
    let lp = 0
    for (let i = 0; i < len && start + i < n; i++) {
      const white = rng() * 2 - 1
      lp += (white - lp) * 0.35
      const env = Math.exp(-i / (len * 0.4))
      L[start + i] += lp * env * level * gl
      R[start + i] += lp * env * level * gr
    }
    t += 0.03 + rng() * 0.14
  }
  // faint hiss
  let hp = 0
  let prev = 0
  for (let i = 0; i < n; i++) {
    const white = rng() * 2 - 1
    hp = 0.82 * (hp + white - prev)
    prev = white
    L[i] += hp * amp * 0.045
    R[i] += hp * amp * 0.045 * 0.9
  }
}

/* ------------------------------------------------------------------ */
/*  Mixing: reverb, master, MP3 encoding                               */
/* ------------------------------------------------------------------ */

function reverbStereo(L, R, n, opts = {}) {
  const { room = 0.82, damp = 0.3, highpassHz = 170, width = 1.06 } = opts
  const combDelays = [0.0297, 0.0331, 0.0371, 0.0411]
  const allpassDelays = [0.005, 0.0017]

  const process = (input, other, spread) => {
    const acc = new Float64Array(n)
    const hpCoef = 1 - Math.exp((-TAU * highpassHz) / SR)
    const hpLp = new Float64Array(combDelays.length)
    for (let c = 0; c < combDelays.length; c++) {
      const D = Math.round((combDelays[c] + c * 0.0011 + spread) * SR)
      const buf = new Float64Array(D)
      let idx = 0
      let store = 0
      let hpState = 0
      for (let i = 0; i < n; i++) {
        const x = input[i] * 0.82 + other[i] * 0.18
        hpState += (x - hpState) * hpCoef
        const high = x - hpState
        const out = buf[idx]
        store = out * (1 - damp) + store * damp
        buf[idx] = high + store * room
        acc[i] += out
        idx++
        if (idx === D) idx = 0
      }
      void hpLp
    }
    for (let i = 0; i < n; i++) acc[i] *= 0.25

    for (const d of allpassDelays) {
      const D = Math.round((d + spread * 0.6) * SR)
      const buf = new Float64Array(D)
      let idx = 0
      const g = 0.5
      for (let i = 0; i < n; i++) {
        const bufOut = buf[idx]
        const x = acc[i]
        acc[i] = -x + bufOut
        buf[idx] = x + bufOut * g
        idx++
        if (idx === D) idx = 0
      }
    }
    return acc
  }

  return {
    L: process(L, R, 0),
    R: process(R, L, width * 0.0006),
  }
}

function master(L, R, opts = {}) {
  const { wet = 0.26, room = 0.82, damp = 0.3, peak = 0.9, fadeOut = 2.3 } = opts
  const n = L.length
  const wetBus = reverbStereo(L, R, n, { room, damp, width: 1.1 })
  let max = 0
  for (let i = 0; i < n; i++) {
    L[i] += wetBus.L[i] * wet
    R[i] += wetBus.R[i] * wet
    max = Math.max(max, Math.abs(L[i]), Math.abs(R[i]))
  }
  const gain = max > 0 ? peak / max : 1
  const fadeIn = Math.floor(0.03 * SR)
  const fadeLen = Math.floor(fadeOut * SR)
  for (let i = 0; i < n; i++) {
    let g = gain
    if (i < fadeIn) g *= i / fadeIn
    const tail = n - 1 - i
    if (tail < fadeLen) {
      const x = tail / fadeLen
      g *= x * x * (3 - 2 * x)
    }
    L[i] *= g
    R[i] *= g
  }
}

function encodeMp3(L, R, kbps = 128) {
  const n = L.length
  const l16 = new Int16Array(n)
  const r16 = new Int16Array(n)
  for (let i = 0; i < n; i++) {
    l16[i] = Math.max(-32768, Math.min(32767, Math.round(L[i] * 32767)))
    r16[i] = Math.max(-32768, Math.min(32767, Math.round(R[i] * 32767)))
  }
  const encoder = new Mp3Encoder(2, SR, kbps)
  const chunks = []
  const block = 1152
  for (let i = 0; i < n; i += block) {
    const out = encoder.encodeBuffer(l16.subarray(i, i + block), r16.subarray(i, i + block))
    if (out.length > 0) chunks.push(Buffer.from(out.buffer, out.byteOffset, out.byteLength))
  }
  const tail = encoder.flush()
  if (tail.length > 0) chunks.push(Buffer.from(tail.buffer, tail.byteOffset, tail.byteLength))
  return Buffer.concat(chunks)
}

function makeBuffers(seconds) {
  const n = Math.ceil(seconds * SR)
  return { L: new Float64Array(n), R: new Float64Array(n), n }
}

function report(name, L, R, file) {
  let peak = 0
  let sum = 0
  for (let i = 0; i < L.length; i++) {
    peak = Math.max(peak, Math.abs(L[i]), Math.abs(R[i]))
    sum += L[i] * L[i] + R[i] * R[i]
  }
  const rms = Math.sqrt(sum / (L.length * 2))
  console.log(
    `  ${name}: ${(L.length / SR).toFixed(1)}s, ${(file.length / 1024).toFixed(0)} KB, peak ${peak.toFixed(2)}, rms ${rms.toFixed(3)}`,
  )
}

/* ------------------------------------------------------------------ */
/*  Reusable chord shapes                                              */
/* ------------------------------------------------------------------ */

const CHORDS = {
  F: { bass: 41, pad: [53, 57, 60, 65] },
  Dm: { bass: 38, pad: [57, 60, 65, 69] },
  Bb: { bass: 46, pad: [58, 62, 65, 70] },
  C: { bass: 36, pad: [55, 60, 64, 67] },
  Gm: { bass: 43, pad: [55, 58, 62, 67] },
  Am: { bass: 45, pad: [57, 60, 64, 69] },
  G: { bass: 43, pad: [59, 62, 67, 71] },
  Em: { bass: 40, pad: [59, 64, 67, 71] },
  Fmaj7: { bass: 41, pad: [57, 60, 64, 65] },
}

/* ------------------------------------------------------------------ */
/*  Track 1 — "Our First Song" (music-box waltz, F major)              */
/* ------------------------------------------------------------------ */

function trackOurFirstSong() {
  const bpm = 92
  const spb = 60 / bpm
  const bar = 3 * spb
  const bars = 16
  const seconds = bars * bar + 3
  const { L, R } = makeBuffers(seconds)
  const progression = ['F', 'Dm', 'Bb', 'C', 'F', 'Dm', 'Gm', 'C', 'F', 'Dm', 'Bb', 'C', 'F', 'Bb', 'C', 'F']
  const melody = [
    [[0, 77, 1], [1, 81, 0.5], [1.5, 79, 0.5], [2, 77, 0.5], [2.5, 72, 0.5]],
    [[0, 74, 1], [1, 77, 1], [2, 81, 1]],
    [[0, 82, 0.5], [0.5, 81, 0.5], [1, 79, 0.5], [1.5, 77, 0.5], [2, 74, 1]],
    [[0, 72, 0.5], [0.5, 76, 0.5], [1, 79, 1.5], [2.5, 76, 0.5]],
    [[0, 77, 1], [1, 81, 0.5], [1.5, 84, 0.5], [2, 81, 1]],
    [[0, 74, 1], [1, 76, 0.5], [1.5, 77, 0.5], [2, 81, 1]],
    [[0, 79, 0.5], [0.5, 82, 0.5], [1, 81, 0.5], [1.5, 79, 0.5], [2, 74, 1]],
    [[0, 72, 1], [1, 76, 0.5], [1.5, 79, 0.5], [2, 76, 1]],
    [[0, 81, 0.5], [0.5, 84, 0.5], [1, 81, 0.5], [1.5, 77, 0.5], [2, 72, 0.5], [2.5, 77, 0.5]],
    [[0, 74, 0.5], [0.5, 77, 0.5], [1, 81, 0.5], [1.5, 86, 0.5], [2, 81, 1]],
    [[0, 82, 1], [1, 86, 0.5], [1.5, 84, 0.5], [2, 82, 0.5], [2.5, 81, 0.5]],
    [[0, 79, 0.5], [0.5, 76, 0.5], [1, 72, 0.5], [1.5, 76, 0.5], [2, 79, 1]],
    [[0, 77, 1], [1, 81, 0.5], [1.5, 84, 0.5], [2, 81, 1]],
    [[0, 82, 0.5], [0.5, 81, 0.5], [1, 79, 0.5], [1.5, 77, 0.5], [2, 74, 1]],
    [[0, 72, 0.5], [0.5, 76, 0.5], [1, 79, 1], [2, 84, 1]],
    [[0, 77, 1.5], [1.5, 81, 1.25]],
  ]

  for (let b = 0; b < bars; b++) {
    const chord = CHORDS[progression[b]]
    const t0 = b * bar
    const lift = b >= 8

    // Warm pad bed
    addPad(L, R, t0, chord.pad.map((m) => m + 12), {
      amp: 0.095,
      dur: bar * 0.96,
      attack: 0.55,
      release: 1.2,
      bright: 0.85,
    })

    // Upright bass on the downbeat, soft fifth on beat three
    addBass(L, R, t0, chord.bass, { amp: 0.16, dur: bar * 0.9 })
    addBass(L, R, t0 + 2 * spb, chord.bass + 7, { amp: 0.055, dur: spb * 0.7 })

    // Gentle oom-pah-pah bells
    const high = chord.pad.map((m) => m + 24)
    addBell(L, R, t0, high[0], { amp: 0.085, decay: 1.3, pan: -0.2, bright: 0.7 })
    const arp = [
      [1, high[1], -0.14],
      [1.5, high[2], 0.12],
      [2, high[3], -0.05],
      [2.5, high[2], 0.18],
    ]
    for (const [beat, note, pan] of arp) {
      addBell(L, R, t0 + beat * spb, note, { amp: lift ? 0.065 : 0.055, decay: 1.1, pan, bright: 0.8 })
    }

    // Melody
    for (const [beat, note, len] of melody[b]) {
      const t = t0 + beat * spb
      const pan = 0.08 * Math.sin(beat * 2.1 + b)
      addBell(L, R, t, note, { amp: 0.21, decay: 1.55, pan, bright: 1 })
      if (lift) {
        addBell(L, R, t + 0.012, note + 12, { amp: 0.055, decay: 1.2, pan: -pan, bright: 0.6 })
      }
      void len
    }
  }

  master(L, R, { wet: 0.3, room: 0.84, damp: 0.28, fadeOut: 2.4 })
  return { L, R }
}

/* ------------------------------------------------------------------ */
/*  Track 2 — "Favorite Melody" (plucked acoustic, C major)            */
/* ------------------------------------------------------------------ */

function trackFavoriteMelody() {
  const bpm = 84
  const spb = 60 / bpm
  const bar = 4 * spb
  const bars = 12
  const seconds = bars * bar + 3
  const { L, R } = makeBuffers(seconds)
  const rng = makeRng(4242)
  const progression = ['C', 'Am', 'F', 'G', 'C', 'Em', 'F', 'G', 'Am', 'F', 'C', 'C']
  const melody = [
    [[0, 76, 1.5], [1.5, 74, 0.5], [2, 72, 1], [3, 76, 1]],
    [[0, 69, 1.5], [1.5, 72, 0.5], [2, 76, 1], [3, 74, 1]],
    [[0, 72, 1], [1, 69, 1], [2, 72, 1.5], [3.5, 74, 0.5]],
    [[0, 74, 1.5], [1.5, 76, 0.5], [2, 74, 1], [3, 71, 1]],
    [[0, 76, 1.5], [1.5, 79, 0.5], [2, 79, 1], [3, 76, 1]],
    [[0, 79, 1], [1, 76, 1], [2, 71, 1], [3, 76, 1]],
    [[0, 69, 1], [1, 72, 1], [2, 77, 1.5], [3.5, 76, 0.5]],
    [[0, 74, 1], [1, 76, 1], [2, 74, 1], [3, 71, 1]],
    [[0, 72, 1], [1, 76, 1], [2, 81, 1.5], [3.5, 79, 0.5]],
    [[0, 77, 1], [1, 76, 1], [2, 72, 2]],
    [[0, 76, 1], [1, 79, 1], [2, 84, 1.5], [3.5, 79, 0.5]],
    [[0, 79, 1], [1, 76, 1], [2, 72, 2]],
  ]

  for (let b = 0; b < bars; b++) {
    const chord = CHORDS[progression[b]]
    const t0 = b * bar
    const pad = chord.pad.map((m) => m + 12)
    const root = chord.bass + 12
    const lift = b >= 6

    // Finger-picked ukulele / nylon pattern in eighth notes
    const pattern = [root, pad[1], pad[2], pad[1], pad[3], pad[2], pad[1], pad[2]]
    const swells = [0.13, 0.085, 0.1, 0.08, 0.115, 0.08, 0.09, 0.08]
    for (let step = 0; step < 8; step++) {
      const t = t0 + (step * spb) / 2 + (rng() - 0.5) * 0.004
      addPluck(L, R, t, pattern[step] + 12, {
        amp: swells[step],
        decay: 1.05,
        pan: step % 2 === 0 ? -0.16 : 0.16,
        bright: 0.9,
      })
    }

    // Soft bass anchor
    addBass(L, R, t0, chord.bass, { amp: 0.13, dur: spb * 1.9 })
    addBass(L, R, t0 + 2 * spb, chord.bass + 7, { amp: 0.085, dur: spb * 1.4 })

    // Airy strings bed, growing in the second half
    addPad(L, R, t0, pad, {
      amp: lift ? 0.085 : 0.055,
      dur: bar * 0.95,
      attack: lift ? 0.7 : 1,
      release: 1.4,
      bright: 0.75,
    })

    // Bells carry the melody
    for (const [beat, note, len] of melody[b]) {
      const t = t0 + beat * spb
      addBell(L, R, t, note, { amp: 0.165, decay: 1.5, pan: 0.06, bright: 0.85 })
      // A quiet pluck doubles the melody an octave lower for body
      addPluck(L, R, t + 0.006, note - 12, { amp: 0.075, decay: 1.1, pan: -0.1, bright: 0.8 })
      void len
    }

    // Shaker comes in halfway through
    if (lift) {
      for (let s = 0; s < 8; s++) {
        const accented = s % 2 === 1
        addShaker(L, R, t0 + (s * spb) / 2, {
          amp: accented ? 0.028 : 0.018,
          pan: accented ? 0.3 : -0.25,
          decay: 0.035,
          rng,
        })
      }
    }
  }

  master(L, R, { wet: 0.26, room: 0.82, damp: 0.3, fadeOut: 2.4 })
  return { L, R }
}

/* ------------------------------------------------------------------ */
/*  Track 3 — "Slow Dance in the Kitchen" (lo-fi e-piano, D minor)     */
/* ------------------------------------------------------------------ */

function trackSlowDance() {
  const bpm = 76
  const spb = 60 / bpm
  const bar = 4 * spb
  const bars = 8
  const seconds = bars * bar + 3.4
  const { L, R } = makeBuffers(seconds)
  const rng = makeRng(9090)
  const progression = [
    { bass: 38, voicing: [50, 57, 60, 65] }, // Dm7
    { bass: 46, voicing: [53, 58, 62, 65] }, // Bbmaj7
    { bass: 41, voicing: [52, 57, 60, 64] }, // Fmaj7
    { bass: 36, voicing: [55, 60, 64, 67] }, // C
    { bass: 38, voicing: [50, 57, 60, 65] }, // Dm7
    { bass: 46, voicing: [53, 58, 62, 65] }, // Bbmaj7
    { bass: 43, voicing: [55, 58, 62, 65] }, // Gm7
    { bass: 36, voicing: [55, 58, 60, 64] }, // C9-ish
  ]
  const riffs = [
    [[1, 74, 0.75], [1.75, 77, 0.75], [2.5, 76, 1.25]],
    [[1, 74, 0.75], [1.75, 77, 0.75], [2.5, 70, 1.25]],
    [[1, 72, 0.75], [1.75, 76, 0.75], [2.5, 69, 1.25]],
    [[1, 67, 0.75], [1.75, 76, 0.75], [2.5, 74, 1.25]],
    [[1, 74, 0.75], [1.75, 77, 0.75], [2.5, 81, 1.25]],
    [[1, 77, 0.75], [1.75, 76, 0.75], [2.5, 74, 1.25]],
    [[1, 70, 0.75], [1.75, 74, 0.75], [2.5, 77, 1.25]],
    [[1, 76, 0.75], [1.75, 79, 0.75], [2.5, 72, 1.5]],
  ]

  for (let b = 0; b < bars; b++) {
    const chord = progression[b]
    const t0 = b * bar
    const swing = 0.035

    // E-piano comping
    for (const note of chord.voicing) {
      addEPiano(L, R, t0, note, { amp: 0.075, dur: 2.4, pan: (note - 58) * 0.02 })
    }
    for (const note of chord.voicing.slice(1)) {
      addEPiano(L, R, t0 + 2.5 * spb + swing, note + 2, { amp: 0.04, dur: 1.4, pan: 0.12 })
    }

    // Melodic e-piano riff
    for (const [beat, note, len] of riffs[b]) {
      addEPiano(L, R, t0 + beat * spb + swing, note, {
        amp: 0.115,
        dur: len * spb + 0.7,
        pan: -0.12,
        tremolo: 0.22,
      })
    }

    // Soft warm pad
    addPad(L, R, t0, chord.voicing.map((m) => m + 12), {
      amp: 0.05,
      dur: bar * 0.95,
      attack: 0.9,
      release: 1.5,
      bright: 0.7,
    })

    // Bass line
    addBass(L, R, t0, chord.bass, { amp: 0.16, dur: spb * 1.7 })
    addBass(L, R, t0 + 2.5 * spb + swing, chord.bass, { amp: 0.11, dur: spb * 1.3 })

    // Lazy drums
    addKick(L, R, t0, { amp: 0.24 })
    addKick(L, R, t0 + 2.5 * spb + swing, { amp: 0.17 })
    addBrush(L, R, t0 + 2 * spb, { amp: 0.06, decay: 0.11, rng, tone: 2100 })
    addBrush(L, R, t0 + 3.5 * spb, { amp: 0.028, decay: 0.06, rng, tone: 2600, pan: 0.2 })
    for (let s = 0; s < 8; s++) {
      const offset = s % 2 === 1 ? swing : 0
      addShaker(L, R, t0 + (s * spb) / 2 + offset, {
        amp: s % 2 === 0 ? 0.022 : 0.014,
        pan: -0.28,
        decay: 0.03,
        rng,
      })
    }
  }

  addCrackle(L, R, seconds, { amp: 0.022, seed: 771 })
  master(L, R, { wet: 0.23, room: 0.8, damp: 0.36, fadeOut: 2.6 })
  return { L, R }
}

/* ------------------------------------------------------------------ */
/*  Track 4 — "Forever Starts Today" (bright dreamy bells, C major)    */
/* ------------------------------------------------------------------ */

function trackForeverStartsToday() {
  const bpm = 88
  const spb = 60 / bpm
  const bar = 4 * spb
  const bars = 12
  const seconds = bars * bar + 3
  const { L, R } = makeBuffers(seconds)
  const rng = makeRng(1313)
  const progression = ['C', 'G', 'Am', 'F', 'C', 'G', 'F', 'G', 'Am', 'F', 'C', 'G']
  const melody = [
    [[0, 76, 1], [1, 79, 1], [2, 84, 1.5], [3.5, 79, 0.5]],
    [[0, 74, 1], [1, 79, 1], [2, 83, 1.5], [3.5, 79, 0.5]],
    [[0, 72, 1], [1, 76, 1], [2, 81, 1.5], [3.5, 76, 0.5]],
    [[0, 77, 1], [1, 81, 1], [2, 84, 1.5], [3.5, 81, 0.5]],
    [[0, 76, 0.5], [0.5, 79, 0.5], [1, 84, 1], [2, 79, 1], [3, 76, 1]],
    [[0, 74, 1], [1, 79, 1], [2, 86, 1], [3, 83, 1]],
    [[0, 72, 1], [1, 77, 1], [2, 81, 1], [3, 79, 1]],
    [[0, 71, 1], [1, 74, 1], [2, 79, 1.5], [3.5, 74, 0.5]],
    [[0, 76, 1], [1, 81, 1], [2, 84, 1.5], [3.5, 81, 0.5]],
    [[0, 77, 1], [1, 81, 1], [2, 84, 1], [3, 81, 1]],
    [[0, 79, 1], [1, 76, 1], [2, 72, 2]],
    [[0, 74, 1], [1, 79, 1], [2, 83, 1.5], [3.5, 86, 0.5]],
  ]

  for (let b = 0; b < bars; b++) {
    const chord = CHORDS[progression[b]]
    const t0 = b * bar
    const pad = chord.pad.map((m) => m + 12)
    const lift = b >= 4

    // Pad bed
    addPad(L, R, t0, pad, {
      amp: 0.085,
      dur: bar * 0.95,
      attack: 0.6,
      release: 1.3,
      bright: 0.85,
    })
    if (lift) {
      addPad(L, R, t0, pad.map((m) => m + 12), {
        amp: 0.04,
        dur: bar * 0.95,
        attack: 0.8,
        release: 1.4,
        bright: 0.65,
      })
    }

    // Music-box arpeggio in eighth notes
    const arp = [pad[0], pad[1], pad[2], pad[3], pad[3] + 12, pad[3], pad[2], pad[1]]
    for (let s = 0; s < 8; s++) {
      const accent = s === 0 || s === 4 ? 1.25 : 0.85
      addBell(L, R, t0 + (s * spb) / 2, arp[s] + 12, {
        amp: 0.06 * accent,
        decay: 0.95,
        pan: s % 2 === 0 ? -0.28 : 0.28,
        bright: 0.75,
      })
    }

    // Bass
    addBass(L, R, t0, chord.bass, { amp: 0.135, dur: spb * 1.9 })
    addBass(L, R, t0 + 2.5 * spb, chord.bass + 7, { amp: 0.08, dur: spb * 1.2 })

    // Melody bells
    for (const [beat, note, len] of melody[b]) {
      const t = t0 + beat * spb
      addBell(L, R, t, note, { amp: 0.19, decay: 1.55, pan: 0.05, bright: 0.95 })
      addBell(L, R, t + 0.011, note + 12, { amp: 0.05, decay: 1.2, pan: -0.12, bright: 0.6 })
      void len
    }

    // Gentle heartbeat of a beat
    if (lift) {
      addKick(L, R, t0, { amp: 0.2 })
      addKick(L, R, t0 + 2.5 * spb, { amp: 0.13 })
      addBrush(L, R, t0 + 1 * spb, { amp: 0.032, decay: 0.08, rng, tone: 2400, pan: 0.1 })
      addBrush(L, R, t0 + 3 * spb, { amp: 0.04, decay: 0.09, rng, tone: 2400, pan: -0.1 })
    }
    for (let s = 0; s < 8; s++) {
      addShaker(L, R, t0 + (s * spb) / 2, {
        amp: (b >= 8 ? 0.03 : 0.022) * (s % 2 === 1 ? 1.15 : 0.85),
        pan: s % 2 === 0 ? -0.3 : 0.3,
        decay: 0.035,
        rng,
      })
    }
  }

  master(L, R, { wet: 0.3, room: 0.85, damp: 0.26, fadeOut: 2.4 })
  return { L, R }
}

/* ------------------------------------------------------------------ */
/*  Render all tracks                                                  */
/* ------------------------------------------------------------------ */

const tracks = [
  { file: 'song1.mp3', name: 'Our First Song', build: trackOurFirstSong },
  { file: 'song2.mp3', name: 'Favorite Melody', build: trackFavoriteMelody },
  { file: 'song3.mp3', name: 'Slow Dance in the Kitchen', build: trackSlowDance },
  { file: 'song4.mp3', name: 'Forever Starts Today', build: trackForeverStartsToday },
]

console.log('Synthesising soundtrack…')
for (const track of tracks) {
  const started = Date.now()
  const { L, R } = track.build()
  const mp3 = encodeMp3(L, R, 128)
  writeFileSync(join(OUT, track.file), mp3)
  report(track.name, L, R, mp3)
  console.log(`    (${((Date.now() - started) / 1000).toFixed(1)}s)`)
}
console.log('Done → public/music/')
