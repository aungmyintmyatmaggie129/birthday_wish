import { ArrowUpRight, Heart } from 'lucide-react'
import { motion } from 'motion/react'
import FeatureArt from './FeatureArt'
import type { FeatureId } from '../../types'

export type FeatureAccent = 'rose' | 'peach' | 'lilac' | 'butter'

interface FeatureCardProps {
  id: FeatureId
  title: string
  kicker: string
  description: string
  ctaLabel: string
  accent: FeatureAccent
  /** Position in the grid, used to stagger the entrance. */
  index: number
  onOpen: (id: FeatureId) => void
}

const ACCENTS: Record<FeatureAccent, { shell: string; stage: string; kicker: string; cta: string }> = {
  rose: {
    shell: 'from-[#fff4f8] via-white to-[#ffe3ec]',
    stage: 'from-[#ffd9e4] via-[#ffbdd2] to-[#f18cae]',
    kicker: 'text-rose-500',
    cta: 'bg-rose-500/10 text-rose-600 group-hover:bg-rose-500 group-hover:text-white',
  },
  peach: {
    shell: 'from-[#fff7ef] via-white to-[#ffe7d6]',
    stage: 'from-[#ffe9d3] via-[#ffd0b3] to-[#f6a585]',
    kicker: 'text-orange-500',
    cta: 'bg-orange-400/15 text-orange-600 group-hover:bg-orange-400 group-hover:text-white',
  },
  lilac: {
    shell: 'from-[#fbf5ff] via-white to-[#f0e0ff]',
    stage: 'from-[#f1e2ff] via-[#dfc2fc] to-[#c59bf0]',
    kicker: 'text-violet-500',
    cta: 'bg-violet-400/15 text-violet-600 group-hover:bg-violet-400 group-hover:text-white',
  },
  butter: {
    shell: 'from-[#fffaef] via-white to-[#ffedd0]',
    stage: 'from-[#fff1d4] via-[#ffe0b0] to-[#fcc987]',
    kicker: 'text-amber-600',
    cta: 'bg-amber-400/20 text-amber-700 group-hover:bg-amber-400 group-hover:text-white',
  },
}

/**
 * One of the four interactive cards on the homepage: an illustrated stage
 * (vinyl, camera, envelope, gift) above a short title, line of copy and CTA.
 */
export default function FeatureCard({
  id,
  title,
  kicker,
  description,
  ctaLabel,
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
      className={`group relative flex h-full w-full flex-col overflow-hidden rounded-[2.1rem] border border-white/90 bg-gradient-to-br ${a.shell} p-2.5 text-left shadow-petal-sm transition-[transform,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:shadow-petal focus-visible:-translate-y-1 focus-visible:shadow-petal active:scale-[0.99] sm:p-3`}
    >
      {/* Illustrated stage */}
      <span
        aria-hidden="true"
        className={`art-stage relative block aspect-[16/9] w-full overflow-hidden rounded-[1.55rem] bg-gradient-to-br ${a.stage} shadow-[inset_0_1px_0_rgba(255,255,255,0.6),inset_0_-1.4rem_2rem_-1.4rem_rgba(120,40,75,0.3)] ring-1 ring-white/50`}
      >
        <span className="dot-texture pointer-events-none absolute inset-0 block opacity-25" />
        <FeatureArt id={id} />
      </span>

      {/* Copy */}
      <span className="flex flex-1 flex-col px-2 pt-4 pb-2 sm:px-3 sm:pt-5 sm:pb-2.5">
        <span className="flex items-center justify-between gap-2">
          <span className={`font-hand text-xl leading-none sm:text-[1.4rem] ${a.kicker}`}>{kicker}</span>
          <span className="font-display text-[11px] font-semibold tracking-[0.2em] text-ink-faint/75">
            0{index + 1}
          </span>
        </span>
        <span className="mt-1.5 block font-display text-[1.45rem] leading-[1.1] font-semibold text-ink sm:text-[1.65rem]">
          {title}
        </span>
        <span className="mt-1.5 block text-sm leading-relaxed text-ink-soft">{description}</span>

        <span className="mt-auto flex items-center justify-between gap-2 pt-4">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold transition-colors duration-300 sm:text-sm ${a.cta}`}
          >
            {ctaLabel}
            <ArrowUpRight
              className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 sm:size-4"
              aria-hidden="true"
            />
          </span>
          <Heart
            aria-hidden="true"
            className="size-3.5 fill-rose-200 text-rose-200 transition duration-500 group-hover:scale-125 group-hover:fill-rose-400 group-hover:text-rose-400"
          />
        </span>
      </span>
    </motion.button>
  )
}
