import { motion } from 'motion/react'
import { Cake, Volume2, VolumeX } from 'lucide-react'
import { audio } from '../lib/audio'
import { Sparkle } from './Doodles'

interface NavbarProps {
  opened: boolean
  soundOn: boolean
  onToggleSound: () => void
  name: string
}

const LINKS = [
  { href: '#cake', label: 'The cake' },
  { href: '#note', label: 'The note' },
  { href: '#little-wishes', label: 'Little wishes' },
  { href: '#wish-jar', label: 'Wish jar' },
]

export function Navbar({ opened, soundOn, onToggleSound, name }: NavbarProps) {
  return (
    <motion.header
      className="sticky top-0 z-40 border-b border-ink/10 bg-cream/85 backdrop-blur-xl"
      initial={{ y: -72, opacity: 0 }}
      animate={opened ? { y: 0, opacity: 1 } : { y: -72, opacity: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: opened ? 0.15 : 0 }}
    >
      <div className="mx-auto flex h-[68px] w-full max-w-[1240px] items-center justify-between gap-3 px-5 sm:gap-4 sm:px-8">
        <a
          href="#top"
          className="group inline-flex min-w-0 items-center gap-2.5"
          aria-label={`${name}'s birthday — back to the top`}
          onClick={() => audio.playSfx('pop')}
        >
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-ink text-butter transition-transform duration-500 ease-out group-hover:rotate-90">
            <Sparkle className="h-4 w-4" />
          </span>
          <span className="truncate font-display text-[1.35rem] font-bold leading-none tracking-[-0.025em] text-ink">
            {name}&rsquo;s <em className="italic text-tomato">day</em>
          </span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => audio.playSfx('pop')}
              className="relative py-1 text-sm font-medium text-ink/70 transition-colors duration-200 after:absolute after:-bottom-0.5 after:left-0 after:h-[2px] after:w-0 after:rounded-full after:bg-tomato after:transition-all after:duration-300 hover:text-ink hover:after:w-full"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2.5">
          <button
            type="button"
            onClick={onToggleSound}
            aria-pressed={soundOn}
            aria-label={soundOn ? 'Turn sound off' : 'Turn sound on'}
            title={soundOn ? 'Turn sound off' : 'Turn sound on'}
            className="grid h-10 w-10 place-items-center rounded-full border border-ink/15 bg-paper/70 text-ink transition duration-200 hover:-translate-y-0.5 hover:border-ink/35 hover:bg-paper"
          >
            {soundOn ? <Volume2 className="h-[18px] w-[18px]" /> : <VolumeX className="h-[18px] w-[18px]" />}
          </button>

          <a
            href="#cake"
            onClick={() => audio.playSfx('pop')}
            className="hidden items-center gap-2 rounded-full bg-tomato px-5 py-2.5 text-sm font-semibold text-paper shadow-lift transition duration-200 hover:-translate-y-0.5 hover:bg-tomato-dark sm:inline-flex"
          >
            <Cake className="h-4 w-4" aria-hidden="true" />
            Make a wish
          </a>
          <a
            href="#cake"
            onClick={() => audio.playSfx('pop')}
            aria-label="Make a wish — go to the cake"
            className="grid h-10 w-10 place-items-center rounded-full bg-tomato text-paper shadow-lift transition hover:bg-tomato-dark sm:hidden"
          >
            <Cake className="h-[18px] w-[18px]" aria-hidden="true" />
          </a>
        </div>
      </div>
    </motion.header>
  )
}
