import { useEffect, useRef, useState, type CSSProperties, type FormEvent } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { Check, Feather, Heart, Send, Sparkles, X } from 'lucide-react'
import { birthday } from '../config'
import { audio } from '../lib/audio'
import { burst } from '../lib/confetti'
import { Flower, Sparkle } from './Doodles'

type NoteColorKey = 'butter' | 'blush' | 'sky' | 'mint' | 'peach'

interface NoteColor {
  key: NoteColorKey
  label: string
  bg: string
  tape: string
}

interface WishNote {
  id: string
  text: string
  author: string
  color: NoteColorKey
  mine?: boolean
}

const NOTE_COLORS: NoteColor[] = [
  { key: 'butter', label: 'Butter yellow', bg: '#f8d570', tape: '#f2b441' },
  { key: 'blush', label: 'Blush pink', bg: '#f3b6c3', tape: '#d94a28' },
  { key: 'sky', label: 'Sky blue', bg: '#b9d5f0', tape: '#3658c9' },
  { key: 'mint', label: 'Mint green', bg: '#bfd8c5', tape: '#4e7b5f' },
  { key: 'peach', label: 'Peach', bg: '#f8c9a8', tape: '#d94a28' },
]

const SEED_WISHES: WishNote[] = [
  {
    id: 'seed-1',
    text: 'May this year be your softest, boldest, happiest one yet.',
    author: 'Sam',
    color: 'butter',
  },
  {
    id: 'seed-2',
    text: 'More kitchen dancing. Less worrying about the dishes.',
    author: 'Priya',
    color: 'sky',
  },
  {
    id: 'seed-3',
    text: 'Wishing you every bit of joy you bring to everyone else.',
    author: 'Jordan',
    color: 'blush',
  },
  { id: 'seed-4', text: 'Cake first. Always.', author: 'Mom', color: 'mint' },
  {
    id: 'seed-5',
    text: 'Here’s to brave yeses, long lunches, and ridiculous amounts of laughter.',
    author: 'Theo',
    color: 'peach',
  },
]

const ROTATIONS = [-1.4, 1, -0.7, 1.3, -1.1, 0.8]
const MAX_TEXT = 120
const MAX_AUTHOR = 24
const STORAGE_KEY = `birthday-wish-jar-v1:${birthday.name.toLowerCase()}`

function isColorKey(value: unknown): value is NoteColorKey {
  return typeof value === 'string' && NOTE_COLORS.some((color) => color.key === value)
}

function makeId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID()
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`
}

function loadMine(): WishNote[] {
  if (typeof window === 'undefined') return []
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed: unknown = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed.flatMap((entry): WishNote[] => {
      if (!entry || typeof entry !== 'object') return []
      const record = entry as Record<string, unknown>
      if (typeof record.text !== 'string' || typeof record.author !== 'string' || !isColorKey(record.color)) {
        return []
      }
      const text = record.text.replace(/\s+/g, ' ').trim().slice(0, MAX_TEXT)
      if (!text) return []
      return [
        {
          id: typeof record.id === 'string' ? record.id : makeId(),
          text,
          author: record.author.trim().slice(0, MAX_AUTHOR) || 'Anonymous',
          color: record.color,
          mine: true,
        },
      ]
    })
  } catch {
    return []
  }
}

function rotationFor(id: string): number {
  let hash = 0
  for (let i = 0; i < id.length; i++) {
    hash = (hash * 31 + id.charCodeAt(i)) >>> 0
  }
  return ROTATIONS[hash % ROTATIONS.length]
}

function colorFor(key: NoteColorKey): NoteColor {
  return NOTE_COLORS.find((color) => color.key === key) ?? NOTE_COLORS[0]
}

export function WishJar() {
  const [mine, setMine] = useState<WishNote[]>(loadMine)
  const [text, setText] = useState('')
  const [author, setAuthor] = useState('')
  const [color, setColor] = useState<NoteColorKey>('butter')
  const [error, setError] = useState<string | null>(null)
  const textareaRef = useRef<HTMLTextAreaElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(mine))
    } catch {
      // Private browsing or full storage: the jar still works for this visit.
    }
  }, [mine])

  const notes = [...mine, ...SEED_WISHES]

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const cleaned = text.replace(/\s+/g, ' ').trim()
    if (!cleaned) {
      setError('Write a little something first — even “eat cake” counts.')
      textareaRef.current?.focus()
      return
    }

    const newNote: WishNote = {
      id: makeId(),
      text: cleaned.slice(0, MAX_TEXT),
      author: author.replace(/\s+/g, ' ').trim().slice(0, MAX_AUTHOR) || 'Anonymous',
      color,
      mine: true,
    }

    setMine((current) => [newNote, ...current])
    setText('')
    setError(null)
    audio.playSfx('sparkle')
    audio.playSfx('pop')

    if (!reducedMotion) {
      const rect = buttonRef.current?.getBoundingClientRect()
      burst({
        x: rect ? rect.left + rect.width / 2 : window.innerWidth / 2,
        y: rect ? rect.top : window.innerHeight * 0.6,
        angle: -90,
        spread: 88,
        count: 46,
        power: 14,
      })
    }
  }

  const removeNote = (id: string) => {
    setMine((current) => current.filter((note) => note.id !== id))
    audio.playSfx('pop')
  }

  return (
    <section
      id="wish-jar"
      aria-labelledby="wish-jar-title"
      className="relative scroll-mt-16 overflow-hidden bg-cream py-20 sm:py-24 lg:py-28"
    >
      {/* Background decorations */}
      <div
        className="pointer-events-none absolute -left-28 top-24 h-96 w-96 rounded-full bg-butter/35 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-28 bottom-10 h-96 w-96 rounded-full bg-sky/40 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="dot-grid pointer-events-none absolute right-6 top-12 hidden h-40 w-40 text-ink/15 lg:block"
        aria-hidden="true"
      />
      <Flower
        className="animate-float-soft pointer-events-none absolute bottom-16 right-[5%] hidden h-20 w-20 rotate-12 opacity-90 xl:block"
        petals="#f3b6c3"
        center="#f2b441"
      />
      <Sparkle
        className="animate-float-soft pointer-events-none absolute left-[4%] top-[46%] hidden h-7 w-7 text-tomato/70 xl:block"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1240px] px-5 sm:px-8">
        {/* Section heading */}
        <motion.div
          className="mx-auto max-w-[48rem] text-center"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="inline-flex items-center gap-2 rounded-full border border-ink/15 bg-paper/70 px-4 py-2 text-[11px] font-bold uppercase tracking-[0.22em] text-ink/70 backdrop-blur-sm">
            <Sparkles className="h-3.5 w-3.5 text-tomato" aria-hidden="true" />
            The wish jar
          </p>
          <h2
            id="wish-jar-title"
            className="mt-5 text-balance font-display text-[clamp(2.7rem,7vw,4.8rem)] font-semibold leading-[0.95] tracking-[-0.035em] text-ink"
          >
            Leave a little <em className="italic text-tomato">wish</em> for {birthday.name}.
          </h2>
          <p className="mx-auto mt-5 max-w-[35rem] text-pretty text-[15px] leading-[1.75] text-ink/65 sm:text-base">
            A few words go a long way. Tuck a note into the jar — add as many as you like, and
            they&rsquo;ll stay right here for a rainy day.
          </p>
        </motion.div>

        <div className="mt-12 grid items-start gap-10 lg:grid-cols-[minmax(0,370px)_minmax(0,1fr)] lg:gap-10 xl:gap-14">
          {/* Wish form */}
          <motion.form
            onSubmit={handleSubmit}
            noValidate
            className="relative mx-auto w-full max-w-[440px] rounded-[28px] border-2 border-ink bg-paper p-6 shadow-pop sm:p-7 lg:sticky lg:top-24 lg:mx-0 lg:max-w-none"
            initial={{ opacity: 0, y: 32, rotate: -1.6 }}
            whileInView={{ opacity: 1, y: 0, rotate: -0.6 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
          >
            <span
              className="tape absolute -top-3.5 left-8 h-6 w-20 -rotate-6 rounded-[2px]"
              style={{ '--tape-color': '#f8d570' } as CSSProperties}
              aria-hidden="true"
            />

            <div className="flex items-center gap-3">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-tomato text-paper">
                <Feather className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <h3 className="font-display text-2xl font-bold leading-none tracking-[-0.02em] text-ink">
                  Write a wish
                </h3>
                <p className="mt-1.5 text-sm text-ink/55">Keep it sweet, silly, or both.</p>
              </div>
            </div>

            <label className="mt-6 block">
              <span className="flex items-center justify-between text-[11px] font-bold uppercase tracking-[0.18em] text-ink/60">
                <span>Your wish</span>
                <span className={text.length >= MAX_TEXT ? 'text-tomato' : 'text-ink/40'}>
                  {text.length}/{MAX_TEXT}
                </span>
              </span>
              <textarea
                ref={textareaRef}
                value={text}
                onChange={(event) => {
                  setText(event.target.value)
                  if (error) setError(null)
                }}
                rows={3}
                maxLength={MAX_TEXT}
                placeholder="May your year be full of…"
                aria-invalid={Boolean(error)}
                aria-describedby={error ? 'wish-error' : undefined}
                className={`mt-2 w-full resize-none rounded-2xl border-2 bg-cream/60 px-4 py-3 text-base leading-relaxed text-ink placeholder:text-ink/35 transition duration-200 focus:bg-paper focus:outline-none ${
                  error ? 'border-tomato' : 'border-ink/15 focus:border-tomato'
                }`}
              />
            </label>

            <AnimatePresence>
              {error && (
                <motion.p
                  id="wish-error"
                  role="alert"
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="mt-2 text-sm font-medium text-tomato-dark"
                >
                  {error}
                </motion.p>
              )}
            </AnimatePresence>

            <label className="mt-4 block">
              <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-ink/60">
                From <span className="font-medium normal-case tracking-normal text-ink/40">(optional)</span>
              </span>
              <input
                type="text"
                value={author}
                onChange={(event) => setAuthor(event.target.value)}
                maxLength={MAX_AUTHOR}
                placeholder="Your name or nickname"
                autoComplete="off"
                className="mt-2 w-full rounded-2xl border-2 border-ink/15 bg-cream/60 px-4 py-3 text-base text-ink placeholder:text-ink/35 transition duration-200 focus:border-tomato focus:bg-paper focus:outline-none"
              />
            </label>

            <fieldset className="mt-5">
              <legend className="text-[11px] font-bold uppercase tracking-[0.18em] text-ink/60">
                Pick a note colour
              </legend>
              <div className="mt-2.5 flex flex-wrap gap-2.5">
                {NOTE_COLORS.map((option) => {
                  const selected = color === option.key
                  return (
                    <button
                      key={option.key}
                      type="button"
                      onClick={() => {
                        setColor(option.key)
                        audio.playSfx('pop')
                      }}
                      aria-label={option.label}
                      aria-pressed={selected}
                      title={option.label}
                      className={`grid h-9 w-9 place-items-center rounded-full ring-offset-2 ring-offset-paper transition duration-200 hover:scale-105 ${
                        selected ? 'scale-105 ring-2 ring-ink' : 'ring-1 ring-ink/10'
                      }`}
                      style={{ backgroundColor: option.bg }}
                    >
                      {selected && <Check className="h-4 w-4 text-ink" strokeWidth={3} aria-hidden="true" />}
                    </button>
                  )
                })}
              </div>
            </fieldset>

            <button
              ref={buttonRef}
              type="submit"
              className="group mt-6 inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-tomato px-6 py-4 text-base font-semibold text-paper shadow-[0_16px_24px_-16px_rgba(217,74,40,0.95)] transition duration-200 hover:-translate-y-0.5 hover:bg-tomato-dark"
            >
              Tuck it into the jar
              <Send
                className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </button>
            <p className="mt-3 text-center text-xs leading-relaxed text-ink/45">
              Saved in this browser for {birthday.name}&rsquo;s rainy days.
            </p>
          </motion.form>

          {/* Notes wall */}
          <div className="min-w-0">
            <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
              <div className="flex items-center gap-3">
                <h3 className="font-display text-2xl font-bold tracking-[-0.02em] text-ink sm:text-[1.75rem]">
                  Notes in the jar
                </h3>
                <span
                  className="grid h-7 min-w-7 place-items-center rounded-full bg-ink px-2 text-xs font-bold text-cream"
                  aria-label={`${notes.length} notes in the jar`}
                >
                  {notes.length}
                </span>
              </div>
              <span className="font-hand text-xl leading-none text-ink/55">taped up with love</span>
            </div>

            <div className="columns-1 gap-5 sm:columns-2 xl:columns-3">
              {notes.map((note) => {
                const palette = colorFor(note.color)
                const rotation = rotationFor(note.id)
                return (
                  <motion.article
                    key={note.id}
                    className="group relative mb-5 inline-block w-full break-inside-avoid rounded-[6px] p-5 pb-5 pt-8 text-ink shadow-[0_20px_30px_-24px_rgba(30,26,21,0.6)] ring-1 ring-ink/5"
                    style={{ backgroundColor: palette.bg }}
                    initial={{ opacity: 0, y: -26, scale: 0.84, rotate: rotation * 2.4 }}
                    animate={{ opacity: 1, y: 0, scale: 1, rotate: rotation }}
                    whileHover={{
                      y: -5,
                      rotate: 0,
                      scale: 1.015,
                      transition: { duration: 0.22, ease: 'easeOut' },
                    }}
                    transition={{ type: 'spring', stiffness: 230, damping: 20 }}
                  >
                    <span
                      className="tape absolute -top-2.5 left-1/2 h-5 w-16 -translate-x-1/2 -rotate-2 rounded-[2px]"
                      style={{ '--tape-color': palette.tape } as CSSProperties}
                      aria-hidden="true"
                    />

                    {note.mine && (
                      <button
                        type="button"
                        onClick={() => removeNote(note.id)}
                        aria-label={`Remove your wish: ${note.text}`}
                        title="Remove your note"
                        className="absolute right-2.5 top-2.5 grid h-7 w-7 place-items-center rounded-full bg-ink/10 text-ink/60 transition duration-200 hover:bg-tomato hover:text-paper focus-visible:opacity-100 sm:opacity-0 sm:group-hover:opacity-100"
                      >
                        <X className="h-3.5 w-3.5" strokeWidth={2.6} aria-hidden="true" />
                      </button>
                    )}

                    <p className="text-pretty font-hand text-[1.55rem] leading-[1.12] text-ink sm:text-[1.6rem]">
                      {note.text}
                    </p>

                    <div className="mt-5 flex items-center justify-between gap-3">
                      <span className="font-hand text-xl font-semibold leading-none text-ink/65">
                        — {note.author}
                      </span>
                      <Heart
                        className="h-4 w-4 shrink-0 fill-current text-ink/25 transition-colors duration-200 group-hover:text-tomato"
                        aria-hidden="true"
                      />
                    </div>
                  </motion.article>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
