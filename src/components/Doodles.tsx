import type { CSSProperties } from 'react'

interface DoodleProps {
  className?: string
}

interface SparkleProps extends DoodleProps {
  style?: CSSProperties
}

/** Four-point sparkle. */
export function Sparkle({ className, style }: SparkleProps) {
  return (
    <svg viewBox="0 0 32 32" className={className} style={style} aria-hidden="true" fill="none">
      <path
        d="M16 0c1.5 9.2 6.8 14.5 16 16-9.2 1.5-14.5 6.8-16 16C14.5 22.8 9.2 17.5 0 16 9.2 14.5 14.5 9.2 16 0Z"
        fill="currentColor"
      />
    </svg>
  )
}

/** Chubby eight-point star sticker. */
export function Starburst({ className }: DoodleProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true" fill="none">
      <path
        d="M24 1.5c1.8 8.9 5.9 14.4 13.3 16.6 3 .9 6.2 2.1 9.2 3.4-8.3 2.4-13.5 6-16 12.9-1.1 3-2.5 6.2-4 9.1-2.2-8.3-5.8-13.6-12.6-16.2-3-1.2-6.2-2.6-9.4-4.2 8.4-2.2 13.8-5.9 16.4-12.9C22.1 7.3 23.1 4.4 24 1.5Z"
        fill="currentColor"
      />
    </svg>
  )
}

/** Hand-drawn underline swash. */
export function Underline({ className }: DoodleProps) {
  return (
    <svg viewBox="0 0 300 28" className={className} aria-hidden="true" fill="none" preserveAspectRatio="none">
      <path
        d="M4 16C57 5 109 23 163 13 204 5 247 6 296 15"
        stroke="currentColor"
        strokeWidth="7"
        strokeLinecap="round"
      />
      <path
        d="M24 23C80 15 129 25 183 19"
        stroke="currentColor"
        strokeWidth="3.5"
        strokeLinecap="round"
        opacity=".55"
      />
    </svg>
  )
}

/** Loose curly arrow. Point it with a rotation utility. */
export function CurlyArrow({ className }: DoodleProps) {
  return (
    <svg viewBox="0 0 120 96" className={className} aria-hidden="true" fill="none">
      <path
        d="M8 22c25-15 59-11 77 10 9 10 14 24 12 41"
        stroke="currentColor"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      <path
        d="M83 61c5 5 9 9 14 12 3-6 5-11 6-18"
        stroke="currentColor"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

interface FlowerProps extends DoodleProps {
  petals?: string
  center?: string
}

/** Simple retro daisy. */
export function Flower({ className, petals = '#f3b6c3', center = '#f2b441' }: FlowerProps) {
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden="true" fill="none">
      {Array.from({ length: 8 }).map((_, i) => (
        <ellipse
          key={i}
          cx="60"
          cy="31"
          rx="13.5"
          ry="23"
          fill={petals}
          transform={`rotate(${i * 45} 60 60)`}
        />
      ))}
      <circle cx="60" cy="60" r="17" fill={center} />
      <circle cx="60" cy="60" r="17" stroke="#1e1a15" strokeOpacity=".14" strokeWidth="1.5" />
    </svg>
  )
}

/** A tiny four-petal flower with a dot centre. */
export function Clover({ className }: DoodleProps) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true" fill="none">
      <circle cx="20" cy="10" r="9" fill="currentColor" />
      <circle cx="30" cy="20" r="9" fill="currentColor" />
      <circle cx="20" cy="30" r="9" fill="currentColor" />
      <circle cx="10" cy="20" r="9" fill="currentColor" />
      <circle cx="20" cy="20" r="4.5" fill="#fffaf0" />
    </svg>
  )
}

/** Squiggly confetti streamer. */
export function Streamer({ className }: DoodleProps) {
  return (
    <svg viewBox="0 0 90 60" className={className} aria-hidden="true" fill="none">
      <path
        d="M4 44c12-22 22-4 33-18S55 8 62 24s15 15 24-2"
        stroke="currentColor"
        strokeWidth="6"
        strokeLinecap="round"
      />
    </svg>
  )
}
