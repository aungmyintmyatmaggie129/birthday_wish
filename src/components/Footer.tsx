import { motion } from 'motion/react'
import { ArrowUp, Cake, Heart, Sparkles } from 'lucide-react'
import { audio } from '../lib/audio'
import { birthday } from '../config'
import { Sparkle, Starburst, Streamer } from './Doodles'

const YEAR = new Date().getFullYear()

const FOOTER_LINKS = [
  { href: '#cake', label: 'The cake' },
  { href: '#note', label: 'The note' },
  { href: '#little-wishes', label: 'Little wishes' },
  { href: '#wish-jar', label: 'Wish jar' },
]

export function Footer() {
  return (
    <footer className="on-dark relative overflow-hidden bg-[#1b1713] pb-10 pt-20 text-cream sm:pt-24">
      {/* Backdrop */}
      <div
        className="pointer-events-none absolute left-1/2 top-0 h-[30rem] w-[44rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/15 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-24 top-10 h-80 w-80 rounded-full border border-cream/10"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-20 bottom-0 h-72 w-72 rounded-full border border-cream/10"
        aria-hidden="true"
      />
      <div
        className="dot-grid pointer-events-none absolute bottom-8 right-8 hidden h-32 w-32 text-cream/10 lg:block"
        aria-hidden="true"
      />
      <Starburst
        className="animate-float-soft pointer-events-none absolute left-[10%] top-20 hidden h-10 w-10 text-butter/80 md:block"
        aria-hidden="true"
      />
      <Sparkle
        className="animate-float-soft pointer-events-none absolute right-[12%] top-28 hidden h-7 w-7 text-blush/70 md:block"
        aria-hidden="true"
      />
      <Streamer
        className="animate-float-soft pointer-events-none absolute bottom-28 left-[6%] hidden h-12 w-20 text-gold/60 xl:block"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1240px] px-5 sm:px-8">
        <motion.div
          className="flex flex-col items-center text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.26em] text-butter">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            One last thing
          </p>
          <h2 className="mt-5 text-balance font-display text-[clamp(3rem,12vw,5rem)] font-semibold leading-[0.9] tracking-[-0.04em] text-cream md:text-[clamp(4.5rem,8.5vw,7.2rem)]">
            Here&rsquo;s to you,
            <br />
            <em className="italic text-butter">{birthday.name}.</em>
          </h2>
          <p className="mt-6 max-w-md text-pretty text-[15px] leading-relaxed text-cream/60 sm:text-base">
            May this year be ridiculously good to you. Now go eat the first slice of cake — you&rsquo;ve
            earned it.
          </p>

          <a
            href="#cake"
            onClick={() => audio.playSfx('pop')}
            className="group mt-8 inline-flex items-center gap-2.5 rounded-full border border-cream/20 bg-cream/5 px-6 py-3.5 text-sm font-semibold text-cream transition duration-200 hover:-translate-y-0.5 hover:border-butter hover:bg-butter hover:text-ink"
          >
            <Cake className="h-4 w-4" aria-hidden="true" />
            Make another wish
          </a>
        </motion.div>

        <div className="mt-16 flex flex-col items-center justify-between gap-5 border-t border-cream/10 pt-7 text-sm text-cream/50 md:flex-row">
          <p className="inline-flex items-center gap-1.5 text-center">
            Made with love, cake &amp; a little confetti
            <Heart className="h-3.5 w-3.5 shrink-0 fill-tomato text-tomato" aria-hidden="true" />
          </p>

          <nav aria-label="Footer" className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => audio.playSfx('pop')}
                className="transition-colors duration-200 hover:text-cream"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <a
            href="#top"
            onClick={() => audio.playSfx('pop')}
            className="group inline-flex items-center gap-2 rounded-full border border-cream/15 px-4 py-2 text-[11px] font-bold uppercase tracking-[0.18em] text-cream/75 transition duration-200 hover:border-butter hover:text-butter"
          >
            Back to top
            <ArrowUp className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5" aria-hidden="true" />
          </a>
        </div>

        <p className="mt-7 text-center text-[11px] tracking-[0.04em] text-cream/30">
          © {YEAR} · A little wish for {birthday.name}&rsquo;s birthday
        </p>
      </div>
    </footer>
  )
}
