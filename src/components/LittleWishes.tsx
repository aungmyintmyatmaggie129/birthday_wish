import { motion, type Variants } from 'motion/react'
import {
  Coffee,
  Compass,
  Heart,
  IceCreamBowl,
  Laugh,
  Sparkles,
  type LucideIcon,
} from 'lucide-react'
import { Clover, Sparkle, Starburst, Streamer } from './Doodles'

interface LittleWish {
  title: string
  body: string
  icon: LucideIcon
  bg: string
  iconBg: string
  iconColor: string
  accent: string
}

const WISHES: LittleWish[] = [
  {
    title: 'Slow mornings',
    body: 'May your coffee stay warm, your alarms get ignored, and your weekends feel gloriously long.',
    icon: Coffee,
    bg: '#fffaf0',
    iconBg: '#f2b441',
    iconColor: '#1e1a15',
    accent: '#d94a28',
  },
  {
    title: 'Belly laughs',
    body: 'The kind that make your cheeks ache, your eyes water, and your abs hurt the next day.',
    icon: Laugh,
    bg: '#f3b6c3',
    iconBg: '#fffaf0',
    iconColor: '#d94a28',
    accent: '#3658c9',
  },
  {
    title: 'Little adventures',
    body: 'New places, scenic detours, and stories you will still be telling in ten years.',
    icon: Compass,
    bg: '#f8d570',
    iconBg: '#3658c9',
    iconColor: '#fffaf0',
    accent: '#d94a28',
  },
  {
    title: 'Soft landings',
    body: 'People who show up for you as beautifully as you show up for them.',
    icon: Heart,
    bg: '#f8c9a8',
    iconBg: '#d94a28',
    iconColor: '#fffaf0',
    accent: '#1e1a15',
  },
  {
    title: 'Wild dreams',
    body: 'May the big, scary, exciting ones inch a little closer this year.',
    icon: Sparkles,
    bg: '#b9d5f0',
    iconBg: '#1e1a15',
    iconColor: '#f8d570',
    accent: '#3658c9',
  },
  {
    title: 'Extra sprinkles',
    body: 'On every dessert, obviously — and on all the ordinary days in between.',
    icon: IceCreamBowl,
    bg: '#bfd8c5',
    iconBg: '#fffaf0',
    iconColor: '#4e7b5f',
    accent: '#d94a28',
  },
]

const TILTS = [-1.3, 1.1, -0.7, 0.9, -1, 1.2]

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1]

const head: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
}

export function LittleWishes() {
  return (
    <section
      id="little-wishes"
      aria-labelledby="little-wishes-title"
      className="on-dark cobalt-wash relative scroll-mt-16 overflow-hidden py-20 text-paper sm:py-24 lg:py-28"
    >
      {/* Background doodles */}
      <div
        className="pointer-events-none absolute -left-28 -top-24 h-80 w-80 rounded-full border border-paper/15"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-32 -right-24 h-96 w-96 rounded-full border border-paper/15"
        aria-hidden="true"
      />
      <div
        className="dot-grid pointer-events-none absolute right-6 top-10 hidden h-40 w-40 text-paper/15 lg:block"
        aria-hidden="true"
      />
      <div
        className="dot-grid pointer-events-none absolute bottom-10 left-6 hidden h-36 w-36 text-paper/15 lg:block"
        aria-hidden="true"
      />
      <Starburst
        className="animate-float-soft pointer-events-none absolute left-[7%] top-16 hidden h-10 w-10 text-butter xl:block"
        aria-hidden="true"
      />
      <Streamer
        className="animate-float-soft pointer-events-none absolute right-[6%] top-24 hidden h-14 w-20 text-blush xl:block"
        aria-hidden="true"
      />
      <Clover
        className="animate-float-soft pointer-events-none absolute bottom-16 right-[8%] hidden h-8 w-8 text-butter lg:block"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1240px] px-5 sm:px-8">
        <motion.div
          className="mx-auto max-w-[50rem] text-center"
          variants={head}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.35 }}
        >
          <p className="inline-flex items-center gap-2 rounded-full border border-paper/20 bg-paper/10 px-4 py-2 text-[11px] font-bold uppercase tracking-[0.22em] text-butter backdrop-blur-sm">
            <Sparkle className="h-3.5 w-3.5" aria-hidden="true" />
            Six little wishes
          </p>
          <h2
            id="little-wishes-title"
            className="mt-5 text-balance font-display text-[clamp(2.7rem,7vw,5rem)] font-semibold leading-[0.95] tracking-[-0.035em] text-paper"
          >
            A pocketful of wishes for your <em className="italic text-butter">year ahead.</em>
          </h2>
          <p className="mx-auto mt-5 max-w-[36rem] text-pretty text-[15px] leading-[1.75] text-paper/75 sm:text-base">
            Six small blessings for your brand-new chapter. Fold them in your pocket and pull one out
            whenever you need a little lift.
          </p>
        </motion.div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3 lg:gap-6">
          {WISHES.map((wish, index) => {
            const Icon = wish.icon
            const tilt = TILTS[index % TILTS.length]
            return (
              <div key={wish.title} className={index % 3 === 1 ? 'lg:mt-7' : ''}>
                <motion.article
                  className="group relative flex h-full min-h-[272px] flex-col rounded-[26px] p-6 text-ink shadow-[0_30px_48px_-30px_rgba(8,12,40,0.85)] ring-1 ring-ink/5 sm:p-7"
                  style={{ backgroundColor: wish.bg }}
                  initial={{ opacity: 0, y: 36, rotate: tilt * 2.2 }}
                  whileInView={{ opacity: 1, y: 0, rotate: tilt }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.65, ease: EASE, delay: (index % 3) * 0.09 }}
                  whileHover={{ y: -10, rotate: 0, transition: { duration: 0.25, ease: 'easeOut' } }}
                >
                  <div className="flex items-start justify-between gap-4">
                    <span className="font-hand text-2xl leading-none text-ink/55">
                      No. 0{index + 1}
                    </span>
                    <span
                      className="grid h-12 w-12 shrink-0 place-items-center rounded-full shadow-[0_8px_16px_-10px_rgba(30,26,21,0.55)] transition-transform duration-300 group-hover:-rotate-12 group-hover:scale-110"
                      style={{ backgroundColor: wish.iconBg, color: wish.iconColor }}
                      aria-hidden="true"
                    >
                      <Icon className="h-[22px] w-[22px]" strokeWidth={2.2} />
                    </span>
                  </div>

                  <h3 className="mt-8 font-display text-[1.85rem] font-bold leading-[1.02] tracking-[-0.025em] text-ink">
                    {wish.title}
                  </h3>
                  <p className="mt-3 text-[15px] leading-[1.65] text-ink/70">{wish.body}</p>

                  <div className="mt-auto flex items-center gap-2.5 pt-6" aria-hidden="true">
                    <span
                      className="h-[2.5px] w-9 rounded-full"
                      style={{ backgroundColor: wish.accent }}
                    />
                    <Sparkle className="h-3.5 w-3.5" style={{ color: wish.accent }} />
                    <span
                      className="h-1.5 w-1.5 rounded-full opacity-60"
                      style={{ backgroundColor: wish.accent }}
                    />
                  </div>
                </motion.article>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
