import { AnimatePresence, motion } from 'motion/react'
import { CANDLE_XS, CAKE_VIEW_H, CAKE_VIEW_W } from '../lib/cake'

interface CakeStageProps {
  lit: boolean[]
  /** Index of the candle currently under the pointer, if any. */
  hovered?: number | null
  /** Index of the candle whose (HTML) button has keyboard focus, if any. */
  focused?: number | null
  className?: string
}

const CANDLE_STYLES = [
  { fill: 'url(#cs-stripe-pink)', top: '#fbe3e8', delay: '0s', duration: '0.72s' },
  { fill: 'url(#cs-stripe-cream)', top: '#fffaf0', delay: '-0.25s', duration: '0.8s' },
  { fill: 'url(#cs-stripe-sky)', top: '#dbeaf8', delay: '-0.5s', duration: '0.67s' },
]

const CANDLES = CANDLE_XS.map((x, index) => ({ x, ...CANDLE_STYLES[index] }))

const STAR = 'M0 -10 C1 -3.4 3.4 -1 10 0 3.4 1 1 3.4 0 10 -1 3.4 -3.4 1 -10 0 -3.4 -1 -1 -3.4 0 -10Z'

function Star({ x, y, scale = 1, fill = '#f8d570', opacity = 1 }: { x: number; y: number; scale?: number; fill?: string; opacity?: number }) {
  return <path d={STAR} fill={fill} opacity={opacity} transform={`translate(${x} ${y}) scale(${scale})`} />
}

/**
 * The big two-tier cake illustration. Flames react to the `lit` array, one
 * entry per candle. Interaction is handled by the HTML buttons overlaid on the
 * stage, so this SVG stays purely presentational.
 */
export function CakeStage({ lit, hovered = null, focused = null, className }: CakeStageProps) {
  return (
    <svg
      viewBox={`0 0 ${CAKE_VIEW_W} ${CAKE_VIEW_H}`}
      className={className}
      role="img"
      aria-label="A two-tier birthday cake on a cake stand with three striped candles."
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <radialGradient id="cs-stage" cx="50%" cy="46%" r="52%">
          <stop offset="0" stopColor="#f2b441" stopOpacity="0.34" />
          <stop offset="0.55" stopColor="#d98a2a" stopOpacity="0.12" />
          <stop offset="1" stopColor="#f2b441" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="cs-shadow" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#000000" stopOpacity="0.62" />
          <stop offset="0.7" stopColor="#000000" stopOpacity="0.18" />
          <stop offset="1" stopColor="#000000" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="cs-coral" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f27c5b" />
          <stop offset="1" stopColor="#d64e2c" />
        </linearGradient>
        <linearGradient id="cs-blue" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#4c71e3" />
          <stop offset="1" stopColor="#2b46b1" />
        </linearGradient>
        <linearGradient id="cs-cream" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fffdf7" />
          <stop offset="1" stopColor="#f5e8d3" />
        </linearGradient>
        <radialGradient id="cs-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#ffe9a8" stopOpacity="0.85" />
          <stop offset="0.42" stopColor="#ffd36a" stopOpacity="0.34" />
          <stop offset="1" stopColor="#ffd36a" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="cs-flame" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#ef6f31" />
          <stop offset="0.55" stopColor="#f8c453" />
          <stop offset="1" stopColor="#ffe9a8" />
        </linearGradient>

        <filter id="cs-frost" x="-30%" y="-30%" width="160%" height="190%">
          <feDropShadow dx="0" dy="4" stdDeviation="2.6" floodColor="#5a200f" floodOpacity="0.38" />
        </filter>
        <filter id="cs-soft-shadow" x="-25%" y="-25%" width="150%" height="170%">
          <feDropShadow dx="0" dy="9" stdDeviation="8" floodColor="#000000" floodOpacity="0.32" />
        </filter>

        <pattern id="cs-stripe-pink" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(38)">
          <rect width="10" height="10" fill="#f3b6c3" />
          <rect width="4" height="10" fill="#fffaf0" />
        </pattern>
        <pattern id="cs-stripe-cream" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(38)">
          <rect width="10" height="10" fill="#fffaf0" />
          <rect width="4" height="10" fill="#d94a28" />
        </pattern>
        <pattern id="cs-stripe-sky" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(38)">
          <rect width="10" height="10" fill="#b9d5f0" />
          <rect width="4" height="10" fill="#3658c9" />
        </pattern>

        <clipPath id="cs-bottom-tier">
          <rect x="218" y="340" width="244" height="112" rx="22" />
        </clipPath>
        <clipPath id="cs-top-tier">
          <rect x="268" y="238" width="144" height="104" rx="18" />
        </clipPath>
      </defs>

      {/* Stage lights and rings */}
      <ellipse cx="340" cy="288" rx="330" ry="272" fill="url(#cs-stage)" />
      <circle cx="340" cy="286" r="242" fill="none" stroke="#f5eee0" strokeOpacity="0.13" strokeWidth="1.5" strokeDasharray="3 11" strokeLinecap="round" />
      <circle cx="340" cy="286" r="208" fill="none" stroke="#f5eee0" strokeOpacity="0.07" strokeWidth="1.5" />

      {/* Floating sparkles */}
      <g className="animate-float-soft" style={{ animationDuration: '7s' }}>
        <Star x={104} y={138} scale={1.15} fill="#f2b441" opacity={0.9} />
      </g>
      <g className="animate-float-soft" style={{ animationDuration: '6s', animationDelay: '-2s' }}>
        <Star x={582} y={112} scale={0.8} fill="#fffaf0" opacity={0.65} />
      </g>
      <g className="animate-float-soft" style={{ animationDuration: '8s', animationDelay: '-4s' }}>
        <Star x={606} y={296} scale={0.9} fill="#f8d570" opacity={0.8} />
        <Star x={82} y={332} scale={0.72} fill="#f3b6c3" opacity={0.85} />
      </g>
      <circle cx="146" cy="102" r="4" fill="#f3b6c3" opacity="0.8" />
      <circle cx="556" cy="204" r="4.4" fill="#fffaf0" opacity="0.45" />
      <circle cx="128" cy="252" r="3.2" fill="#f8d570" opacity="0.7" />
      <circle cx="598" cy="418" r="3.4" fill="#f3b6c3" opacity="0.6" />
      <path d="M84 206q9-13 18 0t18 0" fill="none" stroke="#f3b6c3" strokeWidth="5" strokeLinecap="round" opacity="0.55" />
      <path d="M558 348q8-11 16 0t16 0" fill="none" stroke="#f8d570" strokeWidth="4.5" strokeLinecap="round" opacity="0.5" />

      {/* Floor */}
      <ellipse cx="340" cy="516" rx="250" ry="38" fill="url(#cs-shadow)" />
      <ellipse cx="176" cy="514" rx="8" ry="4" fill="#f2b441" opacity="0.55" />
      <ellipse cx="512" cy="520" rx="9" ry="4.5" fill="#f3b6c3" opacity="0.55" />
      <ellipse cx="484" cy="508" rx="5" ry="2.6" fill="#fffaf0" opacity="0.35" />
      <ellipse cx="204" cy="526" rx="5" ry="2.4" fill="#fffaf0" opacity="0.3" />

      {/* Cake stand */}
      <ellipse cx="340" cy="515" rx="86" ry="15" fill="#e3cfaf" />
      <ellipse cx="340" cy="511" rx="86" ry="14" fill="#fff8ea" />
      <path d="M324 458H356L368 506H312Z" fill="#e8d4b5" />
      <path d="M333 458H342L338 506H323Z" fill="#fffaf0" opacity="0.55" />
      <ellipse cx="340" cy="464" rx="202" ry="30" fill="#dcc7a8" />
      <ellipse cx="340" cy="456" rx="202" ry="30" fill="#fff8ea" />
      <ellipse cx="340" cy="457" rx="179" ry="23.5" fill="none" stroke="#ead7ba" strokeWidth="2.5" />
      <ellipse cx="340" cy="452" rx="130" ry="17" fill="#1e1a15" opacity="0.12" />

      {/* Bottom tier */}
      <g filter="url(#cs-soft-shadow)">
        <rect x="218" y="340" width="244" height="112" rx="22" fill="url(#cs-coral)" />
      </g>
      <g clipPath="url(#cs-bottom-tier)">
        <rect x="218" y="430" width="244" height="14" fill="#f3b6c3" />
        {Array.from({ length: 16 }, (_, i) => (
          <circle key={i} cx={228 + i * 15} cy="437" r="2.4" fill="#fffaf0" />
        ))}
        <rect x="234" y="346" width="14" height="74" rx="7" fill="#fffaf0" opacity="0.13" />
        <Star x={272} y={410} scale={0.9} fill="#f8d570" />
        <Star x={414} y={412} scale={0.78} fill="#f8d570" />
        <circle cx="342" cy="417" r="3" fill="#fffaf0" opacity="0.9" />
        <circle cx="238" cy="418" r="2.8" fill="#fffaf0" opacity="0.85" />
        <circle cx="428" cy="420" r="2.5" fill="#f8d570" />
      </g>

      {/* Bottom frosting */}
      <g filter="url(#cs-frost)">
        <rect x="208" y="322" width="264" height="56" rx="28" fill="url(#cs-cream)" />
        <rect x="220" y="350" width="34" height="54" rx="17" fill="url(#cs-cream)" />
        <rect x="260" y="350" width="24" height="32" rx="12" fill="url(#cs-cream)" />
        <rect x="290" y="350" width="38" height="74" rx="19" fill="url(#cs-cream)" />
        <rect x="334" y="350" width="24" height="40" rx="12" fill="url(#cs-cream)" />
        <rect x="364" y="350" width="32" height="58" rx="16" fill="url(#cs-cream)" />
        <rect x="402" y="350" width="22" height="34" rx="11" fill="url(#cs-cream)" />
        <rect x="430" y="350" width="28" height="48" rx="14" fill="url(#cs-cream)" />
      </g>

      {/* Top tier */}
      <g filter="url(#cs-soft-shadow)">
        <rect x="268" y="238" width="144" height="104" rx="18" fill="url(#cs-blue)" />
      </g>
      <g clipPath="url(#cs-top-tier)">
        <rect x="279" y="246" width="10" height="86" rx="5" fill="#fffaf0" opacity="0.16" />
        <Star x={287} y={316} scale={0.85} fill="#f8d570" />
        <Star x={392} y={319} scale={0.75} fill="#fffaf0" />
        <circle cx="309" cy="329" r="2.9" fill="#fffaf0" opacity="0.9" />
        <circle cx="351" cy="323" r="2.7" fill="#f3b6c3" />
        <circle cx="376" cy="331" r="2.5" fill="#f8d570" />
        <circle cx="280" cy="332" r="2.2" fill="#f3b6c3" />
        <path d="M342 331l7 4M346 328l2 9" stroke="#fffaf0" strokeWidth="2.4" strokeLinecap="round" opacity="0.8" />
      </g>

      {/* Top frosting */}
      <g filter="url(#cs-frost)">
        <rect x="260" y="220" width="160" height="44" rx="22" fill="url(#cs-cream)" />
        <rect x="270" y="246" width="18" height="44" rx="9" fill="url(#cs-cream)" />
        <rect x="292" y="246" width="16" height="26" rx="8" fill="url(#cs-cream)" />
        <rect x="314" y="246" width="24" height="58" rx="12" fill="url(#cs-cream)" />
        <rect x="344" y="246" width="18" height="34" rx="9" fill="url(#cs-cream)" />
        <rect x="368" y="246" width="20" height="46" rx="10" fill="url(#cs-cream)" />
        <rect x="393" y="246" width="16" height="28" rx="8" fill="url(#cs-cream)" />
      </g>

      {/* Candles */}
      {CANDLES.map((candle, index) => {
        const isLit = lit[index] !== false
        return (
          <g
            key={candle.x}
            className="candle-group"
            data-lit={isLit}
            data-hovered={hovered === index}
            data-focused={focused === index}
          >
            {/* Candle body */}
            <rect x={candle.x - 6.5} y="166" width="13" height="68" rx="6" fill={candle.fill} />
            <rect x={candle.x - 6.5} y="166" width="13" height="68" rx="6" fill="none" stroke="#1e1a15" strokeOpacity="0.12" />
            <ellipse cx={candle.x} cy="167" rx="6.5" ry="2.7" fill={candle.top} />
            <line x1={candle.x} y1="168" x2={candle.x} y2="157" stroke="#1e1a15" strokeWidth="2.4" strokeLinecap="round" />

            {/* Flame or smoke */}
            <AnimatePresence initial={false}>
              {isLit && (
                <motion.g
                  key="flame"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.28, ease: 'easeOut' }}
                >
                  <circle cx={candle.x} cy="138" r="64" fill="url(#cs-glow)" className="animate-glow" />
                  <g transform={`translate(${candle.x} 138) scale(1.35)`}>
                    <g
                      className="flame-flicker"
                      style={{ animationDelay: candle.delay, animationDuration: candle.duration }}
                    >
                      <path d="M0 12C-9 10-10-1-1-15 0-17 1-17 2-15 11-2 9 10 0 12Z" fill="url(#cs-flame)" />
                      <path d="M0 8C-4 7-4 1 0-6 4 1 4 7 0 8Z" fill="#fff4c8" />
                    </g>
                  </g>
                  <circle
                    cx={candle.x}
                    cy="132"
                    r="35"
                    fill="none"
                    stroke="#f8d570"
                    strokeWidth="2.4"
                    strokeDasharray="3 7"
                    strokeLinecap="round"
                    className="candle-ring"
                  />
                </motion.g>
              )}
            </AnimatePresence>

            {!isLit && (
              <motion.g
                key="smoke"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: [0, 0.65, 0], y: -46 }}
                transition={{ duration: 1.45, times: [0, 0.2, 1], ease: 'easeOut' }}
                fill="none"
                stroke="#f5eee0"
                strokeLinecap="round"
                pointerEvents="none"
              >
                <path d={`M${candle.x} 152C${candle.x - 8} 141 ${candle.x + 8} 135 ${candle.x} 123C${candle.x - 6} 114 ${candle.x + 5} 108 ${candle.x + 2} 97`} strokeWidth="3" opacity="0.5" />
                <path d={`M${candle.x + 7} 154C${candle.x + 2} 146 ${candle.x + 13} 138 ${candle.x + 8} 128`} strokeWidth="2" opacity="0.35" />
              </motion.g>
            )}

          </g>
        )
      })}

      {/* Strawberries and macarons on the plate */}
      <g transform="translate(182 448) scale(1.28)">
        <path d="M0-9C11-12 15-1 9 7 6 12 2 15 0 16-2 15-6 12-9 7-15-1-11-12 0-9Z" fill="#e14f2c" />
        <path d="M-7-7l4-5 3 5 4-5 3 5 4-3-1 6-7 1-7-1-4-1Z" fill="#4e7b5f" transform="translate(0 -1)" />
        <circle cx="-3" cy="1" r="1.1" fill="#ffe1a6" />
        <circle cx="3" cy="3" r="1.1" fill="#ffe1a6" />
        <circle cx="0" cy="8" r="1.1" fill="#ffe1a6" />
        <circle cx="-4" cy="7" r="1" fill="#ffe1a6" />
        <circle cx="5" cy="8" r="1" fill="#ffe1a6" />
      </g>
      <g transform="translate(498 446) scale(1.24)">
        <path d="M0-9C11-12 15-1 9 7 6 12 2 15 0 16-2 15-6 12-9 7-15-1-11-12 0-9Z" fill="#e14f2c" />
        <path d="M-7-7l4-5 3 5 4-5 3 5 4-3-1 6-7 1-7-1-4-1Z" fill="#4e7b5f" transform="translate(0 -1)" />
        <circle cx="-3" cy="1" r="1.1" fill="#ffe1a6" />
        <circle cx="3" cy="3" r="1.1" fill="#ffe1a6" />
        <circle cx="0" cy="8" r="1.1" fill="#ffe1a6" />
      </g>
      <g transform="translate(156 462) scale(1.18)">
        <ellipse cx="0" cy="5" rx="17" ry="7.5" fill="#e8a2b1" />
        <rect x="-16" y="-2" width="32" height="6" rx="3" fill="#fff8ea" />
        <ellipse cx="0" cy="-3" rx="17" ry="9" fill="#f7c3cf" />
        <path d="M-9-6c3-3 8-4 12-4" fill="none" stroke="#fffaf0" strokeWidth="2.4" strokeLinecap="round" opacity="0.75" />
      </g>
      <g transform="translate(524 460) scale(1.18)">
        <ellipse cx="0" cy="5" rx="17" ry="7.5" fill="#d9a53c" />
        <rect x="-16" y="-2" width="32" height="6" rx="3" fill="#fff8ea" />
        <ellipse cx="0" cy="-3" rx="17" ry="9" fill="#f8d570" />
        <path d="M-9-6c3-3 8-4 12-4" fill="none" stroke="#fffaf0" strokeWidth="2.4" strokeLinecap="round" opacity="0.75" />
      </g>
    </svg>
  )
}
