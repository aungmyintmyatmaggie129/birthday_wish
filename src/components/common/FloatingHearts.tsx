import { useMemo } from 'react'
import type { CSSProperties } from 'react'

interface FloatingHeartsProps {
  /** How many little hearts / sparkles drift through the layer. */
  count?: number
  className?: string
}

type ParticleKind = 'heart' | 'spark' | 'dot'

interface Particle {
  left: number
  size: number
  duration: number
  delay: number
  drift: number
  spin: number
  opacity: number
  color: string
  kind: ParticleKind
}

const COLORS = ['#f7a3bb', '#f9b9ca', '#ffd1dc', '#f3b7e0', '#fbc7b3', '#ffffff']
const HEART_PATH =
  'M50 88 C20 64 4 46 4 28 C4 13 16 4 29 4 C39 4 46 10 50 19 C54 10 61 4 71 4 C84 4 96 13 96 28 C96 46 80 64 50 88 Z'
const SPARK_PATH =
  'M0 -12 C1.5 -4 4 -1.5 12 0 C4 1.5 1.5 4 0 12 C-1.5 4 -4 1.5 -12 0 C-4 -1.5 -1.5 -4 0 -12Z'

function makeRng(seed: number) {
  let state = seed >>> 0
  return () => {
    state = (state * 1664525 + 1013904223) >>> 0
    return state / 4294967296
  }
}

function buildParticles(count: number): Particle[] {
  const rnd = makeRng(20260108)
  const particles: Particle[] = []
  for (let i = 0; i < count; i++) {
    const roll = rnd()
    const kind: ParticleKind = roll < 0.62 ? 'heart' : roll < 0.85 ? 'spark' : 'dot'
    const baseSize = kind === 'heart' ? 14 + rnd() * 22 : kind === 'spark' ? 10 + rnd() * 12 : 6 + rnd() * 8
    particles.push({
      left: (i / count) * 100 + (rnd() - 0.5) * (70 / count),
      size: Math.round(baseSize),
      duration: 18 + rnd() * 16,
      delay: -rnd() * 30,
      drift: Math.round((rnd() - 0.5) * 140),
      spin: Math.round((rnd() - 0.5) * 80),
      opacity: Number((kind === 'dot' ? 0.35 : 0.4 + rnd() * 0.35).toFixed(2)),
      color: COLORS[Math.floor(rnd() * COLORS.length)],
      kind,
    })
  }
  return particles
}

function ParticleShape({ particle }: { particle: Particle }) {
  if (particle.kind === 'heart') {
    return (
      <svg viewBox="0 0 100 92" className="size-full drop-shadow-[0_4px_8px_rgba(214,96,134,0.18)]" aria-hidden="true">
        <path d={HEART_PATH} fill="currentColor" />
        <path d="M26 16 C15 20 10 31 12 42" fill="none" stroke="rgba(255,255,255,0.55)" strokeWidth="6" strokeLinecap="round" />
      </svg>
    )
  }
  if (particle.kind === 'spark') {
    return (
      <svg viewBox="-14 -14 28 28" className="size-full" aria-hidden="true">
        <path d={SPARK_PATH} fill="currentColor" />
      </svg>
    )
  }
  return (
    <span
      className="block size-full rounded-full"
      style={{ background: 'radial-gradient(circle at 35% 32%, #ffffff 0%, currentColor 70%)' }}
    />
  )
}

/** Slow, low-opacity hearts and sparkles drifting up behind the page. */
export default function FloatingHearts({ count = 16, className = '' }: FloatingHeartsProps) {
  const particles = useMemo(() => buildParticles(count), [count])

  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      {particles.map((particle, index) => (
        <span
          key={index}
          className="floating-heart"
          style={
            {
              left: `${particle.left}%`,
              width: `${particle.size}px`,
              height: `${particle.size}px`,
              color: particle.color,
              '--heart-duration': `${particle.duration.toFixed(1)}s`,
              '--heart-delay': `${particle.delay.toFixed(1)}s`,
              '--heart-drift': `${particle.drift}px`,
              '--heart-spin': `${particle.spin}deg`,
              '--heart-opacity': particle.opacity,
            } as CSSProperties
          }
        >
          <ParticleShape particle={particle} />
        </span>
      ))}
    </div>
  )
}
