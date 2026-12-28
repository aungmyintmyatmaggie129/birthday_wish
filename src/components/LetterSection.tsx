import type { CSSProperties } from 'react'
import { motion, type Variants } from 'motion/react'
import { CakeSlice, Heart, MailOpen, Pause, Play, Star } from 'lucide-react'
import { birthday, dateLabel, signature } from '../config'
import { CurlyArrow, Flower } from './Doodles'

interface LetterSectionProps {
  soundOn: boolean
  onToggleSound: () => void
}

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1]

const list: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
}

const item: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
}

const letterIn: Variants = {
  hidden: { opacity: 0, y: 46, rotate: -4 },
  show: {
    opacity: 1,
    y: 0,
    rotate: -1.3,
    transition: { duration: 0.85, ease: EASE, delay: 0.1 },
  },
}

export function LetterSection({ soundOn, onToggleSound }: LetterSectionProps) {
  return (
    <section
      id="note"
      aria-labelledby="note-title"
      className="relative scroll-mt-16 overflow-hidden bg-cream py-20 sm:py-24 lg:py-28"
    >
      {/* Backdrop decorations */}
      <div
        className="pointer-events-none absolute -right-32 top-1/2 h-[34rem] w-[34rem] -translate-y-1/2 rounded-full bg-blush/45 blur-2xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-24 bottom-10 h-80 w-80 rounded-full bg-sky/40 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="dot-grid pointer-events-none absolute left-4 top-10 hidden h-36 w-36 text-ink/15 lg:block"
        aria-hidden="true"
      />
      <Flower
        className="animate-float-soft pointer-events-none absolute bottom-10 left-[44%] hidden h-16 w-16 rotate-12 opacity-90 lg:block"
        petals="#f8d570"
        center="#d94a28"
      />
      <Star
        className="pointer-events-none absolute right-[46%] top-14 hidden h-7 w-7 rotate-12 fill-gold text-gold xl:block"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid w-full max-w-[1240px] items-center gap-14 px-5 sm:px-8 lg:grid-cols-[0.82fr_1.18fr] lg:gap-8 xl:gap-14">
        {/* Intro and soundtrack */}
        <motion.div
          className="mx-auto max-w-[33rem] text-center lg:mx-0 lg:text-left"
          variants={list}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
        >
          <motion.p
            variants={item}
            className="inline-flex items-center gap-2 rounded-full border border-ink/15 bg-paper/70 px-4 py-2 text-[11px] font-bold uppercase tracking-[0.2em] text-ink/70 backdrop-blur-sm"
          >
            <MailOpen className="h-3.5 w-3.5 text-tomato" aria-hidden="true" />
            A note, just for you
          </motion.p>

          <motion.h2
            id="note-title"
            variants={item}
            className="mt-5 text-balance font-display text-[clamp(2.75rem,11.5vw,4rem)] font-semibold leading-[0.95] tracking-[-0.035em] text-ink lg:text-[clamp(3.3rem,4.7vw,4.5rem)]"
          >
            Some words for your <em className="italic text-tomato">new year.</em>
          </motion.h2>

          <motion.p
            variants={item}
            className="mx-auto mt-5 max-w-[28rem] text-pretty text-[15px] leading-[1.75] text-ink/65 sm:text-base lg:mx-0"
          >
            I looked for a card big enough to hold everything I wanted to say. This felt a little
            closer. Pour something warm, press play, and stay a minute.
          </motion.p>

          <motion.div variants={item} className="mt-8 flex justify-center lg:justify-start">
            <button
              type="button"
              onClick={onToggleSound}
              aria-pressed={soundOn}
              aria-label={soundOn ? 'Pause the Birthday Waltz' : 'Play the Birthday Waltz'}
              className="group flex w-full max-w-[370px] items-center gap-3.5 rounded-[22px] border border-ink/10 bg-paper/85 p-3 pr-4 text-left shadow-[0_18px_28px_-24px_rgba(30,26,21,0.65)] backdrop-blur-sm transition duration-200 hover:-translate-y-0.5 hover:border-ink/25 hover:bg-paper"
            >
              <span
                className="animate-spin-slow relative grid h-14 w-14 shrink-0 place-items-center rounded-full bg-ink text-paper"
                style={{ animationDuration: '6s', animationPlayState: soundOn ? 'running' : 'paused' }}
                aria-hidden="true"
              >
                <span className="absolute inset-[7px] rounded-full border border-paper/20" />
                <span className="absolute inset-[11px] rounded-full border border-paper/10" />
                <span className="relative grid h-6 w-6 place-items-center rounded-full bg-tomato text-[8px] font-bold tracking-[0.04em] text-paper">
                  HBD
                </span>
              </span>

              <span className="min-w-0 flex-1">
                <span className="block text-[10px] font-bold uppercase tracking-[0.2em] text-tomato">
                  {soundOn ? 'Now playing' : 'Paused'}
                </span>
                <span className="mt-0.5 block truncate font-display text-lg font-semibold leading-tight text-ink">
                  Birthday Waltz
                </span>
                <span className="mt-0.5 block truncate text-xs text-ink/55">
                  An original little tune for today
                </span>
              </span>

              <span
                className="wave-bars flex h-6 shrink-0 items-end gap-[3px] text-tomato"
                data-paused={!soundOn}
                aria-hidden="true"
              >
                <span />
                <span />
                <span />
                <span />
              </span>

              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-ink text-paper transition duration-200 group-hover:bg-tomato">
                {soundOn ? (
                  <Pause className="h-4 w-4 fill-current" aria-hidden="true" />
                ) : (
                  <Play className="ml-0.5 h-4 w-4 fill-current" aria-hidden="true" />
                )}
              </span>
            </button>
          </motion.div>

          <motion.div
            variants={item}
            className="mt-7 hidden items-center justify-center gap-3 sm:flex lg:justify-start"
          >
            <CurlyArrow className="h-12 w-14 shrink-0 text-tomato/75" aria-hidden="true" />
            <p className="max-w-[15rem] -rotate-2 font-hand text-[1.35rem] leading-[1.05] text-ink/65">
              P.S. You can re-read this whenever you need a little lift.
            </p>
          </motion.div>
        </motion.div>

        {/* The letter */}
        <div className="relative mx-auto w-full max-w-[600px] px-1 pb-4 pt-4 sm:px-6">
          <div
            className="absolute inset-x-5 inset-y-4 rotate-[4.5deg] rounded-[12px] bg-cobalt sm:inset-x-10"
            aria-hidden="true"
          />
          <div
            className="absolute inset-x-5 inset-y-4 -rotate-[5deg] rounded-[12px] bg-blush sm:inset-x-10"
            aria-hidden="true"
          />

          <motion.article
            variants={letterIn}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className="relative rounded-[12px] bg-paper px-6 pb-10 pt-9 shadow-card ring-1 ring-ink/10 sm:px-11 sm:pb-12 sm:pt-11"
            aria-label={`A birthday letter for ${birthday.name}`}
          >
            <span
              className="tape absolute -top-4 left-1/2 z-10 h-8 w-28 -translate-x-1/2 -rotate-2 rounded-[2px]"
              style={{ '--tape-color': '#f8d570' } as CSSProperties}
              aria-hidden="true"
            />
            <span
              className="dot-grid pointer-events-none absolute inset-0 rounded-[12px] text-gold/25 opacity-50"
              aria-hidden="true"
            />

            <div className="relative">
              {/* Stamp and postmark */}
              <div className="flex items-start justify-between gap-3">
                <div className="flex h-[86px] w-[70px] -rotate-2 flex-col items-center justify-center rounded-[4px] border-2 border-dashed border-cobalt/45 bg-cream/70 p-1.5 text-center">
                  <div className="flex h-full w-full flex-col items-center justify-center rounded-[2px] border border-cobalt/30 px-1">
                    <CakeSlice className="h-6 w-6 text-tomato" aria-hidden="true" />
                    <span className="mt-1 font-display text-[8.5px] font-bold uppercase leading-[1.15] tracking-[0.13em] text-cobalt">
                      Birthday
                      <br />
                      Post
                    </span>
                  </div>
                </div>

                <svg
                  viewBox="0 0 126 74"
                  className="mt-1 h-[62px] w-[108px] -rotate-3 text-cobalt/55 sm:h-[68px] sm:w-[120px]"
                  aria-hidden="true"
                >
                  <circle cx="37" cy="37" r="26" fill="none" stroke="currentColor" strokeWidth="2.2" />
                  <circle
                    cx="37"
                    cy="37"
                    r="20"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.2"
                    strokeDasharray="2 4"
                  />
                  <text
                    x="37"
                    y="34"
                    textAnchor="middle"
                    fontSize="8"
                    fontWeight="700"
                    fill="currentColor"
                    fontFamily="'DM Sans Variable', sans-serif"
                    letterSpacing="1.2"
                  >
                    {birthday.month.slice(0, 3).toUpperCase()}
                  </text>
                  <text
                    x="37"
                    y="47"
                    textAnchor="middle"
                    fontSize="12.5"
                    fontWeight="700"
                    fill="currentColor"
                    fontFamily="'DM Sans Variable', sans-serif"
                  >
                    {birthday.day}
                  </text>
                  <path
                    d="M70 26c6-4 12 4 18 0s12 4 18 0 12 4 18 0M70 37c6-4 12 4 18 0s12 4 18 0 12 4 18 0M70 48c6-4 12 4 18 0s12 4 18 0 12 4 18 0"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    opacity="0.7"
                  />
                </svg>
              </div>

              <p className="mt-6 font-hand text-[2rem] leading-none text-ink sm:text-[2.2rem]">
                Dear {birthday.name},
              </p>

              <div className="mt-4 space-y-3.5 font-hand text-[clamp(1.4rem,4.8vw,1.72rem)] leading-[1.36] text-ink/85">
                <p>
                  Happy birthday to one of my favorite humans. Thank you for laughing with your whole
                  heart, for the small kindnesses you think nobody notices, and for making even the
                  most ordinary Tuesday feel like a little celebration.
                </p>
                <p>
                  I hope this year brings you slow mornings, brave leaps, silly dancing, and cake for
                  breakfast. I hope you get everything you&rsquo;re quietly hoping for — and a few
                  things you didn&rsquo;t even know to wish for.
                </p>
                <p>You deserve every good thing coming your way. Today, we celebrate you.</p>
              </div>

              <div className="mt-7 flex items-end justify-between gap-4">
                <div className="min-w-0">
                  <p className="font-hand text-[1.45rem] leading-none text-ink/65">With all my love,</p>
                  <p className="mt-1.5 origin-left -rotate-2 font-hand text-[clamp(2.3rem,8vw,2.9rem)] font-semibold leading-[1.05] text-tomato">
                    {signature}
                  </p>
                </div>

                <div
                  className="relative -mb-1 -mr-1 grid h-[72px] w-[72px] shrink-0 rotate-[8deg] place-items-center rounded-full bg-[radial-gradient(circle_at_32%_28%,#f0704f_0%,#d94a28_46%,#a93419_100%)] text-paper shadow-[0_10px_18px_-8px_rgba(30,26,21,0.55),inset_0_0_0_1px_rgba(255,250,240,0.28)] sm:h-[88px] sm:w-[88px]"
                  aria-hidden="true"
                >
                  <span className="grid h-[82%] w-[82%] place-items-center rounded-full border border-dashed border-paper/50">
                    <Heart className="h-7 w-7 fill-current sm:h-8 sm:w-8" />
                  </span>
                </div>
              </div>
            </div>
          </motion.article>

          <p className="relative z-10 mx-auto mt-12 w-fit whitespace-nowrap rounded-full bg-cream/90 px-4 py-1.5 text-center font-hand text-[1.1rem] leading-none text-ink/55 backdrop-blur-sm sm:text-xl">
            <span className="hidden sm:inline">written by hand, </span>sealed with love · {dateLabel}
          </p>
        </div>
      </div>
    </section>
  )
}
