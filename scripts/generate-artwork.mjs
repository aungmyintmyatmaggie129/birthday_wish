/**
 * Renders the placeholder artwork used by the memory album and music player:
 * eight illustrated "memory photos" and four album covers, all drawn as SVG
 * and rasterised to JPG with headless Chrome.
 *
 *   node scripts/generate-artwork.mjs
 *
 * Replace any file in public/images/memories or public/images/music-covers
 * with your own photo / cover art (same file names) whenever you like.
 */
import { execFileSync } from 'node:child_process'
import { existsSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

const OUT_MEMORIES = 'public/images/memories'
const OUT_COVERS = 'public/images/music-covers'
const OUT_DECOR = 'public/images/decorations'
for (const dir of [OUT_MEMORIES, OUT_COVERS, OUT_DECOR]) mkdirSync(dir, { recursive: true })

const CHROME = [
  process.env.CHROME_PATH,
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/Applications/Chromium.app/Contents/MacOS/Chromium',
  '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
  '/usr/bin/chromium-browser',
].filter(Boolean).find((p) => existsSync(p))
if (!CHROME) {
  console.error('No Chrome/Chromium found. Set CHROME_PATH to your browser binary.')
  process.exit(1)
}

const work = mkdtempSync(join(tmpdir(), 'artwork-'))

function render(svg, width, height, outPng, outJpg) {
  const html = `<!doctype html><html><head><meta charset="utf-8"><style>html,body{margin:0;background:#fff}svg{display:block}</style></head><body>${svg}</body></html>`
  writeFileSync(join(work, 'page.html'), html)
  execFileSync(CHROME, [
    '--headless=new',
    '--disable-gpu',
    '--hide-scrollbars',
    '--force-device-scale-factor=1',
    '--no-first-run',
    '--no-default-browser-check',
    `--user-data-dir=${join(work, 'profile')}`,
    `--window-size=${width},${height}`,
    `--screenshot=${outPng}`,
    `file://${join(work, 'page.html')}`,
  ], { stdio: 'ignore' })
  execFileSync('sips', ['-s', 'format', 'jpeg', '-s', 'formatOptions', '86', outPng, '--out', outJpg], { stdio: 'ignore' })
}

/* ------------------------------------------------------------------ */
/*  Shared drawing helpers                                             */
/* ------------------------------------------------------------------ */

const HEART = 'M50 88 C20 64 4 46 4 28 C4 13 16 4 29 4 C39 4 46 10 50 19 C54 10 61 4 71 4 C84 4 96 13 96 28 C96 46 80 64 50 88 Z'
const SPARK = 'M0 -12 C1.5 -4 4 -1.5 12 0 C4 1.5 1.5 4 0 12 C-1.5 4 -4 1.5 -12 0 C-4 -1.5 -1.5 -4 0 -12Z'

const heart = (cx, cy, s, fill, op = 1, rot = 0) =>
  `<path d="${HEART}" fill="${fill}" opacity="${op}" transform="translate(${cx} ${cy}) rotate(${rot}) scale(${s / 100}) translate(-50 -46)"/>`
const spark = (cx, cy, s, fill, op = 1, rot = 0) =>
  `<path d="${SPARK}" fill="${fill}" opacity="${op}" transform="translate(${cx} ${cy}) rotate(${rot}) scale(${s / 12})"/>`

const grain = (w, h, op = 0.06) =>
  `<filter id="grain"><feTurbulence type="fractalNoise" baseFrequency=".8" numOctaves="2" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/></filter><rect width="${w}" height="${h}" filter="url(#grain)" opacity="${op}" style="mix-blend-mode:multiply"/>`

const vignette = (w, h, op = 0.26) =>
  `<radialGradient id="vig" cx="50%" cy="46%" r="72%"><stop offset="62%" stop-color="#3d1b2a" stop-opacity="0"/><stop offset="100%" stop-color="#3d1b2a" stop-opacity="${op}"/></radialGradient><rect width="${w}" height="${h}" fill="url(#vig)"/>`

const wrap = (w, h, defs, body, grainOp = 0.05) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><defs>${defs}</defs>${body}${grain(w, h, grainOp)}${vignette(w, h)}</svg>`

const linear = (id, stops, x1 = 0, y1 = 0, x2 = 0, y2 = 1) =>
  `<linearGradient id="${id}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}">${stops.map(([o, c, a = 1]) => `<stop offset="${o}" stop-color="${c}" stop-opacity="${a}"/>`).join('')}</linearGradient>`

const dots = (seed, w, h, count, fill, op = 0.5) => {
  let s = seed
  const rnd = () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296)
  let out = ''
  for (let i = 0; i < count; i++) {
    const r = 1 + rnd() * 2.4
    out += `<circle cx="${(rnd() * w).toFixed(1)}" cy="${(rnd() * h).toFixed(1)}" r="${r.toFixed(1)}" fill="${fill}" opacity="${(op * (0.4 + rnd() * 0.6)).toFixed(2)}"/>`
  }
  return out
}

const W = 1200
const H = 900
const memories = []
const covers = []

const cloud = (x, y, s, fill, op = 0.9) =>
  `<g transform="translate(${x} ${y}) scale(${s})" fill="${fill}" opacity="${op}"><ellipse cx="0" cy="0" rx="78" ry="30"/><ellipse cx="-52" cy="10" rx="52" ry="24"/><ellipse cx="54" cy="12" rx="56" ry="24"/><ellipse cx="-14" cy="-22" rx="46" ry="32"/><ellipse cx="28" cy="-16" rx="36" ry="26"/></g>`

const birds = (x, y, s, color) =>
  `<g fill="none" stroke="${color}" stroke-width="${s * 0.22}" stroke-linecap="round" opacity=".8">
    <path d="M${x - 26 * s} ${y} q ${13 * s} ${-12 * s} ${26 * s} 0 q ${13 * s} ${-12 * s} ${26 * s} 0"/>
    <path d="M${x + 44 * s} ${y - 28 * s} q ${9 * s} ${-8 * s} ${18 * s} 0 q ${9 * s} ${-8 * s} ${18 * s} 0" transform="scale(.7)" transform-origin="${x} ${y}"/>
  </g>`

/* 1 — Sunset by the sea */
function sceneSunset() {
  const defs =
    linear('sky', [[0, '#7b6bb5'], [0.38, '#e38fa6'], [0.72, '#ffb98a'], [1, '#ffe0b0']]) +
    linear('sea', [[0, '#f6a58c'], [0.35, '#b86c98'], [1, '#4f3b78']]) +
    `<radialGradient id="sun"><stop offset="0" stop-color="#fff6d6"/><stop offset=".55" stop-color="#ffd27a"/><stop offset="1" stop-color="#ffb36b" stop-opacity=".6"/></radialGradient>` +
    `<filter id="blur"><feGaussianBlur stdDeviation="28"/></filter>`
  let waves = ''
  for (let i = 0; i < 11; i++) {
    const y = 560 + i * 28
    const w = 210 - i * 12
    waves += `<rect x="${600 - w / 2 + (i % 2 ? 34 : -18)}" y="${y}" width="${w + (i % 3) * 26}" height="${9 + i * 0.5}" rx="5" fill="#ffe3b3" opacity="${(0.55 - i * 0.04).toFixed(2)}"/>`
  }
  const body = `
    <rect width="${W}" height="${H}" fill="url(#sky)"/>
    <circle cx="880" cy="300" r="190" fill="#ffd98f" opacity=".45" filter="url(#blur)"/>
    <circle cx="880" cy="340" r="98" fill="url(#sun)"/>
    ${cloud(220, 190, 1.5, '#ffd9d2', 0.55)}
    ${cloud(1010, 150, 1.05, '#ffe6d4', 0.5)}
    ${cloud(560, 110, 0.8, '#f3b6d2', 0.4)}
    ${birds(430, 250, 1, '#5b3b66')}
    ${birds(760, 180, 0.7, '#5b3b66')}
    <rect y="500" width="${W}" height="400" fill="url(#sea)"/>
    ${waves}
    <path d="M0 520 Q160 430 330 500 T640 505 L640 560 L0 560 Z" fill="#5a3a72" opacity=".9"/>
    <path d="M700 516 Q900 440 1200 512 L1200 560 L700 560 Z" fill="#5a3a72" opacity=".75"/>
    <g transform="translate(215 498)">
      <ellipse cx="0" cy="34" rx="96" ry="12" fill="#3c2452" opacity=".35"/>
      <path d="M-62 14 L62 14 L44 40 L-44 40 Z" fill="#3a2145"/>
      <rect x="-5" y="-132" width="10" height="150" fill="#3a2145"/>
      <path d="M6 -128 L96 -128 L74 -88 L6 -88 Z" fill="#ffe9d2"/>
      <path d="M74 -128 L96 -128 L74 -88 Z" fill="#f3a0a8"/>
      <path d="M6 -128 L74 -88 M0 -40 L58 -40 L70 -58 L6 -58 Z" fill="#f7b9c0" opacity=".9"/>
    </g>
    <g stroke="#3a2145" stroke-width="7" stroke-linecap="round">
      <path d="M470 560 L470 470"/><path d="M570 560 L570 470"/>
    </g>
    <g fill="#3a2145">
      <ellipse cx="512" cy="486" rx="20" ry="30"/><circle cx="512" cy="448" r="15"/>
      <ellipse cx="548" cy="492" rx="19" ry="28"/><circle cx="550" cy="454" r="14"/>
      <path d="M544 438 q 14 2 20 14 q -12 6 -22 -2 Z" fill="#3a2145"/>
    </g>
    <path d="M466 566 Q540 578 612 566 L612 596 Q540 608 466 596 Z" fill="#341d42"/>
    ${heart(760, 300, 46, '#fff1df', 0.85, 14)}
    ${heart(180, 330, 30, '#fff1df', 0.6, -18)}
    ${spark(1060, 430, 18, '#fff3cf', 0.9)}
    ${spark(360, 150, 14, '#fff3cf', 0.8)}
  `
  return wrap(W, H, defs, body)
}

/* 2 — Coffee & long talks (top-down table) */
function sceneCoffee() {
  const defs =
    `<radialGradient id="table" cx="50%" cy="45%" r="75%"><stop offset="0" stop-color="#f7c9b6"/><stop offset="1" stop-color="#d98f86"/></radialGradient>` +
    `<pattern id="stripes" width="120" height="120" patternUnits="userSpaceOnUse" patternTransform="rotate(-24)"><rect width="120" height="120" fill="#e7a598"/><rect width="60" height="120" fill="#dea091" opacity=".5"/></pattern>` +
    `<radialGradient id="coffee" cx="42%" cy="38%" r="70%"><stop offset="0" stop-color="#c98b5e"/><stop offset="1" stop-color="#7c4a30"/></radialGradient>` +
    `<radialGradient id="tea" cx="45%" cy="40%" r="70%"><stop offset="0" stop-color="#f0b47c"/><stop offset="1" stop-color="#b96c3f"/></radialGradient>` +
    `<filter id="soft"><feGaussianBlur stdDeviation="10"/></filter>`
  const body = `
    <rect width="${W}" height="${H}" fill="url(#table)"/>
    <rect x="-100" y="-100" width="${W + 200}" height="${H + 200}" fill="url(#stripes)" opacity=".22"/>
    <g transform="rotate(-8 600 450)">
      <ellipse cx="330" cy="520" rx="290" ry="250" fill="#3d1b2a" opacity=".18" filter="url(#soft)"/>
      <ellipse cx="330" cy="500" rx="270" ry="230" fill="#fff4e6"/>
      <ellipse cx="330" cy="500" rx="246" ry="206" fill="none" stroke="#f2b8b0" stroke-width="3" stroke-dasharray="4 14" stroke-linecap="round"/>
      <circle cx="330" cy="470" r="168" fill="#fffaf3"/>
      <circle cx="330" cy="470" r="168" fill="none" stroke="#f0c3bb" stroke-width="5"/>
      <circle cx="330" cy="470" r="140" fill="url(#coffee)"/>
      <circle cx="330" cy="470" r="122" fill="none" stroke="#f6d3b0" stroke-width="10" opacity=".5"/>
      ${heart(330, 468, 128, '#fff3df', 0.96, 0)}
      <circle cx="386" cy="452" r="24" fill="#fbe6cb" opacity=".65"/>
      <path d="M170 690 q 20 60 120 70" stroke="#f0c0b6" stroke-width="9" fill="none" stroke-linecap="round"/>
      <rect x="540" y="640" width="200" height="12" rx="6" fill="#c9a189" transform="rotate(24 640 646)"/>
      <ellipse cx="742" cy="716" rx="26" ry="16" fill="#d8b39a" transform="rotate(24 742 716)"/>
    </g>
    <g transform="rotate(10 880 330)">
      <ellipse cx="880" cy="392" rx="190" ry="170" fill="#3d1b2a" opacity=".16" filter="url(#soft)"/>
      <ellipse cx="880" cy="378" rx="176" ry="158" fill="#fff7ee"/>
      <ellipse cx="880" cy="378" rx="152" ry="136" fill="none" stroke="#f2b8b0" stroke-width="3" stroke-dasharray="4 14" stroke-linecap="round"/>
      <circle cx="880" cy="350" r="106" fill="url(#tea)"/>
      <circle cx="880" cy="350" r="106" fill="none" stroke="#fff7ee" stroke-width="8"/>
      <path d="M846 330 q 22 -18 46 -4 q -18 2 -24 18" stroke="#ffe7c7" stroke-width="7" fill="none" stroke-linecap="round" opacity=".8"/>
      <rect x="1010" y="330" width="74" height="42" rx="20" fill="none" stroke="#fff7ee" stroke-width="14"/>
    </g>
    <g transform="translate(790 690) rotate(-14)">
      <ellipse cx="0" cy="10" rx="86" ry="60" fill="#3d1b2a" opacity=".15" filter="url(#soft)"/>
      <ellipse cx="0" cy="0" rx="82" ry="56" fill="#f6c88f"/>
      <ellipse cx="0" cy="-4" rx="66" ry="42" fill="#eab068"/>
      ${[0, 1, 2, 3, 4, 5].map((i) => `<circle cx="${-46 + i * 18}" cy="${-16 + (i % 2) * 14}" r="6" fill="#5e3423"/>`).join('')}
    </g>
    <g transform="translate(140 190)">
      <ellipse cx="0" cy="72" rx="74" ry="24" fill="#3d1b2a" opacity=".14" filter="url(#soft)"/>
      <path d="M-40 50 q -16 -70 22 -96 q 40 24 18 96 Z" fill="#fff1e4"/>
      <path d="M-22 50 q -6 -52 4 -84" stroke="#e58e9a" stroke-width="7" fill="none" stroke-linecap="round"/>
      <circle cx="-20" cy="-58" r="28" fill="#f4a3b0"/>
      <circle cx="8" cy="-40" r="22" fill="#ffcad0"/>
      <circle cx="-42" cy="-34" r="18" fill="#f7b8c2"/>
      <path d="M10 10 q 34 -26 58 -4 q -26 20 -58 4 Z" fill="#8fbf8f"/>
    </g>
    ${spark(1080, 160, 22, '#fff6e2', 0.9)}
    ${spark(90, 640, 16, '#fff6e2', 0.8)}
    ${heart(600, 130, 44, '#fff3e6', 0.9, -12)}
    ${heart(560, 200, 26, '#fff3e6', 0.65, 10)}
    ${heart(990, 590, 34, '#fff3e6', 0.7, 16)}
  `
  return wrap(W, H, defs, body)
}

/* 3 — Under the stars */
function sceneStars() {
  const defs =
    linear('night', [[0, '#1c1b45'], [0.5, '#3b2c6b'], [1, '#8a5487']]) +
    `<radialGradient id="moon"><stop offset="0" stop-color="#fff8dc"/><stop offset="1" stop-color="#ffe6a8"/></radialGradient>` +
    `<filter id="glow"><feGaussianBlur stdDeviation="22"/></filter>` +
    linear('hill1', [[0, '#3a2a66'], [1, '#241a48']]) +
    linear('hill2', [[0, '#241a48'], [1, '#170f34']])
  let stars = ''
  const rnd = (() => { let s = 12345; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296) })()
  for (let i = 0; i < 90; i++) {
    const x = rnd() * W, y = rnd() * 560, r = 1 + rnd() * 2.6
    stars += `<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${r.toFixed(1)}" fill="#fff6d8" opacity="${(0.35 + rnd() * 0.65).toFixed(2)}"/>`
  }
  const body = `
    <rect width="${W}" height="${H}" fill="url(#night)"/>
    ${stars}
    <circle cx="880" cy="220" r="150" fill="#ffe9a8" opacity=".28" filter="url(#glow)"/>
    <path d="M840 120 a 108 108 0 1 0 96 168 a 86 86 0 1 1 -96 -168 Z" fill="url(#moon)"/>
    <g stroke="url(#moon)" stroke-linecap="round" fill="none" opacity=".9">
      <path d="M250 150 L410 210" stroke-width="5"/>
      <path d="M410 210 L470 200" stroke-width="2.5"/>
    </g>
    ${spark(250, 150, 26, '#fff6d8', 1)}
    ${spark(620, 110, 16, '#ffe9b8', 0.9)}
    ${spark(1090, 330, 20, '#ffe9b8', 0.85)}
    ${spark(140, 380, 14, '#ffe9b8', 0.7)}
    ${cloud(360, 470, 1.4, '#6b4b93', 0.35)}
    ${cloud(980, 520, 1.2, '#7b559f', 0.3)}
    <path d="M0 640 Q220 520 480 610 T980 590 T1200 630 L1200 900 L0 900 Z" fill="url(#hill1)"/>
    <path d="M0 750 Q300 650 620 730 T1200 700 L1200 900 L0 900 Z" fill="url(#hill2)"/>
    <g transform="translate(560 640)">
      <ellipse cx="0" cy="70" rx="150" ry="16" fill="#100a28" opacity=".5"/>
      <path d="M-26 62 q -6 -66 18 -92 q 4 20 14 28 q 16 -44 48 -50 q -10 24 2 40 q 10 26 0 74 Z" fill="#120c2c"/>
      <circle cx="22" cy="-34" r="20" fill="#120c2c"/>
      <path d="M-70 48 q -24 -56 12 -84 q 30 32 18 84 Z" fill="#1a1138"/>
      <circle cx="-42" cy="-38" r="17" fill="#1a1138"/>
      <path d="M-50 -52 q 18 -14 42 0 q -12 12 -42 0 Z" fill="#120c2c"/>
      <path d="M-4 6 q 26 -18 48 -2" stroke="#120c2c" stroke-width="9" stroke-linecap="round" fill="none"/>
    </g>
    ${heart(650, 560, 26, '#ff9db4', 0.95, 12)}
    ${heart(680, 505, 16, '#ffb7c8', 0.8, -8)}
    ${`<g fill="#2a1c55"><circle cx="150" cy="740" r="14"/><circle cx="178" cy="754" r="10"/><circle cx="118" cy="758" r="9"/></g>`}
    ${`<g fill="#ffe7b0" opacity=".7"><circle cx="150" cy="730" r="2"/><circle cx="182" cy="744" r="2"/><circle cx="110" cy="750" r="2"/></g>`}
  `
  return wrap(W, H, defs, body)
}

/* 4 — Rainy day umbrella */
function sceneRain() {
  const defs =
    linear('rainy', [[0, '#9fb4d4'], [0.55, '#c8cfe4'], [1, '#e9d5e0']]) +
    `<radialGradient id="puddle" cx="50%" cy="50%" r="60%"><stop offset="0" stop-color="#f7d9e6"/><stop offset="1" stop-color="#b6b6d8"/></radialGradient>` +
    linear('umb', [[0, '#f08a9a'], [0.6, '#e2647d'], [1, '#c94a6b']], 0, 0, 1, 1) +
    `<filter id="blur"><feGaussianBlur stdDeviation="16"/></filter>`
  let rain = ''
  const rnd = (() => { let s = 777; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296) })()
  for (let i = 0; i < 70; i++) {
    const x = rnd() * 1400 - 100, y = rnd() * 760, len = 26 + rnd() * 40
    rain += `<line x1="${x.toFixed(0)}" y1="${y.toFixed(0)}" x2="${(x - 14).toFixed(0)}" y2="${(y + len).toFixed(0)}" stroke="#ffffff" stroke-width="${(1.2 + rnd() * 1.6).toFixed(1)}" stroke-linecap="round" opacity="${(0.25 + rnd() * 0.4).toFixed(2)}"/>`
  }
  const scallop = (() => {
    const cx = 600, cy = 360, r = 300
    let d = `M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy}`
    const n = 4
    for (let i = n - 1; i >= 0; i--) {
      const x0 = cx - r + ((i + 1) * 2 * r) / n
      const x1 = cx - r + (i * 2 * r) / n
      d += ` Q ${(x0 + x1) / 2} ${cy + 54} ${x1} ${cy}`
    }
    return d + ' Z'
  })()
  const body = `
    <rect width="${W}" height="${H}" fill="url(#rainy)"/>
    <circle cx="210" cy="170" r="120" fill="#fff6f0" opacity=".5" filter="url(#blur)"/>
    <circle cx="1010" cy="130" r="150" fill="#ffd9e5" opacity=".55" filter="url(#blur)"/>
    ${cloud(240, 150, 1.6, '#8a9bc0', 0.55)}
    ${cloud(960, 190, 1.35, '#98a6c8', 0.5)}
    ${cloud(620, 90, 1.0, '#e3e7f4', 0.7)}
    <rect y="650" width="${W}" height="250" fill="#a8b5d4" opacity=".55"/>
    <ellipse cx="600" cy="810" rx="420" ry="66" fill="url(#puddle)" opacity=".85"/>
    <ellipse cx="610" cy="812" rx="250" ry="30" fill="none" stroke="#fff" stroke-width="3" opacity=".5"/>
    <ellipse cx="610" cy="812" rx="150" ry="18" fill="none" stroke="#fff" stroke-width="2" opacity=".45"/>
    <g transform="translate(50 40)">
      <ellipse cx="610" cy="742" rx="240" ry="24" fill="#4a4a7a" opacity=".3" filter="url(#blur)"/>
      <path d="${scallop}" fill="url(#umb)"/>
      <path d="M600 360 Q 470 190 300 360 Q 450 300 600 360 Z" fill="#f7a2b2" opacity=".95"/>
      <path d="M600 360 Q 730 190 900 360 Q 750 300 600 360 Z" fill="#d9567a" opacity=".95"/>
      <path d="M300 360 Q 450 420 600 360 Q 750 420 900 360" fill="none" stroke="#a83a5c" stroke-width="5" opacity=".45"/>
      <rect x="594" y="360" width="12" height="360" rx="6" fill="#4a3150"/>
      <path d="M600 720 q 0 44 -40 44 q -20 0 -24 -22" fill="none" stroke="#4a3150" stroke-width="12" stroke-linecap="round"/>
      <circle cx="600" cy="342" r="15" fill="#ffe0a8"/>
      ${heart(600, 250, 34, '#fff0f3', 0.9, 0)}
      <g transform="translate(690 742)">
        <ellipse cx="0" cy="-14" rx="38" ry="26" fill="#fff3ea"/>
        <circle cx="30" cy="-30" r="20" fill="#fff3ea"/>
        <path d="M16 -46 l 4 -18 l 14 14 Z M42 -46 l 10 -16 l 6 18 Z" fill="#fff3ea"/>
        <path d="M44 -32 l 16 -4 l -8 10 Z" fill="#f2a0a8"/>
        <circle cx="20" cy="-66" r="5" fill="#f2a0a8"/>
        <circle cx="52" cy="-64" r="5" fill="#f2a0a8"/>
      </g>
    </g>
    ${rain}
    <g fill="none" stroke="#ffffff" stroke-width="3" opacity=".7">
      <path d="M330 760 q 14 -12 28 0"/><path d="M840 740 q 12 -10 24 0"/><path d="M480 850 q 16 -14 32 0"/>
    </g>
  `
  return wrap(W, H, defs, body)
}

memories.push(
  { file: 'memory-01.jpg', svg: sceneSunset },
  { file: 'memory-02.jpg', svg: sceneCoffee },
  { file: 'memory-03.jpg', svg: sceneStars },
  { file: 'memory-04.jpg', svg: sceneRain },
)

/* 5 — Spring picnic */
function scenePicnic() {
  const defs =
    linear('spring', [[0, '#bfe3f2'], [0.5, '#e8f3e4'], [1, '#fde8d8']]) +
    `<radialGradient id="sun5"><stop offset="0" stop-color="#fff7cf"/><stop offset="1" stop-color="#ffe08a"/></radialGradient>` +
    linear('hillA', [[0, '#a7d49b'], [1, '#7dbb86']]) +
    linear('hillB', [[0, '#8cc78c'], [1, '#5fa276']]) +
    `<filter id="soft"><feGaussianBlur stdDeviation="9"/></filter>`
  const blossoms = Array.from({ length: 34 }, (_, i) => {
    const a = (i * 137.5 * Math.PI) / 180
    const r = 30 + (i / 34) * 170
    const x = 270 + Math.cos(a) * r * 1.12
    const y = 330 + Math.sin(a) * r * 0.82 - 30
    return `<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${(13 + (i % 4) * 4).toFixed(0)}" fill="${['#ffc2cf', '#ffd6df', '#f9a8bd', '#ffe3e8'][i % 4]}"/>`
  }).join('')
  let flowers = ''
  const cols = ['#ff9fb4', '#fff3e0', '#ffd36e', '#f7b6d2', '#ffffff']
  for (let i = 0; i < 26; i++) {
    const x = 90 + ((i * 193) % 1040), y = 690 + ((i * 71) % 170)
    flowers += `<g transform="translate(${x} ${y})"><ellipse cx="0" cy="0" rx="${9 + (i % 3) * 3}" ry="7" fill="${cols[i % 5]}"/><circle cx="0" cy="0" r="3.5" fill="#ffb347"/></g>`
  }
  const body = `
    <rect width="${W}" height="${H}" fill="url(#spring)"/>
    <circle cx="980" cy="170" r="120" fill="#ffe28f" opacity=".45" filter="url(#soft)"/>
    <circle cx="980" cy="170" r="72" fill="url(#sun5)"/>
    ${cloud(220, 150, 1.3, '#ffffff', 0.85)}
    ${cloud(760, 110, 1.0, '#ffffff', 0.7)}
    <path d="M0 500 Q260 380 560 490 T1200 470 L1200 900 L0 900 Z" fill="url(#hillA)"/>
    <path d="M0 600 Q340 520 700 610 T1200 580 L1200 900 L0 900 Z" fill="url(#hillB)"/>
    <g transform="translate(60 40)">
      <path d="M270 610 q 8 -150 -12 -230 q 40 60 46 150 q 14 -84 66 -120 q -22 70 -34 200 Z" fill="#7a5238"/>
      <g>${blossoms}</g>
    </g>
    <g transform="translate(590 560) rotate(-4)">
      <path d="M0 60 L360 24 L420 200 L30 250 Z" fill="#fff4ea"/>
      <path d="M0 60 L360 24 L420 200 L30 250 Z" fill="none" stroke="#f4a9b4" stroke-width="6"/>
      ${Array.from({ length: 6 }, (_, i) => `<path d="M${20 + i * 62} ${58 - i * 6} L${44 + i * 62} ${242 - i * 8}" stroke="#f7bfc6" stroke-width="14" opacity=".65"/>`).join('')}
      ${Array.from({ length: 4 }, (_, i) => `<path d="M${10 + i * 6} ${86 + i * 46} L${392 + i * 7} ${52 + i * 44}" stroke="#f7bfc6" stroke-width="14" opacity=".65"/>`).join('')}
      <g transform="translate(70 40)">
        <path d="M0 40 q 0 96 40 96 h 110 q 40 0 40 -96 Z" fill="#d9a061"/>
        <path d="M22 46 q 6 70 26 70 h 96 q 20 0 24 -70" fill="none" stroke="#f3d2a6" stroke-width="5" opacity=".7"/>
        <path d="M-16 46 q 100 -70 206 0" fill="none" stroke="#a9743f" stroke-width="14" stroke-linecap="round"/>
        <rect x="-12" y="34" width="218" height="18" rx="9" fill="#c78e52"/>
        ${heart(96, 8, 44, '#f08fa6', 0.95, 0)}
      </g>
      <g transform="translate(300 78)">
        <ellipse cx="34" cy="24" rx="58" ry="34" fill="#fff"/>
        <ellipse cx="34" cy="24" rx="44" ry="24" fill="#fff8ef"/>
        <circle cx="12" cy="18" r="13" fill="#f06f6f"/><circle cx="40" cy="28" r="13" fill="#f08a8a"/><circle cx="56" cy="14" r="12" fill="#f06f6f"/>
      </g>
    </g>
    ${flowers}
    <g transform="translate(880 250)">
      <path d="M0 0 L56 20 L8 60 Z" fill="#ff9fb4" stroke="#fff" stroke-width="4"/>
      <path d="M0 0 Q -34 30 -20 84" stroke="#fff" stroke-width="2.5" fill="none" opacity=".8"/>
    </g>
    <g transform="translate(430 300)">
      <path d="M0 0 L40 12 L6 44 Z" fill="#ffd36e" stroke="#fff" stroke-width="4"/>
      <path d="M0 0 Q 24 26 14 66" stroke="#fff" stroke-width="2.5" fill="none" opacity=".8"/>
    </g>
    ${heart(700, 210, 38, '#ff9db4', 0.85, 14)}
    ${spark(1080, 400, 18, '#fff8e1', 0.9)}
  `
  return wrap(W, H, defs, body)
}

/* 6 — Cozy corner on a quiet evening */
function sceneCozy() {
  const defs =
    linear('wall', [[0, '#fbe3dd'], [1, '#f6c9c9']]) +
    linear('out', [[0, '#3c3866'], [0.6, '#8a5b8f'], [1, '#f0a28f']]) +
    `<radialGradient id="lamp"><stop offset="0" stop-color="#fff0b8" stop-opacity=".95"/><stop offset="1" stop-color="#ffd98a" stop-opacity="0"/></radialGradient>` +
    `<filter id="soft"><feGaussianBlur stdDeviation="10"/></filter>`
  const body = `
    <rect width="${W}" height="${H}" fill="url(#wall)"/>
    <rect y="700" width="${W}" height="200" fill="#e9b3a8"/>
    <rect y="690" width="${W}" height="18" fill="#f8d6cb"/>
    <g transform="translate(300 120)">
      <path d="M20 560 L20 160 Q20 20 210 20 Q400 20 400 160 L400 560 Z" fill="#fff7ef"/>
      <path d="M50 560 L50 166 Q50 50 210 50 Q370 50 370 166 L370 560 Z" fill="url(#out)"/>
      <g fill="#2e2a55">
        <rect x="50" y="420" width="60" height="140"/><rect x="130" y="380" width="52" height="180"/><rect x="200" y="450" width="70" height="110"/><rect x="290" y="400" width="80" height="160"/>
      </g>
      <g fill="#ffe7a8">${Array.from({ length: 14 }, (_, i) => `<rect x="${64 + (i % 7) * 42}" y="${430 + Math.floor(i / 7) * 40 + (i % 3) * 12}" width="12" height="14" rx="2" opacity="${0.5 + (i % 4) * 0.14}"/>`).join('')}</g>
      <circle cx="300" cy="150" r="40" fill="#fff3c9" opacity=".9"/>
      ${spark(120, 130, 14, '#fff8e0', 0.9)}${spark(330, 250, 10, '#fff8e0', 0.8)}${spark(90, 300, 9, '#fff8e0', 0.7)}
      <rect x="54" y="300" width="10" height="262" fill="#fff7ef"/><rect x="356" y="300" width="10" height="262" fill="#fff7ef"/>
      <rect x="46" y="300" width="328" height="14" rx="7" fill="#fff7ef"/>
      <rect x="0" y="560" width="420" height="34" rx="16" fill="#f8d6cb"/>
      <rect x="-30" y="586" width="480" height="26" rx="12" fill="#e6a99e"/>
    </g>
    <g transform="translate(480 560)">
      <ellipse cx="90" cy="150" rx="170" ry="20" fill="#b9796f" opacity=".3" filter="url(#soft)"/>
      <path d="M10 150 q 20 -110 150 -112 q 80 4 112 62 q -60 10 -96 44 q -74 22 -166 6 Z" fill="#f6f0ea"/>
      <path d="M146 40 q 30 -36 72 -24 q 26 8 30 34 q -26 14 -50 12 Z" fill="#f6f0ea"/>
      <circle cx="240" cy="46" r="34" fill="#f6f0ea"/>
      <path d="M222 16 l -6 -30 l 26 18 Z M254 14 l 10 -28 l 12 30 Z" fill="#f6f0ea"/>
      <path d="M262 44 l 26 -8 l -12 20 Z" fill="#f3a6ad"/>
      <path d="M60 112 q 60 28 130 4 q -10 36 -66 38 q -52 -2 -64 -42 Z" fill="#e7a9a0"/>
      <path d="M120 40 q -30 -20 -44 8" stroke="#f6f0ea" stroke-width="22" stroke-linecap="round" fill="none"/>
      <path d="M150 100 q 44 8 68 28 q -54 6 -92 -10 Z" fill="#efd9cf" opacity=".7"/>
    </g>
    <g transform="translate(112 520)">
      <ellipse cx="70" cy="196" rx="96" ry="18" fill="#b9796f" opacity=".3" filter="url(#soft)"/>
      <path d="M6 110 q -4 80 64 84 q 68 -4 64 -84 Z" fill="#fff7ef"/>
      <path d="M6 110 q -4 80 64 84 q 68 -4 64 -84 Z" fill="none" stroke="#f4b6b6" stroke-width="5"/>
      <path d="M134 128 q 48 4 40 38 q -8 22 -40 14" fill="none" stroke="#fff7ef" stroke-width="14"/>
      <rect x="-4" y="98" width="148" height="18" rx="9" fill="#f8c7c4"/>
      <g fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".8">
        <path d="M40 78 q -16 -22 0 -42 q 14 -18 0 -36"/><path d="M86 78 q -16 -22 0 -42 q 14 -18 0 -36"/>
      </g>
      ${heart(70, 20, 24, '#f5a3b5', 0.9, 6)}
      <ellipse cx="70" cy="106" rx="68" ry="12" fill="#f0b7a6"/>
    </g>
    <g transform="translate(840 390)">
      <circle cx="150" cy="150" r="230" fill="url(#lamp)"/>
      <rect x="140" y="170" width="16" height="180" fill="#b68962"/>
      <path d="M60 170 L236 170 L196 66 L100 66 Z" fill="#ffe6b5"/>
      <path d="M100 66 L196 66 L178 112 L118 112 Z" fill="#ffd48c"/>
      <ellipse cx="148" cy="380" rx="74" ry="16" fill="#b68962"/>
      <rect x="132" y="336" width="32" height="44" rx="10" fill="#d8a473"/>
    </g>
    <g transform="translate(860 640)">
      <rect x="0" y="92" width="250" height="26" rx="6" fill="#d99a8e"/>
      <rect x="14" y="54" width="200" height="38" rx="7" fill="#f08fa0" transform="rotate(-3 14 54)"/>
      <rect x="26" y="16" width="180" height="38" rx="7" fill="#8fb8c9" transform="rotate(4 26 16)"/>
      <rect x="42" y="62" width="34" height="6" rx="3" fill="#fff" opacity=".8" transform="rotate(-3 14 54)"/>
      <rect x="52" y="26" width="34" height="6" rx="3" fill="#fff" opacity=".8" transform="rotate(4 26 16)"/>
    </g>
    ${heart(660, 130, 34, '#f2899f', 0.85, 14)}
    ${heart(720, 190, 20, '#f7a8b8', 0.75, -12)}
    ${spark(90, 170, 18, '#fff6e0', 0.9)}
    ${spark(1120, 300, 16, '#fff6e0', 0.85)}
  `
  return wrap(W, H, defs, body)
}

/* 7 — Fairground lights at dusk */
function sceneFerris() {
  const defs =
    linear('dusk', [[0, '#3d326e'], [0.45, '#a05a93'], [0.78, '#f08a92'], [1, '#ffc48f']]) +
    `<radialGradient id="glow7"><stop offset="0" stop-color="#ffd98a" stop-opacity=".9"/><stop offset="1" stop-color="#ffd98a" stop-opacity="0"/></radialGradient>` +
    linear('ground7', [[0, '#3a2555'], [1, '#1f1338']])
  const cx = 760, cy = 420, R = 250
  const spokes = Array.from({ length: 12 }, (_, i) => {
    const a = (i / 12) * Math.PI * 2
    const x = cx + Math.cos(a) * R, y = cy + Math.sin(a) * R
    return `<line x1="${cx}" y1="${cy}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="#ffd9a8" stroke-width="3" opacity=".55"/><line x1="${x.toFixed(1)}" y1="${y.toFixed(1)}" x2="${(cx + Math.cos(a) * R * 0.55).toFixed(1)}" y2="${(cy + Math.sin(a) * R * 0.55).toFixed(1)}" stroke="#ffd9a8" stroke-width="2" opacity=".35"/><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="15" fill="${i % 2 ? '#ffd27a' : '#ff9db4'}" opacity=".95"/>`
  }).join('')
  let bulbs = ''
  for (let i = 0; i < 22; i++) {
    const t = i / 21
    const x = t * W
    const y = 300 + Math.sin(t * Math.PI) * -110 + Math.sin(t * 9) * 12
    bulbs += `<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${i % 3 === 0 ? 9 : 6}" fill="${['#ffe19b', '#ffb3c1', '#fff3d0'][i % 3]}"/><circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="20" fill="${['#ffe19b', '#ffb3c1', '#fff3d0'][i % 3]}" opacity=".22"/>`
  }
  const body = `
    <rect width="${W}" height="${H}" fill="url(#dusk)"/>
    ${dots(31, W, 480, 60, '#fff3d8', 0.7)}
    ${cloud(220, 200, 1.5, '#c06f9c', 0.45)}
    ${cloud(1040, 250, 1.2, '#d7809f', 0.4)}
    <circle cx="760" cy="420" r="330" fill="url(#glow7)" opacity=".55"/>
    <path d="M0 300 Q 300 230 600 285 T1200 240" fill="none" stroke="#2c1c4d" stroke-width="4"/>
    ${bulbs}
    <g>
      <circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="#ffd9a8" stroke-width="12" opacity=".9"/>
      <circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="#ff9db4" stroke-width="4" opacity=".9"/>
      ${spokes}
      <circle cx="${cx}" cy="${cy}" r="34" fill="#ffe4b0"/>
      ${heart(cx, cy, 34, '#e96a86', 0.95, 0)}
      <path d="M${cx - 105} 760 L${cx} ${cy} L${cx + 105} 760" fill="none" stroke="#2c1c4d" stroke-width="16" stroke-linejoin="round"/>
      <path d="M${cx - 44} 720 L${cx + 44} 720" stroke="#2c1c4d" stroke-width="10"/>
    </g>
    <path d="M0 720 Q220 640 460 710 T900 690 T1200 720 L1200 900 L0 900 Z" fill="url(#ground7)"/>
    <g fill="#22143e">
      <path d="M300 720 L360 600 L420 720 Z"/><rect x="320" y="660" width="80" height="60"/>
      <path d="M330 660 L360 610 L390 660 Z" fill="#ffb3c1"/>
      <path d="M880 700 L930 600 L980 700 Z"/><rect x="898" y="650" width="64" height="50"/>
      <path d="M904 650 L930 608 L956 650 Z" fill="#ffe19b"/>
    </g>
    <g transform="translate(150 560)">
      <ellipse cx="0" cy="170" rx="70" ry="96" fill="#ff8fa8"/>
      <ellipse cx="-16" cy="140" rx="18" ry="34" fill="#ffc1cf" opacity=".7"/>
      <path d="M-8 260 q 8 40 -4 70 M8 260 q -6 44 6 74" stroke="#ffe4c4" stroke-width="3" fill="none"/>
      <ellipse cx="70" cy="150" rx="58" ry="80" fill="#ffd27a"/>
      <ellipse cx="58" cy="126" rx="14" ry="28" fill="#fff0c8" opacity=".7"/>
      <path d="M64 224 q 8 44 -2 78" stroke="#ffe4c4" stroke-width="3" fill="none"/>
    </g>
    <g fill="#22143e">
      <ellipse cx="520" cy="700" rx="30" ry="44"/><circle cx="520" cy="646" r="20"/>
      <ellipse cx="562" cy="706" rx="28" ry="40"/><circle cx="566" cy="656" r="19"/>
      <path d="M558 640 q 22 0 32 18 q -18 10 -34 -4 Z"/>
    </g>
    ${heart(250, 150, 32, '#ffe4ec', 0.85, -14)}
    ${heart(1040, 520, 24, '#ffe4ec', 0.75, 12)}
    ${spark(120, 420, 16, '#fff3d0', 0.9)}
  `
  return wrap(W, H, defs, body)
}

/* 8 — Balloons at golden hour */
function sceneBalloons() {
  const defs =
    linear('gold', [[0, '#8fb5d8'], [0.45, '#f5c0b4'], [0.8, '#ffd9a0'], [1, '#fff0c9']]) +
    `<radialGradient id="sun8"><stop offset="0" stop-color="#fff8d8"/><stop offset="1" stop-color="#ffdf8f"/></radialGradient>` +
    `<filter id="soft"><feGaussianBlur stdDeviation="12"/></filter>`
  const body = `
    <rect width="${W}" height="${H}" fill="url(#gold)"/>
    <circle cx="860" cy="430" r="190" fill="#ffe7a8" opacity=".6" filter="url(#soft)"/>
    <circle cx="860" cy="440" r="92" fill="url(#sun8)"/>
    ${cloud(240, 220, 1.7, '#fff3ea', 0.75)}
    ${cloud(620, 130, 1.1, '#ffece0', 0.7)}
    ${cloud(1040, 240, 1.2, '#ffe6d6', 0.6)}
    ${cloud(180, 560, 1.3, '#ffd9cf', 0.55)}
    ${birds(360, 330, 1.2, '#7a4f60')}
    ${balls()}
    <path d="M0 760 Q 240 650 520 730 T 1040 700 T 1200 750 L 1200 900 L 0 900 Z" fill="#8f6a86"/>
    <path d="M0 810 Q 300 720 640 800 T 1200 790 L 1200 900 L 0 900 Z" fill="#6d4c74"/>
    <path d="M430 900 Q 520 820 640 850 Q 760 880 860 820 Q 940 786 1020 830 L 1020 900 Z" fill="#f7c1a8" opacity=".55"/>
    ${heart(820, 180, 34, '#fff6ef', 0.85, -10)}
    ${spark(120, 320, 16, '#fff8e6', 0.9)}
    ${spark(1020, 130, 18, '#fff8e6', 0.85)}
  `
  return wrap(W, H, defs, body)
}

function balls() {
  const balloon = (cx, cy, s, c1, c2, c3) => `
    <g transform="translate(${cx} ${cy}) scale(${s})">
      <path d="M0 -100 C 84 -100 120 -30 96 30 C 78 74 30 96 0 96 C -30 96 -78 74 -96 30 C -120 -30 -84 -100 0 -100 Z" fill="${c1}"/>
      <path d="M0 -100 C -40 -100 -66 -30 -52 30 C -40 74 -14 94 0 96 C 8 94 10 20 6 -100 Z" fill="${c2}" opacity=".85"/>
      <path d="M0 -100 C 40 -100 66 -30 52 30 C 40 74 14 94 0 96 C -8 94 -10 20 -6 -100 Z" fill="${c3}" opacity=".8"/>
      <path d="M-12 96 L-10 118 M12 96 L10 118" stroke="#6b4a4a" stroke-width="4"/>
      <path d="M-18 118 L18 118 L13 152 L-13 152 Z" fill="#b98156"/>
      <path d="M-18 118 L18 118" stroke="#8a5c3d" stroke-width="5"/>
    </g>`
  return (
    balloon(420, 350, 1.25, '#f08fa6', '#ffd2d9', '#f7a8b8') +
    balloon(760, 230, 0.8, '#ffd27a', '#fff0c4', '#f7b85e') +
    balloon(960, 560, 0.55, '#9fb4e0', '#d9e4fb', '#b3c4ea') +
    balloon(170, 640, 0.45, '#b7d6b0', '#e3f2dd', '#cbe4c4')
  )
}

memories.push(
  { file: 'memory-05.jpg', svg: scenePicnic },
  { file: 'memory-06.jpg', svg: sceneCozy },
  { file: 'memory-07.jpg', svg: sceneFerris },
  { file: 'memory-08.jpg', svg: sceneBalloons },
)

/* ------------------------------------------------------------------ */
/*  Album covers (800 × 800)                                           */
/* ------------------------------------------------------------------ */

const C = 800
const wrapCover = (defs, body) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${C}" height="${C}" viewBox="0 0 ${C} ${C}"><defs>${defs}</defs>${body}${grain(C, C, 0.055)}${vignette(C, C, 0.3)}</svg>`

const note = (x, y, s, fill, rot = 0, double = false) => `
  <g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})" fill="${fill}">
    <ellipse cx="0" cy="0" rx="17" ry="12" transform="rotate(-22)"/>
    <rect x="12" y="-84" width="7" height="84" rx="3"/>
    <path d="M19 -84 q 34 6 34 36 q -10 -22 -34 -22 Z"/>
    ${double ? `<ellipse cx="62" cy="-10" rx="17" ry="12" transform="rotate(-22 62 -10)" /><rect x="74" y="-94" width="7" height="84" rx="3"/><path d="M12 -84 L81 -94 L81 -72 L12 -62 Z"/>` : ''}
  </g>`

/* Cover 1 — vinyl & hearts */
function coverFirstSong() {
  const defs =
    `<radialGradient id="bg1" cx="50%" cy="42%" r="78%"><stop offset="0" stop-color="#ffd0d6"/><stop offset=".55" stop-color="#f48ea6"/><stop offset="1" stop-color="#d95f84"/></radialGradient>` +
    `<radialGradient id="rec1" cx="42%" cy="36%" r="75%"><stop offset="0" stop-color="#4a2a48"/><stop offset="1" stop-color="#1f1024"/></radialGradient>` +
    `<radialGradient id="lbl1" cx="40%" cy="35%" r="75%"><stop offset="0" stop-color="#fff1e6"/><stop offset="1" stop-color="#ffc7d0"/></radialGradient>` +
    `<filter id="sh1"><feGaussianBlur stdDeviation="16"/></filter>`
  const grooves = Array.from({ length: 7 }, (_, i) => `<circle cx="400" cy="420" r="${172 + i * 22}" fill="none" stroke="#fff" stroke-width="2" opacity="${0.07 + i * 0.01}"/>`).join('')
  const body = `
    <rect width="${C}" height="${C}" fill="url(#bg1)"/>
    <circle cx="170" cy="140" r="130" fill="#ffe1e6" opacity=".4" filter="url(#sh1)"/>
    <circle cx="680" cy="650" r="150" fill="#b84a72" opacity=".35" filter="url(#sh1)"/>
    <ellipse cx="410" cy="470" rx="310" ry="300" fill="#5c2340" opacity=".3" filter="url(#sh1)"/>
    <circle cx="400" cy="428" r="296" fill="url(#rec1)"/>
    ${grooves}
    <circle cx="400" cy="428" r="296" fill="none" stroke="#ffd2dc" stroke-width="4" opacity=".35"/>
    <path d="M150 300 A 296 296 0 0 1 360 140" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".25"/>
    <circle cx="400" cy="428" r="116" fill="url(#lbl1)"/>
    <circle cx="400" cy="428" r="116" fill="none" stroke="#e1688c" stroke-width="4" stroke-dasharray="3 12" stroke-linecap="round"/>
    ${heart(400, 424, 112, '#ec6f92', 0.95, 0)}
    <circle cx="400" cy="428" r="13" fill="#3a1c34"/><circle cx="400" cy="428" r="6" fill="#ffd7de"/>
    ${note(128, 250, 1.05, '#fff4ec', -10)}
    ${note(606, 210, 0.95, '#ffe4d8', 12, true)}
    ${note(664, 560, 0.8, '#fff4ec', -6)}
    ${note(120, 590, 0.85, '#ffe4d8', 8)}
    ${heart(690, 120, 54, '#fff2e8', 0.9, 12)}
    ${heart(104, 110, 34, '#fff2e8', 0.75, -16)}
    ${spark(270, 110, 24, '#fff6ec', 0.9)}
    ${spark(700, 386, 20, '#fff6ec', 0.9)}
    ${spark(90, 410, 18, '#fff6ec', 0.8)}
  `
  return wrapCover(defs, body)
}

/* Cover 2 — acoustic guitar & blossoms */
function coverFavoriteMelody() {
  const defs =
    `<linearGradient id="bg2" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff2df"/><stop offset=".5" stop-color="#ffd3b0"/><stop offset="1" stop-color="#f2a184"/></linearGradient>` +
    `<radialGradient id="wood2" cx="38%" cy="32%" r="80%"><stop offset="0" stop-color="#f6c58c"/><stop offset=".55" stop-color="#d98f52"/><stop offset="1" stop-color="#9c5a34"/></radialGradient>` +
    `<radialGradient id="hole2" cx="50%" cy="50%" r="60%"><stop offset="0" stop-color="#3a1f1a"/><stop offset="1" stop-color="#190c0c"/></radialGradient>` +
    `<filter id="sh2"><feGaussianBlur stdDeviation="16"/></filter>`
  const body = `
    <rect width="${C}" height="${C}" fill="url(#bg2)"/>
    <circle cx="660" cy="130" r="140" fill="#fff6dd" opacity=".65" filter="url(#sh2)"/>
    <circle cx="130" cy="670" r="150" fill="#e07f6f" opacity=".35" filter="url(#sh2)"/>
    <g transform="translate(400 430) rotate(-28)">
      <ellipse cx="10" cy="18" rx="210" ry="260" fill="#5c2c20" opacity=".25" filter="url(#sh2)"/>
      <path d="M-36 -120 L-32 -420 L32 -420 L36 -120 Z" fill="#7a4a2e"/>
      <rect x="-42" y="-470" width="84" height="70" rx="14" fill="#5e3524"/>
      <g fill="#f6e3cb">${[-20, -6, 8, 22].map((x) => `<circle cx="${x}" cy="-450" r="5"/>`).join('')}</g>
      <path d="M0 -350 L0 -140" stroke="#4a2a1d" stroke-width="5" opacity=".5"/>
      <path d="M-150 30 C -180 -60 -90 -130 -20 -110 C 6 -102 22 -84 30 -60 C 46 -140 150 -150 180 -60 C 212 26 140 160 60 196 C 36 220 24 250 0 250 C -24 250 -36 220 -60 196 C -140 160 -180 110 -150 30 Z" fill="url(#wood2)"/>
      <path d="M-150 30 C -180 -60 -90 -130 -20 -110 C 6 -102 22 -84 30 -60 C 46 -140 150 -150 180 -60 C 212 26 140 160 60 196 C 36 220 24 250 0 250 C -24 250 -36 220 -60 196 C -140 160 -180 110 -150 30 Z" fill="none" stroke="#7c4427" stroke-width="8" opacity=".7"/>
      <circle cx="0" cy="36" r="74" fill="#7c4427"/><circle cx="0" cy="36" r="68" fill="url(#hole2)"/>
      <circle cx="0" cy="36" r="78" fill="none" stroke="#ffe4bd" stroke-width="5" opacity=".7" stroke-dasharray="6 8"/>
      <rect x="-64" y="118" width="128" height="20" rx="10" fill="#4a2718"/>
      <g stroke="#fff3dc" stroke-width="2.5" opacity=".75">
        <path d="M-22 -440 L-26 122"/><path d="M-8 -440 L-9 122"/><path d="M8 -440 L9 122"/><path d="M22 -440 L26 122"/>
      </g>
      <circle cx="-28" cy="-338" r="9" fill="#fff3dc" opacity=".85"/><circle cx="-10" cy="-338" r="9" fill="#fff3dc" opacity=".85"/><circle cx="10" cy="-338" r="9" fill="#fff3dc" opacity=".85"/><circle cx="28" cy="-338" r="9" fill="#fff3dc" opacity=".85"/>
    </g>
    <g transform="translate(140 180)">
      <path d="M0 130 q 40 -90 150 -110" fill="none" stroke="#8a9a6a" stroke-width="7" stroke-linecap="round"/>
      <g fill="#fff5ec">
        <circle cx="40" cy="86" r="22"/><circle cx="84" cy="52" r="26"/><circle cx="132" cy="30" r="22"/><circle cx="70" cy="100" r="16"/>
      </g>
      <g fill="#f5a0aa"><circle cx="40" cy="86" r="8"/><circle cx="84" cy="52" r="9"/><circle cx="132" cy="30" r="8"/></g>
    </g>
    ${note(620, 170, 0.85, '#b4584a', 12)}
    ${note(690, 660, 0.7, '#b4584a', -8, true)}
    ${heart(660, 250, 40, '#fff6ea', 0.9, 14)}
    ${heart(120, 80, 30, '#fff6ea', 0.8, -14)}
    ${spark(700, 420, 20, '#fffaf0', 0.9)}
    ${spark(90, 470, 20, '#fffaf0', 0.9)}
  `
  return wrapCover(defs, body)
}

/* Cover 3 — cassette & moonlight */
function coverSlowDance() {
  const defs =
    `<linearGradient id="bg3" x1="0" y1="0" x2="0.8" y2="1"><stop offset="0" stop-color="#3a2a55"/><stop offset=".5" stop-color="#8a4d78"/><stop offset="1" stop-color="#ec9a8e"/></linearGradient>` +
    `<linearGradient id="cas3" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe6d4"/><stop offset="1" stop-color="#f3b9a8"/></linearGradient>` +
    `<radialGradient id="moon3"><stop offset="0" stop-color="#fff6d8"/><stop offset="1" stop-color="#ffd88f"/></radialGradient>` +
    `<filter id="sh3"><feGaussianBlur stdDeviation="18"/></filter>`
  const body = `
    <rect width="${C}" height="${C}" fill="url(#bg3)"/>
    ${dots(57, C, 560, 70, '#ffe9c8', 0.75)}
    <circle cx="610" cy="160" r="120" fill="#ffe2a6" opacity=".3" filter="url(#sh3)"/>
    <path d="M596 86 a 86 86 0 1 0 80 132 a 68 68 0 1 1 -80 -132 Z" fill="url(#moon3)"/>
    ${cloud(170, 160, 1.1, '#6a4a86', 0.5)}
    <path d="M0 640 Q 200 560 420 620 T 800 600 L 800 800 L 0 800 Z" fill="#2a1c44" opacity=".75"/>
    <g transform="translate(400 400) rotate(-7)">
      <rect x="-270" y="-172" width="540" height="344" rx="36" fill="#201238" opacity=".4" filter="url(#sh3)"/>
      <rect x="-270" y="-164" width="540" height="344" rx="36" fill="url(#cas3)"/>
      <rect x="-270" y="-164" width="540" height="344" rx="36" fill="none" stroke="#c97f70" stroke-width="6" opacity=".6"/>
      <rect x="-218" y="-104" width="436" height="144" rx="22" fill="#fff7ef"/>
      <rect x="-218" y="-104" width="436" height="144" rx="22" fill="none" stroke="#e8a99a" stroke-width="4"/>
      <rect x="-218" y="-104" width="436" height="34" rx="17" fill="#f08f9a"/>
      ${heart(0, -88, 28, '#fff7ef', 0.95, 0)}
      <circle cx="-96" cy="-8" r="46" fill="#4a2a48"/><circle cx="-96" cy="-8" r="28" fill="#fff7ef"/><circle cx="-96" cy="-8" r="10" fill="#e37a8c"/>
      <circle cx="96" cy="-8" r="46" fill="#4a2a48"/><circle cx="96" cy="-8" r="28" fill="#fff7ef"/><circle cx="96" cy="-8" r="10" fill="#e37a8c"/>
      <g fill="#4a2a48" opacity=".85">
        <circle cx="-176" cy="-140" r="14"/><circle cx="176" cy="-140" r="14"/>
        <circle cx="-176" cy="132" r="14"/><circle cx="176" cy="132" r="14"/>
      </g>
      <path d="M-136 138 L -108 86 L 108 86 L 136 138 Z" fill="#f3a9a0"/>
      <circle cx="-56" cy="114" r="7" fill="#7a3f5a"/><circle cx="-28" cy="114" r="7" fill="#7a3f5a"/><circle cx="0" cy="114" r="7" fill="#7a3f5a"/><circle cx="28" cy="114" r="7" fill="#7a3f5a"/><circle cx="56" cy="114" r="7" fill="#7a3f5a"/>
      <rect x="-270" y="156" width="540" height="24" fill="#d98e84" opacity=".6"/>
    </g>
    ${note(128, 320, 0.9, '#ffe9d0', -10)}
    ${note(668, 500, 0.9, '#ffe9d0', 10, true)}
    ${heart(692, 640, 36, '#ffd9d6', 0.85, 12)}
    ${spark(110, 500, 20, '#fff3d8', 0.9)}
    ${spark(700, 340, 16, '#fff3d8', 0.85)}
  `
  return wrapCover(defs, body)
}

/* Cover 4 — ring, stars & new beginnings */
function coverForever() {
  const defs =
    `<linearGradient id="bg4" x1="0" y1="0" x2="0.7" y2="1"><stop offset="0" stop-color="#7f8fd8"/><stop offset=".42" stop-color="#c58fc9"/><stop offset=".78" stop-color="#f6a7ba"/><stop offset="1" stop-color="#ffd7b4"/></linearGradient>` +
    `<linearGradient id="gold4" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff6cf"/><stop offset=".5" stop-color="#ffd27a"/><stop offset="1" stop-color="#e8a04c"/></linearGradient>` +
    `<radialGradient id="gem4" cx="38%" cy="30%" r="80%"><stop offset="0" stop-color="#ffffff"/><stop offset=".5" stop-color="#ffd6e6"/><stop offset="1" stop-color="#f08db7"/></radialGradient>` +
    `<filter id="sh4"><feGaussianBlur stdDeviation="20"/></filter>`
  const rays = Array.from({ length: 12 }, (_, i) => {
    const a = (i / 12) * Math.PI * 2
    const r1 = 150, r2 = 190 + (i % 2) * 46
    return `<line x1="${(400 + Math.cos(a) * r1).toFixed(0)}" y1="${(400 + Math.sin(a) * r1).toFixed(0)}" x2="${(400 + Math.cos(a) * r2).toFixed(0)}" y2="${(400 + Math.sin(a) * r2).toFixed(0)}" stroke="#fff3cf" stroke-width="6" stroke-linecap="round" opacity=".65"/>`
  }).join('')
  const body = `
    <rect width="${C}" height="${C}" fill="url(#bg4)"/>
    ${dots(91, C, 420, 60, '#fff6e4', 0.8)}
    <circle cx="400" cy="380" r="270" fill="#ffe9c4" opacity=".45" filter="url(#sh4)"/>
    ${cloud(140, 650, 1.2, '#ffd5d9', 0.55)}
    ${cloud(660, 120, 1.05, '#e6c6f2', 0.5)}
    <g transform="translate(400 400)">
      <circle r="158" fill="none" stroke="url(#gold4)" stroke-width="34"/>
      <circle r="158" fill="none" stroke="#fff6d8" stroke-width="6" opacity=".6" stroke-dasharray="30 26"/>
      ${rays}
      <g transform="translate(0 -196)">
        <path d="M-64 -10 L0 -96 L64 -10 L0 64 Z" fill="url(#gem4)"/>
        <path d="M-64 -10 L64 -10 M-34 -10 L0 -96 L34 -10 M-34 -10 L0 64 L34 -10" fill="none" stroke="#fff" stroke-width="5" opacity=".8"/>
        <path d="M-42 -30 L-14 -58 M-10 -46 L2 -68" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".75"/>
      </g>
      <circle cy="0" r="158" fill="none" stroke="#fff7dd" stroke-width="3" opacity=".5"/>
    </g>
    ${spark(150, 150, 34, '#fff8e6', 0.95)}
    ${spark(660, 230, 26, '#fff8e6', 0.9)}
    ${spark(650, 660, 30, '#fff8e6', 0.9)}
    ${spark(120, 560, 22, '#fff8e6', 0.85)}
    ${heart(240, 640, 44, '#fff1ec', 0.9, -14)}
    ${heart(570, 690, 30, '#fff1ec', 0.8, 12)}
    ${heart(690, 420, 34, '#fff1ec', 0.8, 16)}
  `
  return wrapCover(defs, body)
}

covers.push(
  { file: 'song1.jpg', svg: coverFirstSong },
  { file: 'song2.jpg', svg: coverFavoriteMelody },
  { file: 'song3.jpg', svg: coverSlowDance },
  { file: 'song4.jpg', svg: coverForever },
)

/* ------------------------------------------------------------------ */
/*  Decorative standalone SVGs                                         */
/* ------------------------------------------------------------------ */

function decorCake() {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="420" height="420" viewBox="0 0 420 420">
  <defs>
    <linearGradient id="c1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff4f0"/><stop offset="1" stop-color="#ffd3d8"/></linearGradient>
    <linearGradient id="c2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffc2cd"/><stop offset="1" stop-color="#f08ca4"/></linearGradient>
  </defs>
  <ellipse cx="210" cy="372" rx="160" ry="22" fill="#e8a3b0" opacity=".35"/>
  <rect x="66" y="330" width="288" height="34" rx="17" fill="#fff3ee"/>
  <path d="M78 250 h264 v72 q0 14 -14 14 h-236 q-14 0 -14 -14 Z" fill="url(#c1)"/>
  <path d="M78 250 q 22 26 44 0 q 22 26 44 0 q 22 26 44 0 q 22 26 44 0 q 22 26 44 0 q 22 26 44 0 v22 h-264 Z" fill="url(#c2)"/>
  <path d="M138 250 v-52 h144 v52 Z" fill="url(#c1)"/>
  <path d="M138 198 q 18 24 36 0 q 18 24 36 0 q 18 24 36 0 q 18 24 36 0 v20 h-144 Z" fill="url(#c2)"/>
  <g>
    <rect x="150" y="112" width="12" height="40" rx="6" fill="#fff" stroke="#f3a9b8" stroke-width="3"/>
    <rect x="204" y="102" width="12" height="50" rx="6" fill="#fff" stroke="#f3a9b8" stroke-width="3"/>
    <rect x="258" y="112" width="12" height="40" rx="6" fill="#fff" stroke="#f3a9b8" stroke-width="3"/>
    <path d="M156 112 q -10 -16 0 -28 q 10 12 0 28 Z" fill="#ffd36e"/>
    <path d="M210 102 q -10 -18 0 -32 q 10 14 0 32 Z" fill="#ffd36e"/>
    <path d="M264 112 q -10 -16 0 -28 q 10 12 0 28 Z" fill="#ffd36e"/>
  </g>
  <g fill="#f7a6b8"><circle cx="106" cy="300" r="6"/><circle cx="170" cy="306" r="5"/><circle cx="250" cy="300" r="6"/><circle cx="314" cy="306" r="5"/></g>
  <g fill="#fff2e0"><circle cx="130" cy="316" r="4"/><circle cx="210" cy="286" r="5"/><circle cx="290" cy="318" r="4"/></g>
  ${heart(210, 56, 34, '#f58ca4', 0.9, 0)}
</svg>`
}

function decorHearts() {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="360" viewBox="0 0 640 360">
  ${heart(80, 110, 70, '#f7a8b8', 0.85, -14)}
  ${heart(190, 260, 46, '#ffc7d1', 0.8, 12)}
  ${heart(310, 90, 92, '#f28fa6', 0.9, 8)}
  ${heart(470, 220, 58, '#ffb7c6', 0.85, -8)}
  ${heart(570, 90, 40, '#f7a8b8', 0.8, 18)}
  ${spark(410, 90, 20, '#ffd9a0', 0.9)}
  ${spark(240, 180, 16, '#ffd9a0', 0.8)}
  ${spark(540, 300, 18, '#ffd9a0', 0.85)}
</svg>`
}

/* ------------------------------------------------------------------ */
/*  Render                                                             */
/* ------------------------------------------------------------------ */

const outPng = join(work, 'shot.png')
for (const { file, svg } of memories) {
  const out = join(OUT_MEMORIES, file)
  render(svg(), W, H, outPng, out)
  console.log('  ✓', out)
}
for (const { file, svg } of covers) {
  const out = join(OUT_COVERS, file)
  render(svg(), C, C, outPng, out)
  console.log('  ✓', out)
}
writeFileSync(join(OUT_DECOR, 'cake.svg'), decorCake())
writeFileSync(join(OUT_DECOR, 'hearts.svg'), decorHearts())
console.log('  ✓', join(OUT_DECOR, 'cake.svg'))
console.log('  ✓', join(OUT_DECOR, 'hearts.svg'))
rmSync(work, { recursive: true, force: true })
console.log('Artwork done → public/images/')
