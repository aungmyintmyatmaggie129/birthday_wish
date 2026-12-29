import type { CSSProperties } from 'react'
import { Heart, Music, Music2 } from 'lucide-react'
import type { FeatureId } from '../../types'

/**
 * Hand-built artwork that sits on top of each homepage feature card.
 * Sizes use container query units (cqw) so every illustration scales cleanly
 * with the card at every breakpoint. All of it is decorative: the parent card
 * is the button, so these pieces are hidden from assistive tech.
 */

const SPARK_PATH =
  'M0 -12 C1.5 -4 4 -1.5 12 0 C4 1.5 1.5 4 0 12 C-1.5 4 -4 1.5 -12 0 C-4 -1.5 -1.5 -4 0 -12Z'

function Spark({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="-14 -14 28 28" className={className} style={style} aria-hidden="true">
      <path d={SPARK_PATH} fill="currentColor" />
    </svg>
  )
}

/* ------------------------------------------------------------------ */
/*  Music Album — a vinyl record sliding out of its sleeve             */
/* ------------------------------------------------------------------ */

function MusicArt() {
  return (
    <span className="absolute inset-0 block">
      <span className="absolute top-1/2 left-1/2 block size-[74cqw] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/25 blur-2xl" />

      {/* Album sleeve */}
      <span
        className="absolute top-[13%] left-[19cqw] block aspect-square h-[76%] -rotate-[8deg] overflow-hidden rounded-[5.2cqw] shadow-[0_5cqw_8cqw_-3cqw_rgba(120,25,65,0.6)] ring-1 ring-white/45"
        style={{ background: 'linear-gradient(140deg, #a32c5d 0%, #d94c82 48%, #ff9dbb 100%)' }}
      >
        <span className="absolute inset-[9%] block rounded-[3.6cqw] border border-white/30" />
        <span className="absolute top-[30%] left-[14%] block size-[10.5cqw] text-white/95">
          <Heart className="size-full fill-current" strokeWidth={0} />
        </span>
        <span className="absolute top-[63%] left-[13%] block h-[1.7cqw] w-[19cqw] rounded-full bg-white/55" />
        <span className="absolute top-[72%] left-[13%] block h-[1.7cqw] w-[13cqw] rounded-full bg-white/35" />
        <span className="absolute right-[8%] bottom-[8%] block size-[16cqw] rounded-full border-[0.9cqw] border-white/25" />
      </span>

      {/* Vinyl record */}
      <span className="art-vinyl absolute top-1/2 left-[41cqw] block aspect-square h-[62%]">
        <span
          className="art-vinyl-spin absolute inset-0 block rounded-full shadow-[0_5cqw_9cqw_-3cqw_rgba(60,15,35,0.75)] ring-1 ring-white/25"
          style={{ background: 'radial-gradient(circle at 35% 28%, #4d2743 0%, #2b1322 48%, #190912 100%)' }}
        >
          {/* grooves */}
          <span
            className="absolute inset-[5%] block rounded-full opacity-70"
            style={{
              backgroundImage:
                'repeating-radial-gradient(circle at 50% 50%, rgba(255,255,255,0.13) 0 0.14cqw, transparent 0.14cqw 1cqw)',
            }}
          />
          {/* light sheen */}
          <span
            className="absolute inset-0 block rounded-full"
            style={{
              background:
                'conic-gradient(from 212deg at 50% 50%, transparent 0deg, rgba(255,255,255,0.22) 38deg, transparent 84deg, transparent 190deg, rgba(255,255,255,0.13) 232deg, transparent 280deg)',
            }}
          />
          {/* centre label */}
          <span
            className="absolute inset-[31%] grid place-items-center rounded-full shadow-[0_0_0_0.8cqw_rgba(255,255,255,0.18)]"
            style={{ background: 'radial-gradient(circle at 38% 32%, #ffe3eb 0%, #f99bb9 48%, #e4658f 100%)' }}
          >
            <Heart className="block size-[50%] fill-white/95 text-white/95" strokeWidth={1.5} />
            <span className="absolute top-1/2 left-1/2 block size-[1cqw] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#5a1e38]" />
          </span>
        </span>
      </span>

      {/* Music notes & sparkles */}
      <Music2
        className="art-bob absolute top-[11%] left-[6%] block size-[10cqw] -rotate-12 text-white/95 drop-shadow-[0_1cqw_1.6cqw_rgba(150,40,80,0.35)]"
        strokeWidth={2.1}
      />
      <Music
        className="art-bob absolute top-[16%] right-[6%] block size-[7.5cqw] rotate-12 text-white/80 [animation-delay:-2.2s]"
        strokeWidth={2.1}
      />
      <Spark className="art-twinkle absolute right-[11%] bottom-[15%] block size-[7cqw] text-[#fff3c4]" />
      <Spark className="absolute top-[7%] left-[33%] block size-[3.6cqw] text-white/85" />
      <Spark className="absolute bottom-[9%] left-[9%] block size-[4.2cqw] text-white/70" />
      <Heart className="absolute bottom-[22%] left-[5%] block size-[4.4cqw] -rotate-[14deg] fill-white/80 text-white/80" strokeWidth={0} />
    </span>
  )
}

/* ------------------------------------------------------------------ */
/*  Memories Album — an instant camera with a Polaroid print           */
/* ------------------------------------------------------------------ */

function MemoriesArt() {
  return (
    <span className="absolute inset-0 block">
      <span className="absolute top-[7%] right-[5%] block size-[32cqw] rounded-full bg-[#fff4d2]/70 blur-[0.5cqw]" />
      <span className="absolute top-[9%] left-[5%] block size-[12cqw] rounded-full bg-white/25 blur-[1.5cqw]" />

      {/* Instant camera */}
      <span className="art-camera absolute top-[9cqw] left-[13cqw] block h-[43cqw] w-[42cqw]">
        <span className="absolute inset-0 block rounded-[6.6cqw] bg-[linear-gradient(155deg,#ffffff_0%,#fff5ee_55%,#ffe2d6_100%)] shadow-[0_5cqw_9cqw_-3cqw_rgba(150,65,35,0.5),inset_0_-1.2cqw_2cqw_rgba(240,170,140,0.35)] ring-1 ring-white/80" />

        {/* viewfinder, flash & shutter */}
        <span className="absolute top-[8%] left-[11%] block h-[9%] w-[25%] rounded-full bg-[#ffe0cf] shadow-[inset_0_0.4cqw_0.8cqw_rgba(225,150,120,0.35)]" />
        <span className="absolute top-[8%] right-[11%] block aspect-square h-[15%] rounded-[28%] bg-[#fff4cf] shadow-[inset_0_0.4cqw_0.8cqw_rgba(225,190,110,0.45)]" />
        <span className="absolute top-[11%] right-[27%] block size-[3.6%] rounded-full bg-[#ff8ea8]" />
        <span className="absolute -top-[3.2%] right-[20%] block h-[6.6%] w-[15%] rounded-full bg-gradient-to-b from-[#ff9ab2] to-[#ea6389] shadow-[0_0.8cqw_1.2cqw_-0.4cqw_rgba(150,50,70,0.5)]" />

        {/* lens */}
        <span className="absolute top-[44%] left-1/2 block aspect-square w-[55%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[linear-gradient(160deg,#ffffff_0%,#f5dcd2_45%,#dcb6aa_100%)] shadow-[0_2cqw_3.5cqw_-1cqw_rgba(110,50,40,0.45)]">
          <span className="absolute inset-[11%] block rounded-full bg-[radial-gradient(circle_at_36%_30%,#9a7385_0%,#4a2a3c_26%,#22111c_58%,#3b2031_100%)] shadow-[inset_0_0.8cqw_1.5cqw_rgba(0,0,0,0.5)]">
            <span className="absolute inset-[26%] block rounded-full bg-[radial-gradient(circle_at_34%_28%,#9fe0ff_0%,#4f86c6_24%,#1e2a55_58%,#0f1226_100%)] shadow-[inset_0_0.4cqw_1cqw_rgba(0,0,0,0.55)]">
              <span className="absolute top-[18%] left-[20%] block h-[22%] w-[28%] -rotate-[30deg] rounded-full bg-white/80 blur-[0.3cqw]" />
              <span className="absolute right-[20%] bottom-[20%] block size-[18%] rounded-full bg-[#ff9ec4]/80 blur-[0.2cqw]" />
            </span>
          </span>
        </span>

        {/* rainbow stripe */}
        <span className="absolute inset-x-[13%] bottom-[9.5%] flex h-[6.5%] gap-[3%] overflow-hidden rounded-full">
          <span className="block h-full flex-1 bg-[#f47c9c]" />
          <span className="block h-full flex-1 bg-[#ff9f68]" />
          <span className="block h-full flex-1 bg-[#ffd166]" />
          <span className="block h-full flex-1 bg-[#8fd6a8]" />
          <span className="block h-full flex-1 bg-[#7fbef2]" />
        </span>
      </span>

      {/* Polaroid print */}
      <span className="art-photo absolute top-[17.5cqw] left-[44cqw] block w-[32cqw] rounded-[2.3cqw] bg-white p-[1.7cqw] pb-[5.1cqw] shadow-[0_4.5cqw_8cqw_-3cqw_rgba(140,55,30,0.55)] ring-1 ring-white/85">
        <span className="block aspect-square overflow-hidden rounded-[1.3cqw] bg-[#ffe9d6]">
          <img
            src="/images/memories/memory-01.jpg"
            alt=""
            draggable={false}
            className="block size-full object-cover"
          />
        </span>
        <Heart
          className="absolute bottom-[1.5cqw] left-1/2 block size-[2.6cqw] -translate-x-1/2 fill-rose-300 text-rose-300"
          strokeWidth={0}
        />
      </span>

      {/* Little accents */}
      <Heart
        className="absolute top-[9%] left-[6%] block size-[6.6cqw] -rotate-12 fill-white/90 text-white/90 drop-shadow-[0_0.8cqw_1.2cqw_rgba(150,70,40,0.25)]"
        strokeWidth={0}
      />
      <Spark className="art-twinkle absolute top-[12%] right-[7%] block size-[6.4cqw] text-white" />
      <Spark className="absolute bottom-[12%] left-[5%] block size-[4.2cqw] text-[#fff3c9]" />
      <Spark className="absolute top-[6%] left-[36%] block size-[3cqw] text-white/85" />
    </span>
  )
}

/* ------------------------------------------------------------------ */
/*  Love Letter — sealed envelope with a heart wax seal                */
/* ------------------------------------------------------------------ */

function LetterArt() {
  return (
    <span className="absolute inset-0 block">
      <span className="absolute top-1/2 left-1/2 block size-[70cqw] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/25 blur-2xl" />

      {/* Envelope */}
      <span className="art-envelope absolute top-[15cqw] left-[21cqw] block h-[39cqw] w-[58cqw]">
        {/* back + inner lining */}
        <span className="absolute inset-0 block rounded-[4.6cqw] bg-gradient-to-br from-[#f7b3c6] to-[#e47a9d] shadow-[0_6cqw_10cqw_-4cqw_rgba(110,45,110,0.55)]" />
        <span
          className="absolute inset-x-[6%] top-[4%] block h-[62%] bg-[#c95e83]/45"
          style={{ clipPath: 'polygon(0 0, 100% 0, 50% 100%)' }}
        />

        {/* the letter, sliding up on hover */}
        <span className="art-letter-paper absolute inset-x-[9%] top-[2%] block h-[70%] rounded-t-[2.6cqw] bg-[#fffaf4] px-[13%] pt-[8%] shadow-[0_-1cqw_2cqw_rgba(150,60,110,0.16)]">
          <span className="block h-[1.7cqw] w-[56%] rounded-full bg-rose-200" />
          <span className="mt-[4%] block h-[1.7cqw] w-[80%] rounded-full bg-rose-100" />
          <span className="mt-[4%] block h-[1.7cqw] w-[64%] rounded-full bg-rose-100" />
          <Heart className="mt-[6%] ml-auto block size-[5.2cqw] fill-rose-300 text-rose-300" strokeWidth={0} />
        </span>

        {/* front pocket with V notch */}
        <span
          className="absolute inset-0 block rounded-[4.6cqw] bg-gradient-to-br from-[#ffe3eb] to-[#f9a9c1]"
          style={{ clipPath: 'polygon(0 0, 50% 52%, 100% 0, 100% 100%, 0 100%)' }}
        />
        <span
          className="absolute inset-0 block rounded-[4.6cqw]"
          style={{
            clipPath: 'polygon(0 0, 50% 52%, 100% 0, 100% 100%, 0 100%)',
            background:
              'linear-gradient(135deg, rgba(255,255,255,0.42) 0%, transparent 38%, transparent 62%, rgba(255,255,255,0.22) 100%)',
          }}
        />
        <Heart
          className="absolute bottom-[13%] left-[9%] block size-[4.6cqw] fill-rose-400/45 text-rose-400/45"
          strokeWidth={1.5}
        />

        {/* flap with wax seal */}
        <span className="art-flap absolute inset-x-0 top-0 z-10 block h-[56%]">
          <span
            className="absolute inset-0 block rounded-t-[4.6cqw] bg-gradient-to-b from-[#fcaac2] to-[#ee7d9f]"
            style={{ clipPath: 'polygon(0 0, 100% 0, 50% 100%)' }}
          />
          <span
            className="absolute inset-0 block rounded-t-[4.6cqw]"
            style={{
              clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
              background: 'linear-gradient(180deg, rgba(255,255,255,0.4), transparent 45%)',
            }}
          />
          <span className="absolute top-[52%] left-1/2 grid aspect-square w-[11.5cqw] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-gradient-to-br from-rose-500 to-rose-600 text-white shadow-[0_1.2cqw_2.2cqw_-0.6cqw_rgba(140,35,75,0.75)] ring-[0.7cqw] ring-rose-300/70">
            <Heart className="block size-[48%] fill-current" strokeWidth={0} />
          </span>
        </span>
      </span>

      {/* Floating hearts & sparkles */}
      <Heart
        className="absolute top-[9%] left-[10%] block size-[7cqw] -rotate-12 fill-white/90 text-white/90 drop-shadow-[0_0.8cqw_1.2cqw_rgba(110,50,120,0.25)]"
        strokeWidth={0}
      />
      <Heart
        className="art-bob absolute right-[9%] bottom-[14%] block size-[5.2cqw] rotate-[14deg] fill-rose-200/90 text-rose-200/90 [animation-delay:-1.6s]"
        strokeWidth={0}
      />
      <Spark className="art-twinkle absolute top-[11%] right-[12%] block size-[6.6cqw] text-white" />
      <Spark className="absolute bottom-[10%] left-[16%] block size-[3.8cqw] text-[#fff1c2]" />
      <Spark className="absolute top-[36%] left-[4%] block size-[3.2cqw] text-white/75" />
    </span>
  )
}

/* ------------------------------------------------------------------ */
/*  Birthday Card — a wrapped gift with balloons & confetti            */
/* ------------------------------------------------------------------ */

function BirthdayArt() {
  return (
    <span className="absolute inset-0 block">
      <span className="absolute top-[12%] left-[8%] block size-[46cqw] rounded-full bg-white/30 blur-2xl" />

      {/* Balloon (lavender, behind) */}
      <span className="art-balloon art-balloon--b absolute top-[9cqw] right-[24cqw] block h-[34cqw] w-[14cqw]">
        <span className="absolute top-0 left-0 block h-[17cqw] w-full rounded-[50%_50%_50%_50%/56%_56%_44%_44%] bg-[radial-gradient(circle_at_32%_26%,#f6ebff_0%,#dcc0fc_38%,#b385ee_100%)] shadow-[0_3cqw_6cqw_-2.5cqw_rgba(120,70,160,0.5)]">
          <span className="absolute top-[15%] left-[20%] block h-[18%] w-[14%] -rotate-[28deg] rounded-full bg-white/60 blur-[0.3cqw]" />
        </span>
        <span className="absolute top-[16.3cqw] left-1/2 block size-[2.2cqw] -translate-x-1/2 rotate-45 rounded-[0.5cqw] bg-[#a476e0]" />
        <svg viewBox="0 0 20 60" className="absolute top-[17.4cqw] left-1/2 block h-[14cqw] w-[7cqw] -translate-x-1/2 text-[#b9785c]/50" aria-hidden="true">
          <path d="M10 0 C 1 16, 19 34, 8 58" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" />
        </svg>
      </span>

      {/* Balloon (rose, front) */}
      <span className="art-balloon art-balloon--a absolute top-[1cqw] right-[6cqw] block h-[45cqw] w-[21cqw]">
        <span className="absolute top-0 left-0 block h-[25cqw] w-full rounded-[50%_50%_50%_50%/56%_56%_44%_44%] bg-[radial-gradient(circle_at_32%_26%,#ffd6e0_0%,#ff9eb8_34%,#ef6c93_100%)] shadow-[0_3cqw_6cqw_-2.5cqw_rgba(160,60,90,0.5)]">
          <span className="absolute top-[15%] left-[20%] block h-[18%] w-[13%] -rotate-[28deg] rounded-full bg-white/60 blur-[0.3cqw]" />
        </span>
        <span className="absolute top-[24.2cqw] left-1/2 block size-[2.6cqw] -translate-x-1/2 rotate-45 rounded-[0.5cqw] bg-[#e8628c]" />
        <svg viewBox="0 0 20 60" className="absolute top-[25.4cqw] left-1/2 block h-[18cqw] w-[8cqw] -translate-x-1/2 text-[#b9785c]/55" aria-hidden="true">
          <path d="M10 0 C 2 16, 18 34, 8 58" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" />
        </svg>
      </span>

      {/* soft shadow under the gift */}
      <span className="absolute top-[49.2cqw] left-[10cqw] block h-[4.2cqw] w-[48cqw] rounded-full bg-[#b06a3a]/25 blur-[1.2cqw]" />

      {/* Gift box body */}
      <span
        className="absolute top-[29cqw] left-[15cqw] block h-[22cqw] w-[37cqw] rounded-[2.8cqw] shadow-[0_6cqw_10cqw_-4cqw_rgba(160,60,70,0.5)] ring-1 ring-white/40"
        style={{
          background:
            'radial-gradient(circle at 30% 30%, rgba(255,255,255,0.34) 0 0.55cqw, transparent 0.62cqw) 0 0 / 6cqw 6cqw, linear-gradient(140deg, #ffa6be 0%, #f580a3 55%, #e2608c 100%)',
        }}
      />
      {/* vertical ribbon on the box */}
      <span className="absolute top-[29cqw] left-1/2 block h-[22cqw] w-[6.4cqw] -translate-x-1/2 rounded-b-[0.8cqw] bg-gradient-to-b from-[#ffe8a3] via-[#ffd166] to-[#f7b93e] shadow-[inset_1cqw_0_0_rgba(255,255,255,0.4),inset_-1cqw_0_0_rgba(190,125,20,0.22)]" />

      {/* Lid + bow (lifts on hover) */}
      <span className="art-gift-lid absolute top-[21.5cqw] left-[12cqw] block h-[9.5cqw] w-[43cqw]">
        <span className="absolute inset-0 block overflow-hidden rounded-[2.8cqw] bg-gradient-to-br from-[#ffc2d3] via-[#fa8fae] to-[#f06c95] shadow-[0_3cqw_6cqw_-2.5cqw_rgba(160,60,70,0.55)]">
          <span className="absolute inset-x-[6%] top-[12%] block h-[18%] rounded-full bg-white/35 blur-[0.4cqw]" />
          <span className="absolute top-0 left-1/2 block h-full w-[7cqw] -translate-x-1/2 bg-gradient-to-b from-[#ffe8a3] via-[#ffd166] to-[#f7b93e] shadow-[inset_1cqw_0_0_rgba(255,255,255,0.4),inset_-1cqw_0_0_rgba(190,125,20,0.22)]" />
        </span>

        {/* bow loops */}
        <span className="absolute top-[-8.5cqw] left-1/2 block h-[9.5cqw] w-[14.5cqw] -translate-x-[97%] -rotate-[24deg] rounded-[50%] bg-gradient-to-br from-[#ffe795] to-[#f9b63c] shadow-[inset_0_-1.2cqw_1.8cqw_rgba(190,120,20,0.32)] ring-1 ring-white/45" />
        <span className="absolute top-[-8.5cqw] left-1/2 block h-[9.5cqw] w-[14.5cqw] -translate-x-[3%] rotate-[24deg] rounded-[50%] bg-gradient-to-bl from-[#ffe795] to-[#f5ae35] shadow-[inset_0_-1.2cqw_1.8cqw_rgba(190,120,20,0.32)] ring-1 ring-white/45" />
        {/* knot */}
        <span className="absolute top-[-4.4cqw] left-1/2 block size-[6.2cqw] -translate-x-1/2 rounded-full bg-gradient-to-br from-[#fff0b0] to-[#f5b038] shadow-[0_0.8cqw_1.4cqw_-0.4cqw_rgba(170,100,20,0.5)] ring-1 ring-white/50" />
      </span>

      {/* Confetti & sparkles */}
      <span className="absolute top-[10cqw] left-[8cqw] block size-[2.4cqw] rotate-12 rounded-[0.6cqw] bg-rose-400/75" />
      <span className="absolute top-[19cqw] left-[6cqw] block size-[1.8cqw] rounded-full bg-[#b385ee]/85" />
      <span className="absolute top-[7cqw] left-[54cqw] block size-[2cqw] rotate-45 rounded-[0.4cqw] bg-white/90" />
      <span className="absolute right-[4cqw] bottom-[8cqw] block size-[2.2cqw] rounded-full bg-[#ffd166]" />
      <span className="absolute top-[31cqw] right-[28cqw] block h-[1.5cqw] w-[4.6cqw] rotate-[-30deg] rounded-full bg-white/80" />
      <Spark className="art-twinkle absolute top-[12cqw] right-[30cqw] block size-[6.2cqw] text-white" />
      <Spark className="absolute top-[28cqw] right-[5cqw] block size-[4.4cqw] text-[#fff6cf]" />
      <Spark className="absolute top-[44cqw] left-[7cqw] block size-[3.4cqw] text-white/80" />
    </span>
  )
}

export default function FeatureArt({ id }: { id: FeatureId }) {
  switch (id) {
    case 'music':
      return <MusicArt />
    case 'memories':
      return <MemoriesArt />
    case 'letter':
      return <LetterArt />
    case 'birthday':
      return <BirthdayArt />
  }
}
