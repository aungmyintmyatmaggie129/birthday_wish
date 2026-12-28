interface PartySceneProps {
  className?: string
}

const FLAGS: Array<[number, number, string]> = [
  [155, 153, '#d94a28'],
  [190, 162, '#fffaf0'],
  [226, 167, '#f3b6c3'],
  [262, 167, '#f2b441'],
  [298, 162, '#fffaf0'],
  [334, 153, '#d94a28'],
  [370, 140, '#f3b6c3'],
]

const DAISY_PETALS = Array.from({ length: 8 }, (_, i) => i * 45)

const STAR_PATH = 'M0 -10 C1 -3.4 3.4 -1 10 0 3.4 1 1 3.4 0 10 -1 3.4 -3.4 1 -10 0 -3.4 -1 -1 -3.4 0 -10Z'

function CakeStar({ x, y, scale = 1, fill = '#f8d570', opacity = 1 }: { x: number; y: number; scale?: number; fill?: string; opacity?: number }) {
  return <path d={STAR_PATH} fill={fill} opacity={opacity} transform={`translate(${x} ${y}) scale(${scale})`} />
}

/**
 * Hand-drawn, poster-style birthday still life used as the "photo" in the hero
 * collage. Entirely vector so it stays crisp at any size.
 */
export function PartyScene({ className }: PartySceneProps) {
  return (
    <svg
      viewBox="0 0 520 620"
      className={className}
      role="img"
      aria-label="An illustrated birthday cake with three candles, flowers, balloons and a wrapped present on a gingham table."
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="ps-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f9cd67" />
          <stop offset="1" stopColor="#eda438" />
        </linearGradient>
        <linearGradient id="ps-arch" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#4a6ddd" />
          <stop offset="1" stopColor="#2943ac" />
        </linearGradient>
        <linearGradient id="ps-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#cfe4f7" />
          <stop offset="1" stopColor="#a5c5e8" />
        </linearGradient>
        <linearGradient id="ps-coral" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f27c5b" />
          <stop offset="1" stopColor="#d9512e" />
        </linearGradient>
        <linearGradient id="ps-coral-vase" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ee6f4e" />
          <stop offset="1" stopColor="#c8401f" />
        </linearGradient>
        <linearGradient id="ps-blue" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#4b70e2" />
          <stop offset="1" stopColor="#2a45b1" />
        </linearGradient>
        <linearGradient id="ps-gift" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#4b70e2" />
          <stop offset="1" stopColor="#2d49b5" />
        </linearGradient>
        <linearGradient id="ps-cream" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fffcf4" />
          <stop offset="1" stopColor="#f4e6cf" />
        </linearGradient>
        <radialGradient id="ps-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#fff1b8" stopOpacity="0.9" />
          <stop offset="0.45" stopColor="#ffd36a" stopOpacity="0.38" />
          <stop offset="1" stopColor="#ffd36a" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="ps-flame" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#ef6f31" />
          <stop offset="0.55" stopColor="#f8c453" />
          <stop offset="1" stopColor="#ffe9a8" />
        </linearGradient>
        <linearGradient id="ps-balloon" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f16848" />
          <stop offset="1" stopColor="#d24423" />
        </linearGradient>
        <linearGradient id="ps-balloon-pink" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f9cbd4" />
          <stop offset="1" stopColor="#eb9fb1" />
        </linearGradient>

        <filter id="ps-frost" x="-25%" y="-25%" width="150%" height="170%">
          <feDropShadow dx="0" dy="3" stdDeviation="2.2" floodColor="#6f2a16" floodOpacity="0.3" />
        </filter>
        <filter id="ps-soft-shadow" x="-30%" y="-30%" width="160%" height="180%">
          <feDropShadow dx="0" dy="5" stdDeviation="4" floodColor="#1e1a15" floodOpacity="0.22" />
        </filter>

        <pattern id="ps-gingham" width="48" height="42" patternUnits="userSpaceOnUse">
          <rect width="48" height="42" fill="#fff8ea" />
          <rect width="24" height="42" fill="#ef9077" opacity="0.5" />
          <rect width="48" height="21" fill="#ef9077" opacity="0.5" />
        </pattern>
        <pattern id="ps-scallop" width="16" height="18" patternUnits="userSpaceOnUse">
          <rect width="16" height="8" fill="#fff8ea" />
          <circle cx="8" cy="8" r="7.4" fill="#fff8ea" />
        </pattern>
        <pattern id="ps-dots" width="15" height="15" patternUnits="userSpaceOnUse">
          <circle cx="4.5" cy="4.5" r="2.6" fill="#fff8ea" opacity="0.9" />
        </pattern>
        <pattern id="ps-stripe-pink" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(38)">
          <rect width="9" height="9" fill="#f3b6c3" />
          <rect width="3.5" height="9" fill="#fffaf0" />
        </pattern>
        <pattern id="ps-stripe-cream" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(38)">
          <rect width="9" height="9" fill="#fffaf0" />
          <rect width="3.5" height="9" fill="#d94a28" />
        </pattern>
        <pattern id="ps-stripe-sky" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(38)">
          <rect width="9" height="9" fill="#b9d5f0" />
          <rect width="3.5" height="9" fill="#3658c9" />
        </pattern>

        <clipPath id="ps-inner-arch">
          <path d="M118 620V268a142 142 0 0 1 284 0v352Z" />
        </clipPath>
        <clipPath id="ps-bottom-tier">
          <rect x="166" y="394" width="188" height="104" rx="18" />
        </clipPath>
        <clipPath id="ps-top-tier">
          <rect x="200" y="298" width="120" height="96" rx="16" />
        </clipPath>
      </defs>

      {/* Backdrop */}
      <rect width="520" height="620" fill="url(#ps-bg)" />
      <circle cx="46" cy="84" r="118" fill="#fad57c" opacity="0.55" />
      <circle cx="500" cy="574" r="138" fill="#e59d33" opacity="0.5" />

      {/* Arch */}
      <path d="M92 620V268a168 168 0 0 1 336 0v620Z" fill="url(#ps-arch)" />
      <path d="M118 620V268a142 142 0 0 1 284 0v352Z" fill="url(#ps-sky)" />

      {/* Inside the arch: sun, clouds and bunting */}
      <g clipPath="url(#ps-inner-arch)">
        <circle cx="346" cy="220" r="42" fill="#f8d570" />
        {Array.from({ length: 10 }, (_, i) => {
          const angle = (i * 36 * Math.PI) / 180
          return (
            <line
              key={i}
              x1={346 + Math.cos(angle) * 51}
              y1={220 + Math.sin(angle) * 51}
              x2={346 + Math.cos(angle) * 63}
              y2={220 + Math.sin(angle) * 63}
              stroke="#f8d570"
              strokeWidth="5"
              strokeLinecap="round"
            />
          )
        })}
        <g fill="#fffaf0" opacity="0.9">
          <ellipse cx="158" cy="244" rx="28" ry="11" />
          <ellipse cx="174" cy="236" rx="17" ry="12" />
          <ellipse cx="143" cy="238" rx="14" ry="9" />
        </g>

        <path d="M134 146Q262 196 390 130" fill="none" stroke="#fffaf0" strokeWidth="2.5" strokeLinecap="round" />
        {FLAGS.map(([x, y, fill], i) => (
          <g key={i} transform={`rotate(${i < 3 ? -8 + i * 2 : i > 3 ? 5 - (i - 4) * 2 : 0} ${x} ${y})`}>
            <path d={`M${x - 13} ${y}L${x + 13} ${y + 1}L${x} ${y + 31}Z`} fill={fill} />
            {i % 2 === 0 && <circle cx={x} cy={y + 10} r="2.4" fill={fill === '#fffaf0' ? '#d94a28' : '#fffaf0'} opacity="0.85" />}
          </g>
        ))}
      </g>

      {/* Balloons */}
      <g>
        <path d="M430 250C444 310 420 380 450 460" fill="none" stroke="#5b3b17" strokeWidth="2" strokeLinecap="round" opacity="0.5" />
        <path d="M476 312C466 360 480 410 456 458" fill="none" stroke="#5b3b17" strokeWidth="2" strokeLinecap="round" opacity="0.5" />

        <ellipse cx="430" cy="188" rx="44" ry="54" fill="url(#ps-balloon)" />
        <path d="M444 238l-14 0 7 11Z" fill="#c94121" />
        <path d="M408 166c-8 8-12 19-11 31" fill="none" stroke="#fffaf0" strokeWidth="5" strokeLinecap="round" opacity="0.55" />

        <ellipse cx="476" cy="264" rx="36" ry="46" fill="url(#ps-balloon-pink)" />
        <ellipse cx="476" cy="264" rx="36" ry="46" fill="url(#ps-dots)" opacity="0.85" />
        <path d="M488 306l-12 0 6 10Z" fill="#e696aa" />
        <path d="M456 246c-5 7-8 15-8 24" fill="none" stroke="#fffaf0" strokeWidth="4.5" strokeLinecap="round" opacity="0.65" />
      </g>

      {/* Tablecloth */}
      <rect x="0" y="486" width="520" height="140" fill="url(#ps-gingham)" />
      <rect x="0" y="482" width="520" height="18" fill="url(#ps-scallop)" />
      <rect x="0" y="540" width="520" height="90" fill="#1e1a15" opacity="0.06" />

      {/* Flowers in a vase */}
      <g>
        <path d="M102 430C100 402 96 378 90 352" fill="none" stroke="#4e7b5f" strokeWidth="3.6" strokeLinecap="round" />
        <path d="M106 430C112 400 124 374 134 342" fill="none" stroke="#4e7b5f" strokeWidth="3.6" strokeLinecap="round" />
        <path d="M110 430C122 414 138 398 150 380" fill="none" stroke="#4e7b5f" strokeWidth="3.2" strokeLinecap="round" />

        <ellipse cx="111" cy="398" rx="13" ry="5" fill="#6a987a" transform="rotate(-36 111 398)" />
        <ellipse cx="86" cy="404" rx="12" ry="4.6" fill="#4e7b5f" transform="rotate(38 86 404)" />
        <ellipse cx="119" cy="382" rx="12" ry="5" fill="#4e7b5f" transform="rotate(-54 119 382)" />
        <ellipse cx="130" cy="404" rx="12" ry="4.6" fill="#6a987a" transform="rotate(-22 130 404)" />
        <ellipse cx="139" cy="398" rx="9" ry="3.8" fill="#4e7b5f" transform="rotate(12 139 398)" />

        {/* Daisy */}
        {DAISY_PETALS.map((angle) => (
          <ellipse key={angle} cx="90" cy="322" rx="8.5" ry="17" fill="#fffaf0" transform={`rotate(${angle} 90 350)`} />
        ))}
        <circle cx="90" cy="350" r="10.5" fill="#f2b441" />
        <circle cx="90" cy="350" r="4.6" fill="#d94a28" />

        {/* Pink peony */}
        {Array.from({ length: 5 }, (_, i) => (
          <circle
            key={i}
            cx={134 + Math.cos((i * 72 * Math.PI) / 180) * 13}
            cy={344 + Math.sin((i * 72 * Math.PI) / 180) * 13}
            r="14.5"
            fill="#f3b6c3"
          />
        ))}
        {Array.from({ length: 5 }, (_, i) => (
          <circle
            key={`inner-${i}`}
            cx={134 + Math.cos(((i * 72 + 36) * Math.PI) / 180) * 6}
            cy={344 + Math.sin(((i * 72 + 36) * Math.PI) / 180) * 6}
            r="8.5"
            fill="#f9ccd6"
          />
        ))}
        <circle cx="134" cy="344" r="6.5" fill="#f2b441" />

        {/* Little red bloom */}
        {Array.from({ length: 5 }, (_, i) => (
          <circle
            key={i}
            cx={150 + Math.cos((i * 72 * Math.PI) / 180) * 7.5}
            cy={379 + Math.sin((i * 72 * Math.PI) / 180) * 7.5}
            r="8"
            fill="#d94a28"
          />
        ))}
        <circle cx="150" cy="379" r="5" fill="#f8d570" />

        {/* Vase */}
        <g filter="url(#ps-soft-shadow)">
          <path
            d="M96 424h20l-2 13c11 9 22 20 22 36 0 15-13 25-30 25s-30-10-30-25c0-16 11-27 22-36Z"
            fill="url(#ps-coral-vase)"
          />
        </g>
        <path
          d="M96 424h20l-2 13c11 9 22 20 22 36 0 15-13 25-30 25s-30-10-30-25c0-16 11-27 22-36Z"
          fill="url(#ps-dots)"
          opacity="0.55"
        />
        <rect x="91" y="418" width="30" height="10" rx="5" fill="#fffaf0" />
        <path d="M96 428c1 0 2 0 3 0" stroke="#fffaf0" strokeWidth="2" strokeLinecap="round" opacity="0.7" />
      </g>

      {/* Gift under the balloons */}
      <g filter="url(#ps-soft-shadow)">
        <rect x="432" y="468" width="48" height="38" rx="5" fill="url(#ps-gift)" />
        <rect x="427" y="460" width="58" height="13" rx="4" fill="#4d72e4" />
        <rect x="450" y="460" width="11" height="46" fill="#f8d570" />
        <rect x="427" y="481" width="58" height="8" fill="#f8d570" />
        <path d="M455 461c-9-15-25-12-20 0 4 6 13 3 20 0Zm1 0c9-15 25-12 20 0-4 6-13 3-20 0Z" fill="#f8d570" />
        <circle cx="455.5" cy="461" r="4.5" fill="#d94a28" />
      </g>

      {/* Cake stand */}
      <ellipse cx="260" cy="514" rx="164" ry="25" fill="#1e1a15" opacity="0.17" />
      <ellipse cx="260" cy="537" rx="64" ry="11" fill="#e3cfaf" />
      <ellipse cx="260" cy="534" rx="64" ry="10" fill="#fffaf0" />
      <path d="M246 502h28l8 31h-44Z" fill="#e8d4b5" />
      <path d="M252 502h8l-6 31h-9Z" fill="#fffaf0" opacity="0.55" />
      <ellipse cx="260" cy="502" rx="148" ry="21" fill="#e1ccad" />
      <ellipse cx="260" cy="497" rx="148" ry="21" fill="#fff8ea" />
      <ellipse cx="260" cy="498" rx="131" ry="16.5" fill="none" stroke="#ead7ba" strokeWidth="2" />

      {/* Bottom tier */}
      <g filter="url(#ps-soft-shadow)">
        <rect x="166" y="394" width="188" height="104" rx="18" fill="url(#ps-coral)" />
      </g>
      <g clipPath="url(#ps-bottom-tier)">
        <rect x="166" y="468" width="188" height="15" fill="#f3b6c3" />
        {[177, 191, 205, 219, 233, 247, 261, 275, 289, 303, 317, 331, 345].map((x) => (
          <circle key={x} cx={x} cy="475.5" r="2.1" fill="#fffaf0" />
        ))}
        <rect x="180" y="398" width="12" height="66" rx="6" fill="#fffaf0" opacity="0.14" />
        <CakeStar x={187} y={434} scale={0.82} fill="#f8d570" />
        <CakeStar x={333} y={438} scale={0.7} fill="#f8d570" />
        <circle cx="207" cy="443" r="2.6" fill="#fffaf0" opacity="0.92" />
        <circle cx="268" cy="446" r="2.3" fill="#f8d570" />
        <circle cx="312" cy="440" r="2.8" fill="#f3b6c3" />
        <circle cx="286" cy="459" r="2" fill="#fffaf0" opacity="0.85" />
        <circle cx="196" cy="458" r="2" fill="#f8d570" />
      </g>

      {/* Bottom tier frosting */}
      <g filter="url(#ps-frost)">
        <rect x="160" y="380" width="200" height="46" rx="23" fill="url(#ps-cream)" />
        <rect x="169" y="404" width="26" height="42" rx="13" fill="url(#ps-cream)" />
        <rect x="201" y="404" width="18" height="24" rx="9" fill="url(#ps-cream)" />
        <rect x="226" y="404" width="28" height="56" rx="14" fill="url(#ps-cream)" />
        <rect x="262" y="404" width="20" height="30" rx="10" fill="url(#ps-cream)" />
        <rect x="290" y="404" width="26" height="46" rx="13" fill="url(#ps-cream)" />
        <rect x="323" y="404" width="18" height="26" rx="9" fill="url(#ps-cream)" />
        <rect x="342" y="404" width="13" height="40" rx="6.5" fill="url(#ps-cream)" />
      </g>

      {/* Top tier */}
      <g filter="url(#ps-soft-shadow)">
        <rect x="200" y="298" width="120" height="96" rx="16" fill="url(#ps-blue)" />
      </g>
      <g clipPath="url(#ps-top-tier)">
        <rect x="208" y="302" width="9" height="72" rx="4.5" fill="#fffaf0" opacity="0.16" />
        <CakeStar x={218} y={362} scale={0.7} fill="#f8d570" />
        <CakeStar x={301} y={362} scale={0.62} fill="#fffaf0" />
        <circle cx="236" cy="376" r="2.4" fill="#fffaf0" opacity="0.9" />
        <circle cx="280" cy="381" r="2.4" fill="#f3b6c3" />
        <circle cx="312" cy="380" r="2" fill="#f8d570" />
        <circle cx="207" cy="380" r="2" fill="#f3b6c3" />
        <path d="M266 366l6 4M269 364l2 8" stroke="#fffaf0" strokeWidth="2.2" strokeLinecap="round" opacity="0.8" />
      </g>

      {/* Top tier frosting */}
      <g filter="url(#ps-frost)">
        <rect x="194" y="282" width="132" height="38" rx="19" fill="url(#ps-cream)" />
        <rect x="202" y="304" width="16" height="36" rx="8" fill="url(#ps-cream)" />
        <rect x="222" y="304" width="15" height="22" rx="7.5" fill="url(#ps-cream)" />
        <rect x="241" y="304" width="20" height="46" rx="10" fill="url(#ps-cream)" />
        <rect x="267" y="304" width="15" height="26" rx="7.5" fill="url(#ps-cream)" />
        <rect x="287" y="304" width="18" height="40" rx="9" fill="url(#ps-cream)" />
        <rect x="308" y="304" width="13" height="22" rx="6.5" fill="url(#ps-cream)" />
      </g>

      {/* Candles */}
      {[
        { x: 232, fill: 'url(#ps-stripe-pink)', top: '#fbe3e8', delay: '0s', duration: '0.72s' },
        { x: 260, fill: 'url(#ps-stripe-cream)', top: '#fffaf0', delay: '-0.26s', duration: '0.78s' },
        { x: 288, fill: 'url(#ps-stripe-sky)', top: '#dbeaf8', delay: '-0.5s', duration: '0.68s' },
      ].map((candle) => (
        <g key={candle.x}>
          <circle cx={candle.x} cy="212" r="46" fill="url(#ps-glow)" />
          <rect x={candle.x - 5.5} y="234" width="11" height="56" rx="5" fill={candle.fill} />
          <rect x={candle.x - 5.5} y="234" width="11" height="56" rx="5" fill="none" stroke="#1e1a15" strokeOpacity="0.1" />
          <ellipse cx={candle.x} cy="235" rx="5.5" ry="2.2" fill={candle.top} />
          <line x1={candle.x} y1="235" x2={candle.x} y2="224" stroke="#1e1a15" strokeWidth="2" strokeLinecap="round" />
          <g transform={`translate(${candle.x} 211)`}>
            <g className="flame-flicker" style={{ animationDelay: candle.delay, animationDuration: candle.duration }}>
              <path d="M0 12C-9 10-10-1-1-15 0-17 1-17 2-15 11-2 9 10 0 12Z" fill="url(#ps-flame)" />
              <path d="M0 8C-4 7-4 1 0-6 4 1 4 7 0 8Z" fill="#fff4c8" />
            </g>
          </g>
        </g>
      ))}

      {/* Strawberries and a macaron on the plate */}
      <g transform="translate(140 495)">
        <path d="M0-9C11-12 15-1 9 7 6 12 2 15 0 16-2 15-6 12-9 7-15-1-11-12 0-9Z" fill="#e14f2c" />
        <path d="M-7-7l4-5 3 5 4-5 3 5 4-3-1 6-7 1-7-1-4-1Z" fill="#4e7b5f" transform="translate(0 -1)" />
        <circle cx="-3" cy="1" r="1.1" fill="#ffe1a6" />
        <circle cx="3" cy="3" r="1.1" fill="#ffe1a6" />
        <circle cx="0" cy="8" r="1.1" fill="#ffe1a6" />
        <circle cx="-4" cy="7" r="1" fill="#ffe1a6" />
        <circle cx="5" cy="8" r="1" fill="#ffe1a6" />
      </g>
      <g transform="translate(371 492) scale(.82)">
        <path d="M0-9C11-12 15-1 9 7 6 12 2 15 0 16-2 15-6 12-9 7-15-1-11-12 0-9Z" fill="#e14f2c" />
        <path d="M-7-7l4-5 3 5 4-5 3 5 4-3-1 6-7 1-7-1-4-1Z" fill="#4e7b5f" transform="translate(0 -1)" />
        <circle cx="-3" cy="1" r="1.2" fill="#ffe1a6" />
        <circle cx="3" cy="3" r="1.2" fill="#ffe1a6" />
        <circle cx="0" cy="8" r="1.2" fill="#ffe1a6" />
      </g>
      <g transform="translate(398 502)">
        <ellipse cx="0" cy="5" rx="17" ry="7.5" fill="#e8a2b1" />
        <rect x="-16" y="-2" width="32" height="6" rx="3" fill="#fff8ea" />
        <ellipse cx="0" cy="-3" rx="17" ry="9" fill="#f7c3cf" />
        <path d="M-9-6c3-3 8-4 12-4" fill="none" stroke="#fffaf0" strokeWidth="2.4" strokeLinecap="round" opacity="0.75" />
      </g>

      {/* Airborne confetti */}
      <CakeStar x={176} y={68} scale={0.8} fill="#fffaf0" />
      <circle cx="208" cy="94" r="4.5" fill="#3658c9" />
      <path d="M296 62q8-11 16 0t16 0" fill="none" stroke="#d94a28" strokeWidth="5" strokeLinecap="round" />
      <circle cx="360" cy="86" r="4.2" fill="#fffaf0" />
      <CakeStar x={398} y={58} scale={0.65} fill="#d94a28" />
      <CakeStar x={136} y={300} scale={0.55} fill="#f8d570" />
      <circle cx="380" cy="354" r="4" fill="#f3b6c3" />
      <path d="M366 390q5-8 10 0t10 0" fill="none" stroke="#d94a28" strokeWidth="3.5" strokeLinecap="round" />
      <CakeStar x={132} y={478} scale={0.55} fill="#fffaf0" />
      <circle cx="500" cy="452" r="4" fill="#fffaf0" />
      <CakeStar x={32} y={552} scale={0.7} fill="#f8d570" />
      <path d="M472 586q7-9 14 0t14 0" fill="none" stroke="#fffaf0" strokeWidth="4" strokeLinecap="round" opacity="0.85" />
      <circle cx="28" cy="612" r="4" fill="#3658c9" opacity="0.7" />
    </svg>
  )
}
