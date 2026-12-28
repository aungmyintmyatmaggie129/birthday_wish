export const CONFETTI_EVENT = 'birthday:confetti'

export const CONFETTI_COLORS = [
  '#d94a28',
  '#f2b441',
  '#f8d570',
  '#3658c9',
  '#f3b6c3',
  '#bfd8c5',
  '#fffaf0',
]

export interface BurstOptions {
  /** Viewport x origin in pixels. Defaults to a spot near the centre. */
  x?: number
  /** Viewport y origin in pixels. Defaults to a spot near the middle. */
  y?: number
  /** Direction in degrees: -90 is straight up, 0 is right. */
  angle?: number
  /** Cone width in degrees. */
  spread?: number
  count?: number
  /** Initial velocity in pixels per 60fps frame. */
  power?: number
  colors?: string[]
}

export function burst(options: BurstOptions = {}): void {
  if (typeof window === 'undefined') return
  window.dispatchEvent(new CustomEvent<BurstOptions>(CONFETTI_EVENT, { detail: options }))
}

/** A happy three-part burst: confetti overhead, then cannons from both sides. */
export function celebrateBig(): void {
  if (typeof window === 'undefined') return
  const w = window.innerWidth
  const h = window.innerHeight
  const small = w < 640

  burst({
    x: w / 2,
    y: h * 0.4,
    angle: -90,
    spread: small ? 95 : 80,
    count: small ? 85 : 150,
    power: small ? 15 : 19,
  })

  window.setTimeout(() => {
    burst({
      x: -10,
      y: h * 0.78,
      angle: -58,
      spread: 42,
      count: small ? 45 : 75,
      power: small ? 20 : 26,
    })
  }, 170)

  window.setTimeout(() => {
    burst({
      x: w + 10,
      y: h * 0.78,
      angle: -122,
      spread: 42,
      count: small ? 45 : 75,
      power: small ? 20 : 26,
    })
  }, 260)
}
