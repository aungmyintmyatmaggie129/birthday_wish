import { ArrowUpRight, Heart } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { motion } from 'motion/react'
import type { FeatureId } from '../../types'

export type FeatureAccent = 'rose' | 'peach' | 'lilac' | 'butter'

interface FeatureCardProps {
  id: FeatureId
  title: string
  kicker: string
  description: string
  ctaLabel: string
  icon: LucideIcon
  accent: FeatureAccent
  /** Position in the grid, used to stagger the entrance. */
  index: number
  onOpen: (id: FeatureId) => void
}

const ACCENTS: Record<
  FeatureAccent,
  { card: string; iconTile: string; halo: string; kicker: string; cta: string }
> = {
  rose: {
    card: 'from-[#fff2f6] via-white/90 to-[#ffe0ea]',
    iconTile: 'from-rose-400 to-pink-500 shadow-[0_14px_26px_-14px_rgba(225,80,125,0.8)]',
    halo: 'bg-rose-200/70',
    kicker: 'text-rose-500',
    cta: 'bg-rose-500/10 text-rose-600 group-hover:bg-rose-500 group-hover:text-white',
  },
  peach: {
    card: 'from-[#fff5ec] via-white/90 to-[#ffe5d2]',
    iconTile: 'from-orange-300 to-rose-400 shadow-[0_14px_26px_-14px_rgba(230,120,95,0.75)]',
    halo: 'bg-orange-200/70',
    kicker: 'text-orange-500',
    cta: 'bg-orange-400/15 text-orange-600 group-hover:bg-orange-400 group-hover:text-white',
  },
  lilac: {
    card: 'from-[#fbf1ff] via-white/90 to-[#f0ddff]',
    iconTile: 'from-violet-400 to-fuchsia-400 shadow-[0_14px_26px_-14px_rgba(165,95,215,0.75)]',
    halo: 'bg-violet-200/70',
    kicker: 'text-violet-500',
    cta: 'bg-violet-400/15 text-violet-600 group-hover:bg-violet-400 group-hover:text-white',
  },
  butter: {
    card: 'from-[#fff9ea] via-white/90 to-[#ffecca]',
    iconTile: 'from-amber-300 to-orange-400 shadow-[0_14px_26px_-14px_rgba(225,150,60,0.8)]',
    halo: 'bg-amber-200/70',
    kicker: 'text-amber-600',
    cta: 'bg-amber-400/20 text-amber-700 group-hover:bg-amber-400 group-hover:text-white',
  },
}

/** One of the four interactive cards on the homepage. */
export default function FeatureCard({
  id,
  title,
  kicker,
  description,
  ctaLabel,
  icon: Icon,
  accent,
  index,
  onOpen,
}: FeatureCardProps) {
  const a = ACCENTS[accent]

  return (
    <motion.button
      type="button"
      onClick={() => onOpen(id)}
      aria-label={`Open ${title}`}
      initial={{ opacity: 0, y: 26 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.42 + index * 0.09, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className={`group relative flex h-full w-full flex-col overflow-hidden rounded-[1.75rem] border border-white/85 bg-gradient-to-br ${a.card} p-5 text-left shadow-petal-sm transition-[transform,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:scale-[1.02] hover:shadow-petal focus-visible:-translate-y-1 focus-visible:shadow-petal active:scale-[0.985] sm:p-6 md:p-7`}
    >
      <span
        aria-hidden="true"
        className={`dot-texture pointer-events-none absolute -top-6 -right-8 size-36 rounded-full opacity-40 blur-[1px] ${a.halo}`}
      />
      <Heart
        aria-hidden="true"
        className="pointer-events-none absolute top-5 right-6 size-3.5 rotate-12 fill-rose-200 text-rose-200 transition-transform duration-500 group-hover:scale-125 group-hover:-rotate-6 sm:top-6 sm:right-7"
      />

      <span
        className={`relative grid size-12 place-items-center rounded-2xl bg-gradient-to-br text-white transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-rotate-6 group-hover:scale-105 sm:size-14 ${a.iconTile}`}
      >
        <Icon className="size-6 sm:size-7" strokeWidth={1.9} aria-hidden="true" />
      </span>

      <span className={`mt-5 block font-hand text-xl leading-none sm:text-2xl ${a.kicker}`}>{kicker}</span>
      <span className="mt-1 block font-display text-[1.35rem] leading-tight font-semibold text-ink sm:text-2xl md:text-[1.7rem]">
        {title}
      </span>
      <span className="mt-2 block text-sm leading-relaxed text-ink-soft sm:text-[0.95rem]">{description}</span>

      <span className="mt-auto flex items-center justify-between gap-2 pt-5">
        <span
          className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold transition-colors duration-300 sm:text-sm ${a.cta}`}
        >
          {ctaLabel}
          <ArrowUpRight
            className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 sm:size-4"
            aria-hidden="true"
          />
        </span>
        <span className="font-display text-xs tracking-[0.18em] text-ink-faint/70" aria-hidden="true">
          0{index + 1}
        </span>
      </span>
    </motion.button>
  )
}
