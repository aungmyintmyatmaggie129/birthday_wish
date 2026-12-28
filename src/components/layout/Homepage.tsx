import { Disc3, Gift, Heart, Images, Mail, Sparkles } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { motion } from 'motion/react'
import FeatureCard from './FeatureCard'
import type { FeatureAccent } from './FeatureCard'
import { birthday, dateLabel, signature } from '../../config'
import type { FeatureId } from '../../types'

interface HomepageProps {
  onOpen: (id: FeatureId) => void
}

interface FeatureMeta {
  id: FeatureId
  title: string
  kicker: string
  description: string
  ctaLabel: string
  icon: LucideIcon
  accent: FeatureAccent
}

const FEATURES: FeatureMeta[] = [
  {
    id: 'music',
    title: 'Music Album',
    kicker: 'press play, my love',
    description: 'Four little melodies I picked just for you — our first song, your favourite tune, and a slow dance in the kitchen.',
    ctaLabel: 'Open album',
    icon: Disc3,
    accent: 'rose',
  },
  {
    id: 'memories',
    title: 'Memories Album',
    kicker: 'a few favourite moments',
    description: 'A tiny stack of Polaroids from our story so far. Tap one to see it up close and remember it with me.',
    ctaLabel: 'View memories',
    icon: Images,
    accent: 'peach',
  },
  {
    id: 'letter',
    title: 'Love Letter',
    kicker: 'words from my heart',
    description: 'Something I wanted to say properly, sealed in an envelope just for you. Open it whenever you are ready.',
    ctaLabel: 'Read letter',
    icon: Mail,
    accent: 'lilac',
  },
  {
    id: 'birthday',
    title: 'Birthday Card',
    kicker: 'one more little wish',
    description: 'A card with a little flip, a little cake and a very big happy birthday wish waiting inside.',
    ctaLabel: 'Open card',
    icon: Gift,
    accent: 'butter',
  },
]

/** Welcome message, the four interactive cards and the decorative footer. */
export default function Homepage({ onOpen }: HomepageProps) {
  return (
    <main id="top" className="relative">
      <section className="relative mx-auto w-full max-w-5xl px-4 pt-10 pb-5 text-center sm:px-6 sm:pt-16 sm:pb-7 lg:px-8 lg:pt-20">
        {/* quiet little sparkles around the greeting */}
        <Sparkles
          aria-hidden="true"
          className="animate-twinkle absolute top-8 left-4 hidden size-5 text-rose-300 sm:block lg:left-10"
        />
        <Sparkles
          aria-hidden="true"
          className="animate-twinkle absolute top-24 right-6 hidden size-4 text-amber-300 [animation-delay:1.4s] sm:block lg:right-12"
        />
        <Heart
          aria-hidden="true"
          className="animate-drift absolute top-16 right-16 hidden size-5 rotate-12 fill-rose-200 text-rose-200 [--drift-rot:12deg] [animation-delay:0.8s] md:block"
        />

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.04, duration: 0.5, ease: 'easeOut' }}
          className="inline-flex items-center gap-2 rounded-full border border-white/80 bg-white/70 px-4 py-1.5 text-[11px] font-semibold tracking-[0.2em] text-rose-500 uppercase shadow-petal-sm sm:text-xs"
        >
          <Sparkles className="size-3.5" aria-hidden="true" />
          {dateLabel} · Chapter {birthday.age}
          <Heart className="size-3 fill-rose-400 text-rose-400" aria-hidden="true" />
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.14, duration: 0.62, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mt-5 max-w-3xl text-balance font-display text-[2.15rem] leading-[1.06] font-semibold tracking-tight break-words text-ink min-[400px]:text-[2.6rem] sm:text-6xl md:text-7xl"
        >
          Happy Birthday,
          <span className="text-gradient-rose mt-1 block pr-2 pb-1.5 font-medium italic">{birthday.name}</span>
        </motion.h1>

        <motion.div
          aria-hidden="true"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="heart-rule mt-5"
        >
          <Heart className="size-4 fill-rose-300 text-rose-300" />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.26, duration: 0.55, ease: 'easeOut' }}
          className="mx-auto mt-5 max-w-xl text-pretty text-[0.95rem] leading-relaxed text-ink-soft sm:text-lg"
        >
          Twenty-four years of you — and somehow you make every ordinary day feel like a little celebration. I
          couldn&rsquo;t wrap up the stars, so I made you four little things instead. Open them slowly, in any order
          you like.
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.36, duration: 0.5, ease: 'easeOut' }}
          className="mt-4 font-hand text-2xl text-rose-500 sm:text-3xl"
        >
          with all my love, {birthday.from}
        </motion.p>
      </section>

      <section
        aria-labelledby="little-things"
        className="mx-auto w-full max-w-5xl px-4 pt-4 pb-12 sm:px-6 sm:pb-16 lg:px-8"
      >
        <motion.h2
          id="little-things"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="mb-5 flex items-center justify-center gap-3 font-hand text-2xl text-rose-500/90 sm:mb-6 sm:text-3xl"
        >
          <span className="h-px w-8 bg-rose-200 sm:w-12" aria-hidden="true" />
          pick a little something
          <span className="h-px w-8 bg-rose-200 sm:w-12" aria-hidden="true" />
        </motion.h2>

        <div className="grid grid-cols-1 gap-4 min-[480px]:grid-cols-2 md:gap-5 lg:gap-6">
          {FEATURES.map((feature, index) => (
            <FeatureCard
              key={feature.id}
              id={feature.id}
              title={feature.title}
              kicker={feature.kicker}
              description={feature.description}
              ctaLabel={feature.ctaLabel}
              icon={feature.icon}
              accent={feature.accent}
              index={index}
              onOpen={onOpen}
            />
          ))}
        </div>
      </section>

      <footer className="relative mx-auto w-full max-w-5xl px-4 pb-10 text-center sm:px-6 sm:pb-12 lg:px-8">
        <div className="heart-rule mb-5" aria-hidden="true">
          <Heart className="size-3.5 fill-rose-300 text-rose-300" />
        </div>
        <p className="font-hand text-2xl leading-tight text-rose-500 sm:text-3xl">Made with love for {birthday.name}</p>
        <p className="mt-1.5 text-xs tracking-wide text-ink-faint sm:text-sm">
          A very soft little corner of the internet, made by {signature} · {dateLabel}
        </p>
        <p className="mt-4 inline-flex items-center gap-1.5 text-[11px] text-ink-faint sm:text-xs">
          <Sparkles className="size-3.5 text-rose-300" aria-hidden="true" />
          Tap any card to open it — there is no wrong order.
        </p>
      </footer>
    </main>
  )
}
