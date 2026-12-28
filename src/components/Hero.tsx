import type { CSSProperties } from 'react'
import { motion, type Variants } from 'motion/react'
import { ArrowDown, Cake, Heart, MailOpen, PartyPopper, Sparkles, Star } from 'lucide-react'
import { audio } from '../lib/audio'
import { PartyScene } from './PartyScene'
import { Flower, Sparkle, Starburst, Underline } from './Doodles'

interface HeroProps {
  opened: boolean
  name: string
  age: number
  month: string
  day: string
}

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1]

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.085, delayChildren: 0.2 } },
}

const rise: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.75, ease: EASE } },
}

const collageIn: Variants = {
  hidden: { opacity: 0, y: 38, scale: 0.96 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.95, ease: EASE, delay: 0.42 },
  },
}

const FRIENDS = [
  { initial: 'J', bg: '#f2b441', color: '#1e1a15' },
  { initial: 'P', bg: '#3658c9', color: '#fffaf0' },
  { initial: 'S', bg: '#f3b6c3', color: '#1e1a15' },
  { initial: 'T', bg: '#bfd8c5', color: '#1e1a15' },
]

export function Hero({ opened, name, age, month, day }: HeroProps) {
  return (
    <section id="top" aria-labelledby="hero-title" className="hero-wash relative overflow-hidden">
      {/* Background doodles */}
      <div
        className="pointer-events-none absolute -left-28 top-32 h-72 w-72 rounded-full border border-ink/10"
        aria-hidden="true"
      />
      <div
        className="dot-grid pointer-events-none absolute right-6 top-8 hidden h-36 w-36 text-ink/15 lg:block"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-20 -left-16 h-64 w-64 rounded-full bg-butter/30 blur-3xl"
        aria-hidden="true"
      />
      <Starburst
        className="animate-float-soft pointer-events-none absolute left-[4%] top-[42%] hidden h-9 w-9 text-cobalt/70 xl:block"
        aria-hidden="true"
      />
      <Sparkle
        className="animate-float-soft pointer-events-none absolute bottom-16 left-[46%] hidden h-6 w-6 text-tomato/70 xl:block"
        aria-hidden="true"
      />

      <div className="relative mx-auto w-full max-w-[1240px] px-5 pb-20 pt-9 sm:px-8 sm:pt-12 lg:pb-24 lg:pt-16">
        <div className="grid items-center gap-10 lg:grid-cols-[1.06fr_0.94fr] lg:gap-6 xl:gap-10">
          {/* Copy */}
          <motion.div
            className="relative z-10 text-center lg:text-left"
            variants={container}
            initial="hidden"
            animate={opened ? 'show' : 'hidden'}
          >
            <motion.div
              variants={rise}
              className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2 lg:justify-start"
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-ink/15 bg-paper/80 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.18em] text-ink/75 shadow-[0_2px_0_rgba(30,26,21,0.07)] backdrop-blur-sm sm:text-[11px]">
                <PartyPopper className="h-3.5 w-3.5 text-tomato" aria-hidden="true" />
                {month} {day} · The best day of the year
              </span>
              <span className="-rotate-2 inline-flex items-center gap-1 font-hand text-xl leading-none text-tomato">
                <Star className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                it&rsquo;s official!
              </span>
            </motion.div>

            <motion.h1
              id="hero-title"
              variants={rise}
              className="mt-6 font-display text-[clamp(3.7rem,15.5vw,6.6rem)] font-black leading-[0.84] tracking-[-0.045em] text-ink lg:mt-5 lg:text-[clamp(4.4rem,7.7vw,7.9rem)]"
            >
              <span className="block">Happy</span>
              <span className="relative inline-block">
                <em className="relative z-10 font-medium italic tracking-[-0.04em] text-tomato">birthday,</em>
                <Sparkle
                  className="absolute -right-6 top-0 h-7 w-7 rotate-12 text-gold sm:-right-9 sm:h-10 sm:w-10"
                  aria-hidden="true"
                />
              </span>
              <span className="relative mt-1 block sm:mt-2">
                <span className="relative z-10 inline-block text-cobalt">
                  {name}
                  <span className="text-ink">!</span>
                </span>
                <Underline
                  className="absolute -bottom-1 left-0 z-0 h-4 w-[92%] text-gold sm:-bottom-2 sm:h-5 lg:left-1"
                  aria-hidden="true"
                />
              </span>
            </motion.h1>

            <motion.p
              variants={rise}
              className="mx-auto mt-7 max-w-[33rem] text-pretty text-[1.02rem] leading-[1.7] text-ink/70 sm:text-[1.12rem] lg:mx-0"
            >
              You make ordinary days feel like confetti. Here&rsquo;s to another trip around the sun
              filled with loud laughter, slow mornings, and always saving room for cake.
            </motion.p>

            <motion.div
              variants={rise}
              className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center lg:justify-start"
            >
              <a
                href="#cake"
                onClick={() => audio.playSfx('pop')}
                className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-tomato px-7 py-4 text-base font-semibold text-paper shadow-[0_18px_28px_-16px_rgba(217,74,40,0.95)] transition duration-200 hover:-translate-y-1 hover:bg-tomato-dark"
              >
                <Cake className="h-5 w-5" aria-hidden="true" />
                Make a wish
                <ArrowDown
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-1"
                  aria-hidden="true"
                />
              </a>
              <a
                href="#note"
                onClick={() => audio.playSfx('pop')}
                className="group inline-flex items-center justify-center gap-2.5 rounded-full border-2 border-ink/15 bg-paper/65 px-7 py-[14px] text-base font-semibold text-ink transition duration-200 hover:-translate-y-1 hover:border-ink/35 hover:bg-paper"
              >
                <MailOpen className="h-5 w-5 text-tomato" aria-hidden="true" />
                Read your note
              </a>
            </motion.div>

            <motion.div
              variants={rise}
              className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4 lg:justify-start"
            >
              <div className="flex -space-x-3" aria-hidden="true">
                {FRIENDS.map((friend) => (
                  <span
                    key={friend.initial}
                    className="grid h-10 w-10 place-items-center rounded-full font-display text-base font-bold ring-[3px] ring-cream"
                    style={{ backgroundColor: friend.bg, color: friend.color }}
                  >
                    {friend.initial}
                  </span>
                ))}
                <span className="grid h-10 w-10 place-items-center rounded-full bg-ink text-paper ring-[3px] ring-cream">
                  <Heart className="h-4 w-4 fill-current" />
                </span>
              </div>
              <div className="text-center sm:text-left">
                <div className="flex justify-center gap-0.5 text-gold sm:justify-start" aria-label="Five out of five stars">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                  ))}
                </div>
                <p className="mt-1 text-sm leading-snug text-ink/65">
                  <span className="font-semibold text-ink">A whole bunch of people</span> adore you.
                  (Us included.)
                </p>
              </div>
            </motion.div>
          </motion.div>

          {/* Collage */}
          <motion.div
            className="relative z-0 mx-auto w-full max-w-[540px] lg:max-w-none"
            variants={collageIn}
            initial="hidden"
            animate={opened ? 'show' : 'hidden'}
          >
            <div className="relative px-3 pb-8 pt-9 sm:px-9 sm:pb-10 sm:pt-10 lg:px-2 xl:px-6">
              {/* soft blob behind the photo */}
              <div
                className="absolute left-1/2 top-1/2 h-[84%] w-[86%] -translate-x-1/2 -translate-y-[54%] rounded-[48%_52%_45%_55%/55%_44%_56%_45%] bg-cobalt/10"
                aria-hidden="true"
              />
              <div
                className="absolute right-1 top-3 h-24 w-24 rounded-full border-2 border-dashed border-ink/15 sm:right-4 sm:h-28 sm:w-28"
                aria-hidden="true"
              />

              {/* Taped photo */}
              <div
                className="animate-float-soft relative z-10 mx-auto w-[86%] max-w-[430px] sm:w-[84%]"
                style={{ '--float-rotate': '2.4deg', animationDuration: '7s' } as CSSProperties}
              >
                <div className="relative rounded-[20px] bg-paper p-2.5 pb-11 shadow-card ring-1 ring-ink/10 sm:p-3 sm:pb-12">
                  <span
                    className="tape absolute -top-4 left-1/2 z-20 h-8 w-24 -translate-x-1/2 -rotate-3 rounded-[2px]"
                    style={{ '--tape-color': '#f8d570' } as CSSProperties}
                    aria-hidden="true"
                  />
                  <PartyScene className="block w-full rounded-[11px]" />
                  <div className="absolute inset-x-0 bottom-2 flex items-center justify-between gap-2 px-5 sm:bottom-2.5 sm:px-6">
                    <span className="font-hand text-[1.3rem] leading-none text-ink/75 sm:text-[1.45rem]">
                      the sweetest day of the year
                    </span>
                    <Heart className="h-4 w-4 shrink-0 fill-tomato text-tomato" aria-hidden="true" />
                  </div>
                </div>
              </div>

              {/* Spinning badge */}
              <div className="absolute left-0 top-0 z-20 grid h-[92px] w-[92px] place-items-center rounded-full bg-butter shadow-lift ring-4 ring-cream sm:left-1 sm:top-1 sm:h-28 sm:w-28">
                <svg viewBox="0 0 120 120" className="animate-spin-slow h-full w-full" aria-hidden="true">
                  <defs>
                    <path
                      id="badge-circle"
                      d="M60,60 m-43,0 a43,43 0 1,1 86,0 a43,43 0 1,1 -86,0"
                    />
                  </defs>
                  <text
                    fill="#1e1a15"
                    fontSize="11.4"
                    fontWeight="700"
                    letterSpacing="1.55"
                    fontFamily="'DM Sans Variable', sans-serif"
                  >
                    <textPath href="#badge-circle">MAKE A WISH ✦ MAKE A WISH ✦ </textPath>
                  </text>
                </svg>
                <Sparkle className="absolute h-7 w-7 text-tomato sm:h-8 sm:w-8" aria-hidden="true" />
              </div>

              {/* Calendar card */}
              <div
                className="animate-float-soft absolute bottom-[74px] -left-1 z-20 w-[104px] sm:bottom-[88px] sm:left-0 sm:w-[128px] lg:left-1 xl:left-0"
                style={{ '--float-rotate': '-6deg', animationDuration: '6.4s', animationDelay: '-2.2s' } as CSSProperties}
              >
                <div className="overflow-hidden rounded-[18px] bg-paper shadow-card ring-1 ring-ink/10">
                  <div className="bg-tomato py-1.5 text-center text-[10px] font-bold uppercase tracking-[0.22em] text-paper">
                    {month}
                  </div>
                  <div className="px-2 pb-2.5 pt-1.5 text-center">
                    <div className="font-display text-[3.1rem] font-black leading-none tracking-[-0.05em] text-ink sm:text-[3.7rem]">
                      {day}
                    </div>
                    <div className="mt-0.5 font-hand text-[1.15rem] leading-none text-tomato sm:text-[1.3rem]">
                      it&rsquo;s go time!
                    </div>
                  </div>
                </div>
              </div>

              {/* Chapter sticker */}
              <div
                className="animate-float-soft absolute bottom-[78px] -right-1 z-20 sm:bottom-[90px] sm:right-0 lg:right-1 xl:right-0"
                style={{ '--float-rotate': '4deg', animationDuration: '5.8s', animationDelay: '-3.2s' } as CSSProperties}
              >
                <div className="inline-flex items-center gap-1.5 rounded-full bg-cobalt px-4 py-2.5 font-display text-base font-semibold text-paper shadow-lift sm:px-5 sm:text-lg">
                  <Sparkles className="h-4 w-4 text-butter" aria-hidden="true" />
                  Chapter {age}
                </div>
              </div>

              {/* Little accents */}
              <Flower
                className="absolute right-0 top-7 h-16 w-16 -rotate-12 opacity-95 sm:right-2 sm:h-20 sm:w-20"
                petals="#f3b6c3"
                center="#f2b441"
              />
              <Starburst
                className="animate-float-soft absolute bottom-[18%] -left-1 hidden h-9 w-9 rotate-12 text-cobalt sm:block lg:-left-3"
                aria-hidden="true"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
