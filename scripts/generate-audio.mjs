/**
 * Generates the original music-box waltz and interface sound effects used by
 * the birthday site. Everything is synthesised from scratch so the project
 * ships with no third-party audio and no licensing headaches.
 *
 *   node scripts/generate-audio.mjs
 */
import { execFileSync } from 'node:child_process'
import { mkdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

const SR = 24000
const OUT = 'public/audio'
mkdirSync(OUT, { recursive: true })

// Deterministic randomness keeps regenerated files identical.
let seed = 20261224
const rnd = () => {
  seed = (seed * 1664525 + 1013904223) >>> 0
  return seed / 4294967296
}
const between = (min, max) => min + (max - min) * rnd()
const clamp = (v, min, max) => Math.min(max, Math.max(min, v))

function writeWav(name, samples, sr = SR) {
  const data = Buffer.alloc(samples.length * 2)
  for (let i = 0; i < samples.length; i++) {
    data.writeInt16LE(Math.round(clamp(samples[i], -1, 1) * 32767), i * 2)
  }
  const header = Buffer.alloc(44)
  header.write('RIFF', 0)
  header.writeUInt32LE(36 + data.length, 4)
  header.write('WAVE', 8)
  header.write('fmt ', 12)
  header.writeUInt32LE(16, 16)
  header.writeUInt16LE(1, 20)
  header.writeUInt16LE(1, 22)
  header.writeUInt32LE(sr, 24)
  header.writeUInt32LE(sr * 2, 28)
  header.writeUInt16LE(2, 32)
  header.writeUInt16LE(16, 34)
  header.write('data', 36)
  header.writeUInt32LE(data.length, 40)
  const path = join(OUT, name)
  writeFileSync(path, Buffer.concat([header, data]))
  return path
}

function normalize(samples, peak = 0.85) {
  let max = 0
  for (const s of samples) max = Math.max(max, Math.abs(s))
  if (max === 0) return samples
  const gain = peak / max
  for (let i = 0; i < samples.length; i++) samples[i] *= gain
  return samples
}

const SEMITONES = { C: 0, 'C#': 1, D: 2, 'D#': 3, E: 4, F: 5, 'F#': 6, G: 7, 'G#': 8, A: 9, 'A#': 10, B: 11 }
function freq(note) {
  const m = /^([A-G]#?)(-?\d)$/.exec(note)
  if (!m) throw new Error(`Bad note: ${note}`)
  const midi = SEMITONES[m[1]] + (Number(m[2]) + 1) * 12
  return 440 * 2 ** ((midi - 69) / 12)
}

/* ------------------------------------------------------------------ */
/*  Instruments                                                        */
/* ------------------------------------------------------------------ */

function musicBox(buf, start, note, gain = 0.16, { tau = 0.8, bright = 1, ring = 2.1 } = {}) {
  const f = typeof note === 'number' ? note : freq(note)
  const i0 = Math.max(0, Math.floor(start * SR))
  const i1 = Math.min(buf.length, i0 + Math.floor(ring * SR))
  for (let i = i0; i < i1; i++) {
    const t = (i - i0) / SR
    const attack = Math.min(1, t / 0.004)
    const env = attack * Math.exp(-t / tau)
    const w = 2 * Math.PI * f * t
    const body =
      Math.sin(w) +
      0.14 * Math.sin(1.003 * w) * Math.exp(-t * 1.4) +
      0.3 * Math.sin(2.005 * w + 0.3) * Math.exp(-t * 2.4) +
      0.13 * Math.sin(3.01 * w) * Math.exp(-t * 4.6) * bright +
      0.065 * Math.sin(5.43 * w) * Math.exp(-t * 10) * bright
    buf[i] += body * env * gain
  }
}

function pad(buf, start, dur, notes, gain = 0.034) {
  const i0 = Math.max(0, Math.floor(start * SR))
  const release = 0.55
  const i1 = Math.min(buf.length, i0 + Math.floor((dur + release) * SR))
  const fs = notes.map(freq)
  for (let i = i0; i < i1; i++) {
    const t = (i - i0) / SR
    const attack = Math.min(1, t / 0.42)
    const releaseEnv = clamp((dur + release - t) / release, 0, 1)
    const env = attack * releaseEnv
    if (env <= 0) continue
    let s = 0
    for (const f of fs) {
      const w = 2 * Math.PI * f * t
      s +=
        Math.sin(w) +
        0.5 * Math.sin(0.997 * w + 0.6) +
        0.42 * Math.sin(1.004 * w + 1.1) +
        0.16 * Math.sin(2 * w) * Math.exp(-t * 0.8)
    }
    buf[i] += (s / fs.length) * env * gain
  }
}

function bass(buf, start, note, gain = 0.115, dur = 1.6) {
  const f = freq(note)
  const i0 = Math.max(0, Math.floor(start * SR))
  const i1 = Math.min(buf.length, i0 + Math.floor(dur * SR))
  for (let i = i0; i < i1; i++) {
    const t = (i - i0) / SR
    const env = Math.min(1, t / 0.012) * Math.exp(-t / 0.55) * clamp((dur - t) / 0.2, 0, 1)
    const w = 2 * Math.PI * f * t
    const s = Math.sin(w) + 0.32 * Math.sin(2 * w) * Math.exp(-t * 2.2) + 0.1 * Math.sin(3 * w) * Math.exp(-t * 4)
    buf[i] += s * env * gain
  }
}

function pluck(buf, start, note, gain = 0.03) {
  const f = freq(note)
  const i0 = Math.max(0, Math.floor(start * SR))
  const i1 = Math.min(buf.length, i0 + Math.floor(1.2 * SR))
  for (let i = i0; i < i1; i++) {
    const t = (i - i0) / SR
    const env = Math.min(1, t / 0.008) * Math.exp(-t / 0.34)
    const w = 2 * Math.PI * f * t
    const s = Math.sin(w) + 0.22 * Math.sin(2 * w) * Math.exp(-t * 3) + 0.08 * Math.sin(4 * w) * Math.exp(-t * 6)
    buf[i] += s * env * gain
  }
}

/* ------------------------------------------------------------------ */
/*  The Birthday Waltz (3/4, 92 bpm)                                   */
/* ------------------------------------------------------------------ */

const BPM = 92
const BEAT = 60 / BPM
const BAR = 3 * BEAT

const CHORDS = {
  C: { bass: 'C3', pad: ['C4', 'E4', 'G4'], pluck: ['G4', 'C5', 'E5'] },
  F: { bass: 'F2', pad: ['F3', 'A3', 'C4', 'E4'], pluck: ['A3', 'C4', 'F4'] },
  G7: { bass: 'G2', pad: ['G3', 'B3', 'D4', 'F4'], pluck: ['B3', 'D4', 'F4'] },
  G: { bass: 'G2', pad: ['G3', 'B3', 'D4'], pluck: ['B3', 'D4', 'G4'] },
  Am: { bass: 'A2', pad: ['A3', 'C4', 'E4'], pluck: ['A3', 'C4', 'E4'] },
}

// 28 bars: 2 intro bars, a pickup bar, Happy Birthday (8), an original
// B-section (8), a sparkling reprise (8), and a final ringing C bar.
const segments = Array.from({ length: 28 }, () => [])
const setBar = (bar, ...segs) => {
  segments[bar] = segs.map(([len, chord]) => ({ len, chord }))
}
setBar(0, [3, 'C'])
setBar(1, [3, 'F'])
setBar(2, [3, 'G7'])
const happyBirthdayChords = ['C', 'G7', 'G7', 'C', 'C', 'F', 'SPLIT', 'C']
happyBirthdayChords.forEach((c, i) => {
  if (c === 'SPLIT') setBar(3 + i, [2, 'C'], [1, 'G7'])
  else setBar(3 + i, [3, c])
})
;['Am', 'F', 'C', 'G', 'Am', 'F', 'G7', 'C'].forEach((c, i) => setBar(11 + i, [3, c]))
happyBirthdayChords.forEach((c, i) => {
  if (c === 'SPLIT') setBar(19 + i, [2, 'C'], [1, 'G7'])
  else setBar(19 + i, [3, c])
})
setBar(27, [3, 'C'])

const totalSeconds = 28 * BAR + 2.9
const song = new Float32Array(Math.ceil(totalSeconds * SR))
const at = (beat) => beat * BEAT + between(-0.007, 0.007)

// Accompaniment
segments.forEach((segs, bar) => {
  let beatInBar = 0
  for (const seg of segs) {
    const chord = CHORDS[seg.chord]
    const startBeat = bar * 3 + beatInBar
    const start = at(startBeat)
    pad(song, start, seg.len * BEAT, chord.pad, seg.len === 3 ? 0.04 : 0.03)
    if (beatInBar === 0) {
      bass(song, start, chord.bass, 0.13)
      if (seg.len === 1) bass(song, at(startBeat + 0.5), chord.bass, 0.06, 0.7)
    }
    for (let b = 0; b < seg.len; b++) {
      const absBeat = startBeat + b
      if (absBeat % 3 !== 0) {
        // warm waltz plucks on beats two and three
        for (const note of chord.pluck) pluck(song, at(absBeat), note, 0.022)
      }
    }
    beatInBar += seg.len
  }
})

// Intro arpeggios
;['C4', 'E4', 'G4', 'C5', 'E5', 'G5'].forEach((n, i) => musicBox(song, at(i * 0.5), n, 0.085, { tau: 0.6, bright: 0.8 }))
;['F4', 'A4', 'C5', 'E5', 'F5', 'A5'].forEach((n, i) => musicBox(song, at(3 + i * 0.5), n, 0.08, { tau: 0.6, bright: 0.8 }))

function happyBirthday(startBeat, { octave = 0, gain = 0.185 } = {}) {
  // [beat offset from pickup, note, beats held]
  const melody = [
    [0, 'G4', 0.5],
    [0.5, 'G4', 0.5],
    [1, 'A4', 1],
    [2, 'G4', 1],
    [3, 'C5', 1],
    [4, 'B4', 2],
    [6, 'G4', 0.5],
    [6.5, 'G4', 0.5],
    [7, 'A4', 1],
    [8, 'G4', 1],
    [9, 'D5', 1],
    [10, 'C5', 2],
    [12, 'G4', 0.5],
    [12.5, 'G4', 0.5],
    [13, 'G5', 1],
    [14, 'E5', 1],
    [15, 'C5', 1],
    [16, 'B4', 1],
    [17, 'A4', 1],
    [18, 'F5', 0.5],
    [18.5, 'F5', 0.5],
    [19, 'E5', 1],
    [20, 'C5', 1],
    [21, 'D5', 1],
    [22, 'C5', 3],
  ]
  for (const [offset, note, len] of melody) {
    const f = freq(note) * 2 ** octave
    const start = at(startBeat + offset)
    musicBox(song, start, f, gain * (len >= 2 ? 1.04 : 1), { tau: len >= 2 ? 0.95 : 0.72, bright: 1 })
    if (octave !== 0) {
      musicBox(song, start + 0.012, f * 2, gain * 0.24, { tau: 0.5, bright: 1.15, ring: 1.4 })
    }
  }
}

// Happy Birthday (pickup falls on bar 2, beat 3 → absolute beat 8)
happyBirthday(8)
// Original B-section, bars 11–18
const bMelody = [
  [33, 'E5', 1],
  [34, 'A5', 1],
  [35, 'C6', 1],
  [36, 'A5', 2],
  [38, 'F5', 1],
  [39, 'E5', 1],
  [40, 'G5', 1],
  [41, 'C6', 1],
  [42, 'D6', 2],
  [44, 'B5', 1],
  [45, 'C6', 1],
  [46, 'B5', 1],
  [47, 'A5', 1],
  [48, 'A5', 1],
  [49, 'G5', 1],
  [50, 'F5', 1],
  [51, 'G5', 1],
  [52, 'B5', 1],
  [53, 'D6', 1],
  [54, 'C6', 3],
]
for (const [beat, note, len] of bMelody) {
  musicBox(song, at(beat), note, 0.17 * (len >= 2 ? 1.03 : 1), { tau: len >= 2 ? 0.95 : 0.75 })
}
// Reprise with a delicate octave-up sparkle. Pickup lands on bar 18, beat 3.
happyBirthday(56, { octave: 0, gain: 0.19 })
// Reprise sparkle notes (octave above) are added by passing a marker melody.
function repriseSparkle(startBeat) {
  const sparkles = [
    [0, 'G5'],
    [3, 'C6'],
    [6, 'G5'],
    [9, 'D6'],
    [12, 'G5'],
    [13, 'G6'],
    [15, 'C6'],
    [18, 'F6'],
    [19, 'E6'],
    [21, 'D6'],
    [22, 'C6'],
  ]
  for (const [offset, note] of sparkles) {
    musicBox(song, at(startBeat + offset) + 0.015, note, 0.038, { tau: 0.55, bright: 1.25, ring: 1.5 })
  }
}
repriseSparkle(56)
// Final bar twinkle
;['C5', 'E5', 'G5', 'C6', 'E6'].forEach((n, i) => musicBox(song, at(81 + i * 1.5), n, 0.075, { tau: 0.9, bright: 1 }))

// Gentle high-shelf "air": a very quiet, decorrelated shimmer that fades in
// and out over the loop so the music-box feels like it sits in a room.
{
  let lp = 0
  for (let i = 0; i < song.length; i++) {
    const t = i / SR
    const fade = Math.min(1, t / 0.8) * Math.min(1, (totalSeconds - t) / 2.4)
    const white = rnd() * 2 - 1
    lp += 0.12 * (white - lp)
    song[i] += (white - lp) * 0.0035 * fade
  }
}

// Fade the very end so the loop restarts cleanly.
{
  const fadeStart = 28 * BAR + 0.7
  for (let i = Math.floor(fadeStart * SR); i < song.length; i++) {
    const t = (i / SR - fadeStart) / (totalSeconds - fadeStart)
    song[i] *= Math.cos((t * Math.PI) / 2) ** 2
  }
  for (let i = 0; i < Math.floor(0.02 * SR); i++) song[i] *= i / Math.floor(0.02 * SR)
}

normalize(song, 0.84)
const wavPath = writeWav('birthday-waltz.wav', song)
console.log(`birthday-waltz.wav  ${(song.length / SR).toFixed(1)}s`)

try {
  execFileSync('afconvert', ['-f', 'm4af', '-d', 'aac', '-b', '64000', '-s', '2', wavPath, join(OUT, 'birthday-waltz.m4a')])
  console.log('birthday-waltz.m4a  (afconvert)')
} catch {
  console.log('afconvert unavailable — WAV fallback will be used')
}

/* ------------------------------------------------------------------ */
/*  Sound effects                                                      */
/* ------------------------------------------------------------------ */

// bubble pop
{
  const dur = 0.24
  const buf = new Float32Array(Math.floor(dur * SR))
  let phase = 0
  for (let i = 0; i < buf.length; i++) {
    const t = i / SR
    const f = 190 + 560 * Math.exp(-t * 34)
    phase += (2 * Math.PI * f) / SR
    const env = Math.min(1, t / 0.003) * Math.exp(-t * 26)
    buf[i] = Math.sin(phase) * env * 0.8 + Math.sin(2 * phase) * env * 0.12
  }
  for (let i = 0; i < 140; i++) buf[i] += (rnd() * 2 - 1) * 0.3 * (1 - i / 140)
  writeWav('pop.wav', normalize(buf, 0.8))
}

// tiny puff for individual candles
{
  const dur = 0.42
  const buf = new Float32Array(Math.floor(dur * SR))
  let lp = 0
  let hp = 0
  for (let i = 0; i < buf.length; i++) {
    const t = i / SR
    const env = Math.sin(Math.PI * Math.min(1, t / 0.36)) ** 1.4
    const white = rnd() * 2 - 1
    const k = 0.42 - 0.26 * (t / 0.42)
    lp += k * (white - lp)
    hp += 0.035 * (lp - hp)
    buf[i] = (lp - hp) * env * 0.55
  }
  writeWav('puff.wav', normalize(buf, 0.62))
}

// long breath for blowing out every candle
{
  const dur = 1.05
  const buf = new Float32Array(Math.floor(dur * SR))
  let lp = 0
  let hp = 0
  let lp2 = 0
  for (let i = 0; i < buf.length; i++) {
    const t = i / SR
    const swell = Math.sin(Math.PI * Math.min(1, t / 0.96)) ** 1.1
    const white = rnd() * 2 - 1
    const k = 0.48 - 0.34 * (t / dur)
    lp += k * (white - lp)
    lp2 += k * 0.55 * (lp - lp2)
    hp += 0.04 * (lp2 - hp)
    const flutter = 1 + 0.14 * Math.sin(2 * Math.PI * 11 * t)
    buf[i] = (lp2 - hp) * swell * flutter * 0.62
  }
  writeWav('blow.wav', normalize(buf, 0.66))
}

// fairy-dust sparkle for opening the envelope and little magical moments
{
  const dur = 1.25
  const buf = new Float32Array(Math.floor(dur * SR))
  const notes = ['C6', 'E6', 'G6', 'C7', 'E7']
  notes.forEach((n, i) => musicBox(buf, 0.02 + i * 0.075, n, 0.23 - i * 0.018, { tau: 0.34, bright: 1.35, ring: 1.1 }))
  let hp = 0
  let prev = 0
  for (let i = 0; i < buf.length; i++) {
    const t = i / SR
    const env = Math.min(1, t / 0.08) * Math.exp(-t * 4.2)
    const white = rnd() * 2 - 1
    hp = 0.72 * (hp + white - prev)
    prev = white
    buf[i] += hp * env * 0.035
  }
  writeWav('sparkle.wav', normalize(buf, 0.74))
}

// wish-granted fanfare
{
  const dur = 2.7
  const buf = new Float32Array(Math.floor(dur * SR))
  ;['G5', 'C6', 'E6', 'G6', 'C7'].forEach((n, i) => {
    musicBox(buf, 0.02 + i * 0.085, n, 0.21, { tau: 0.5, bright: 1.2, ring: 2.2 })
  })
  ;['C6', 'E6', 'G6', 'C7'].forEach((n) => {
    musicBox(buf, 0.44, n, 0.14, { tau: 1.05, bright: 1.05, ring: 2.2 })
    musicBox(buf, 0.46, freq(n) * 2, 0.045, { tau: 0.7, bright: 1.2, ring: 1.6 })
  })
  let hp = 0
  let prev = 0
  let lp = 0
  for (let i = 0; i < buf.length; i++) {
    const t = i / SR
    const white = rnd() * 2 - 1
    hp = 0.7 * (hp + white - prev)
    prev = white
    lp += 0.18 * (white - lp)
    const shimmer = Math.min(1, t / 0.12) * Math.exp(-t * 2.4) * 0.04
    buf[i] += hp * shimmer + lp * shimmer * 0.8
  }
  writeWav('fanfare.wav', normalize(buf, 0.8))
}

console.log('effects: pop.wav, puff.wav, blow.wav, sparkle.wav, fanfare.wav')
