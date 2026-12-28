# A Soft Little Birthday Surprise ♡

A pastel-pink, romantic birthday website made for **Yoon Thiri Phyu** — built with Vite, React, TypeScript, Tailwind CSS v4, Motion and Howler.js.

It opens with a pink loading screen full of floating hearts, then reveals a homepage with a welcome message, a decorative footer and four centred, interactive features, each in its own popup:

1. **Music Album** — a four-song playlist with cover art, play/pause, previous/next, a seek bar and live time. Playback only starts when *you* press play or pick a song; closing the popup stops the music and releases the audio resources.
2. **Memories Album** — a staggered gallery of Polaroid photos. Tap a photo to open a full-screen viewer with previous/next buttons, arrow-key support, Escape to close and swipe on touch screens.
3. **Love Letter** — a sealed envelope whose flap opens, then the paper slides up and the letter fades in. The paper scrolls inside itself on small screens.
4. **Birthday Card** — a gently floating two-sided card that flips in 3D to reveal the birthday message, with drifting hearts, sparkles and a little cake.

Everything is mobile-first and responsive (designed around the `<480`, `480–767`, `768–1023` and `1024+` breakpoints), keyboard accessible, and respectful of `prefers-reduced-motion`.

## Getting started

```bash
npm install
npm run dev      # start the dev server
npm run build    # type-check + production build
npm run preview  # preview the production build
npm run lint     # oxlint
```

## Making it yours

### Names, age and date

Defaults live in `src/config.ts`:

```ts
const DEFAULTS: BirthdayConfig = {
  name: 'Yoon Thiri Phyu',
  age: 24,
  month: 'January',
  day: '08',
  from: 'Aung Myint Myat',
}
```

You can also personalise a link without touching code using query parameters:

```
/?name=Noor&age=30&from=Alex&month=June&day=12
```

Every heading, the letter, the card, the footer, the navbar and the page title read from this config.

### Adding songs

Each track is one entry in `src/features/music/musicData.ts`:

```ts
{
  id: 1,
  title: 'Our First Song',
  artist: 'Aung Myint Myat',
  cover: '/images/music-covers/song1.jpg',
  src: '/music/song1.mp3',
}
```

Drop your MP3 in `public/music/`, your cover in `public/images/music-covers/`, and add an entry — the playlist, player and album update automatically.

### Adding memories

Each photo is one entry in `src/features/memories/memoriesData.ts`:

```ts
{ id: 1, src: '/images/memories/memory-01.jpg', caption: 'Golden hour by the sea', date: 'Our first little trip' }
```

Replace the placeholder illustrations in `public/images/memories/` with your own photos (same file names) or add new entries. Thumbnails use `object-fit: cover` in the Polaroid frames; the full-screen viewer uses `object-fit: contain`.

### Letter and card text

The letter copy lives in `src/features/letter/LetterContent.tsx` and the birthday message in `src/features/birthday/BirthdayCard.tsx`.

## Placeholder media

The repository ships with original, hand-built placeholder media so it works out of the box:

- `public/music/song1.mp3 … song4.mp3` — four original instrumental tracks synthesised and MP3-encoded from scratch (`npm run music`, uses `scripts/generate-music.mjs` and `@breezystack/lamejs`).
- `public/images/memories/memory-01.jpg … memory-08.jpg` — eight illustrated scenes drawn as SVG and rasterised with headless Chrome (`npm run artwork`, uses `scripts/generate-artwork.mjs`).
- `public/images/music-covers/song1.jpg … song4.jpg` — matching album covers.
- `public/images/decorations/{cake,hearts}.svg` — decorative illustrations.

Both scripts need Chrome/Chromium (set `CHROME_PATH` if it is not in a standard location) and `sips` for JPG conversion on macOS. You never need to run them for the site to work — they are only there to regenerate or tweak the placeholders.

## Project structure

```
public/
  images/
    decorations/        cake.svg, hearts.svg
    memories/           memory-01.jpg … memory-08.jpg
    music-covers/       song1.jpg … song4.jpg
  music/                song1.mp3 … song4.mp3
src/
  App.tsx               loading curtain + which popup is open
  config.ts             names, age, date, URL overrides
  main.tsx
  types/index.ts        Song, Memory, FeatureId, ModalId
  hooks/useModal.ts     activeModal / openModal / closeModal
  styles/
    globals.css         Tailwind v4 theme, fonts, base, utilities
    animations.css      keyframes, floating hearts, polaroid, envelope, 3D card
  components/
    common/
      Modal.tsx         shared popup shell (backdrop, motion, focus trap, scroll lock)
      CloseButton.tsx   44px round close button
      FloatingHearts.tsx
      LoadingScreen.tsx
    layout/
      Navbar.tsx
      Homepage.tsx
      FeatureCard.tsx
  features/
    music/
      MusicModal.tsx    Howler lifecycle + state
      MusicPlayer.tsx   artwork, seek bar, controls
      Playlist.tsx
      musicData.ts
    memories/
      PhotoModal.tsx
      PhotoHeader.tsx
      PhotoGallery.tsx
      PhotoCard.tsx
      PhotoViewer.tsx   full-screen portal viewer
      memoriesData.ts
    letter/
      LetterModal.tsx   envelope → flap → letter sequence
      LetterContent.tsx
    birthday/
      BirthdayModal.tsx
      BirthdayCard.tsx  floating + 3D flip card
scripts/
  generate-music.mjs
  generate-artwork.mjs
```

## Notes

- **State:** `App.tsx` only tracks whether the loading screen is showing and which popup is open. Each feature owns its own UI state; nothing is stored outside React `useState` and a couple of small hooks.
- **No autoplay:** no audio object is created until a play action happens.
- **Motion & accessibility:** popups trap focus, close on Escape/backdrop click, lock page scrolling and restore focus to the trigger. `MotionConfig reducedMotion="user"` plus CSS `prefers-reduced-motion` rules tone down or remove decorative animation.
- **Tech stack:** React 19, TypeScript, Vite 8, Tailwind CSS v4 (`@tailwindcss/vite`), Motion, Howler.js, lucide-react, Fontsource (Fraunces, DM Sans, Caveat).
