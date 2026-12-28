# A Little Wish — an interactive birthday card 🎂

A single-page birthday surprise built with **React + TypeScript + Vite**, **Tailwind CSS v4**, **Motion**, **Howler.js** and **Lucide** icons. It opens with a sealed envelope, plays an original music-box waltz, lets the birthday star blow out cake candles, read a handwritten letter, open a pocketful of wishes and add notes to a shared wish jar.

## Run it

```bash
npm install
npm run dev
```

Then open the printed local URL. To create a production build:

```bash
npm run build
npm run preview
```

## Make it yours

The site is personalised in one of two ways.

### 1. Edit the defaults

Open [`src/config.ts`](src/config.ts) and change the `DEFAULTS`:

```ts
const DEFAULTS: BirthdayConfig = {
  name: 'Maya',
  age: 25,
  month: 'January',
  day: '08',
  from: '', // e.g. 'Alex' — signs the letter "With all my love, Alex"
}
```

### 2. Or use URL parameters (no code changes)

```
/?name=Noor&age=30&from=Alex&month=June&day=12
```

All values are optional and safely sanitised. The letter, hero, calendar card, cake copy, footer and wish-jar storage key all update automatically.

## What's inside

- **Sealed envelope intro** — a wax-sealed, taped-up envelope opens with a 3D flap, rising letter and confetti.
- **Hero & collage** — big editorial type next to a hand-built SVG party still life, spinning "make a wish" badge, calendar card and chapter sticker.
- **The cake** — three individually clickable candles (mouse, touch or keyboard) plus a "Blow out the candles" button. Blowing them all out sends a wish, plays a fanfare and launches confetti from three directions.
- **The note** — a handwritten-style letter with a stamp, postmark and wax seal, plus a spinning-record player card that controls the waltz.
- **Six little wishes** — colour-blocked cards with staggered reveals and hover tilt.
- **The wish jar** — add a wish, sign it, pick a note colour and see it taped to the wall. Notes are saved in `localStorage` under a name-specific key; seeded notes are always shown. New notes can be removed again.
- **Sound** — `Birthday Waltz` loops via Howler.js, with pop, puff, blow, sparkle and fanfare effects. The nav (and the record card in the note section) toggle sound; audio only starts after the envelope is tapped.
- **Accessibility & polish** — semantic landmarks, labelled controls, visible focus rings, reduced-motion support, `inert` background while the intro is open, self-hosted fonts and no external image requests.

## Project structure

```
public/
  audio/                 generated waltz + sound effects
  favicon.svg
scripts/
  generate-audio.mjs     synthesises all audio from scratch
src/
  App.tsx                page composition, intro and sound state
  config.ts              birthday defaults + URL parameter parsing
  index.css              Tailwind v4 import, theme tokens, keyframes
  components/
    EnvelopeIntro.tsx    sealed envelope opening sequence
    Navbar.tsx           sticky navigation + sound toggle
    Hero.tsx             headline, CTAs and photo collage
    PartyScene.tsx       vector birthday still life
    Marquee.tsx          tilted scrolling ribbons
    CakeSection.tsx      candle logic, wish state, confetti
    CakeStage.tsx        interactive cake illustration
    LetterSection.tsx    handwritten letter + soundtrack card
    LittleWishes.tsx     six wish cards
    WishJar.tsx          wish form + sticky-note wall + localStorage
    Footer.tsx
    Confetti.tsx         single canvas particle system
    Doodles.tsx          small decorative SVG components
  lib/
    audio.ts             Howler music/SFX manager
    cake.ts              shared cake geometry + candle hit areas
    confetti.ts          confetti events + burst helpers
```

## Audio

Everything you hear is original and generated locally by `scripts/generate-audio.mjs` — a 3/4 music-box waltz (including a public-domain "Happy Birthday" melody) plus five interface effects. No third-party recordings are bundled.

```bash
npm run audio
```

Regenerates the WAV files in `public/audio/`. When `afconvert` is available (macOS), the script also creates a smaller `.m4a` copy of the waltz that Howler prefers, with the WAV as a fallback. The generated files are already checked in, so you do not need to run this unless you want to tweak the music.

## Tech notes

- Tailwind CSS v4 is wired through `@tailwindcss/vite` in `vite.config.ts`; design tokens live in `@theme` inside `src/index.css`.
- Fonts (Fraunces, DM Sans and Caveat) are self-hosted through `@fontsource-variable` packages.
- Motion respects `prefers-reduced-motion` via `MotionConfig`; the intro skips its long animation and confetti is suppressed for reduced-motion users while all content remains available.
- The wish jar stores only visitor-added notes; seeds live in `WishJar.tsx`. To reset a jar, clear the `birthday-wish-jar-v1:<name>` key in your browser's local storage.
