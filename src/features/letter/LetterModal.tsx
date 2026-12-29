import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Heart, MailOpen, Sparkles } from 'lucide-react'
import Modal from '../../components/common/Modal'
import LetterContent from './LetterContent'

interface LetterModalProps {
  onClose: () => void
}

type Stage = 'closed' | 'opening' | 'open'

/**
 * Love letter popup: a sealed envelope whose flap opens (CSS 3D), then the
 * paper slides up and the letter content fades in.
 */
export default function LetterModal({ onClose }: LetterModalProps) {
  const [stage, setStage] = useState<Stage>('closed')
  const timerRef = useRef<number | null>(null)

  useEffect(
    () => () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current)
    },
    [],
  )

  function openEnvelope() {
    if (stage !== 'closed') return
    setStage('opening')
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (timerRef.current !== null) window.clearTimeout(timerRef.current)
    timerRef.current = window.setTimeout(() => setStage('open'), reduced ? 60 : 780)
  }

  return (
    <Modal onClose={onClose} labelledBy="letter-title" tone="cream" className="max-w-2xl">
      <div className="scroll-soft flex min-h-0 flex-1 flex-col overflow-y-auto">
        <AnimatePresence mode="wait">
          {stage !== 'open' ? (
            <motion.div
              key="envelope"
              exit={{ opacity: 0, y: 22, scale: 0.97 }}
              transition={{ duration: 0.22, ease: 'easeOut' }}
              className="flex flex-col items-center px-5 pt-10 pb-9 text-center sm:px-10 sm:pt-12 sm:pb-11"
            >
              {/* The title steps aside while the flap swings up past it. */}
              <motion.div
                animate={{ opacity: stage === 'opening' ? 0 : 1 }}
                transition={{ duration: 0.18, ease: 'easeOut' }}
                className="relative z-20"
              >
                <p className="font-hand text-2xl leading-none text-rose-500 sm:text-3xl">a letter, just for you</p>
                <p id="letter-title" className="mt-1 font-display text-xl font-semibold text-ink sm:text-2xl">
                  Love Letter
                </p>
              </motion.div>

              <div className="envelope-scene mt-9 mb-2">
                <button
                  type="button"
                  onClick={openEnvelope}
                  aria-label="Open the love letter"
                  aria-expanded={stage === 'opening'}
                  disabled={stage === 'opening'}
                  className="group relative block w-[16.5rem] cursor-pointer rounded-2xl outline-offset-8 disabled:cursor-default sm:w-[21rem]"
                >
                  <span className="relative block aspect-[1.55/1] w-full drop-shadow-[0_22px_26px_rgba(160,60,95,0.28)] transition-transform duration-300 group-hover:-translate-y-1 group-active:translate-y-0">
                    {/* back of the envelope + inner lining */}
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 rounded-[1.1rem] bg-gradient-to-br from-[#f7b3c6] to-[#e8819f] sm:rounded-[1.3rem]"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-[6%] top-[4%] h-[62%] rounded-t-[0.8rem] bg-[#c95e83]/45"
                      style={{ clipPath: 'polygon(0 0, 100% 0, 50% 100%)' }}
                    />

                    {/* the letter peeking out from inside */}
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-[9%] top-[6%] h-[64%] rounded-t-lg bg-[#fffaf4] shadow-sm transition-transform duration-500 group-hover:-translate-y-2"
                    >
                      <span className="mx-auto mt-3 block h-1.5 w-16 rounded-full bg-rose-100" />
                      <span className="mx-auto mt-2 block h-1.5 w-24 rounded-full bg-rose-100/80" />
                    </span>

                    {/* front pocket with a V notch */}
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 rounded-[1.1rem] bg-gradient-to-br from-[#ffe0e8] to-[#f8a9c0] sm:rounded-[1.3rem]"
                      style={{ clipPath: 'polygon(0 0, 50% 52%, 100% 0, 100% 100%, 0 100%)' }}
                    />
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 rounded-[1.1rem] bg-[linear-gradient(135deg,rgba(255,255,255,0.35)_0%,transparent_38%,transparent_62%,rgba(255,255,255,0.22)_100%)] sm:rounded-[1.3rem]"
                      style={{ clipPath: 'polygon(0 0, 50% 52%, 100% 0, 100% 100%, 0 100%)' }}
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute bottom-[12%] left-[8%] font-hand text-lg leading-none text-rose-600/75 sm:text-xl"
                    >
                      to: my favourite person
                    </span>
                    <Heart
                      aria-hidden="true"
                      className="pointer-events-none absolute right-[9%] bottom-[13%] size-4 fill-rose-400/50 text-rose-400/50"
                    />

                    {/* flap — rotates open around its top edge */}
                    <span
                      aria-hidden="true"
                      data-open={stage === 'opening'}
                      className="envelope-flap absolute inset-x-0 top-0 z-10 h-[56%]"
                    >
                      <span
                        className="absolute inset-0 rounded-t-[1.1rem] bg-gradient-to-b from-[#f9a8bf] to-[#ef7f9f] sm:rounded-t-[1.3rem]"
                        style={{ clipPath: 'polygon(0 0, 100% 0, 50% 100%)' }}
                      />
                      <span
                        className="absolute inset-0 rounded-t-[1.1rem] bg-[linear-gradient(180deg,rgba(255,255,255,0.35),transparent_45%)] sm:rounded-t-[1.3rem]"
                        style={{ clipPath: 'polygon(0 0, 100% 0, 50% 100%)' }}
                      />
                      {/* wax seal */}
                      <span className="absolute top-[52%] left-1/2 grid size-10 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-gradient-to-br from-rose-500 to-rose-600 text-white shadow-[0_6px_14px_-4px_rgba(150,40,80,0.7)] ring-2 ring-rose-300/70 sm:size-12">
                        <Heart className="size-4.5 fill-current sm:size-5" />
                      </span>
                    </span>
                  </span>
                </button>
              </div>

              <p className="mt-5 inline-flex items-center gap-2 font-hand text-xl text-rose-500 sm:text-2xl">
                <MailOpen className="size-4" aria-hidden="true" />
                {stage === 'opening' ? 'Opening…' : 'Tap the envelope to open'}
              </p>
            </motion.div>
          ) : (
            <motion.div
              key="letter"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="relative flex flex-col items-center px-3 pt-9 pb-8 sm:px-9 sm:pt-11 sm:pb-9"
            >
              <h2 id="letter-title" className="sr-only">
                Love Letter
              </h2>

              {/* open envelope pocket peeking out behind the paper */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-8 top-16 bottom-5 rounded-[1.8rem] bg-gradient-to-br from-[#ffdbe5] to-[#f5a3bb] opacity-80 shadow-[0_20px_40px_-24px_rgba(150,55,92,0.5)] sm:inset-x-14"
              />

              <motion.div
                initial={{ y: 120, opacity: 0, scale: 0.95 }}
                animate={{ y: 0, opacity: 1, scale: 1 }}
                transition={{ delay: 0.08, duration: 0.62, ease: [0.22, 1, 0.36, 1] }}
                className="relative z-10 w-full max-w-xl"
              >
                <LetterContent />
              </motion.div>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.5 }}
                className="relative z-10 mt-4 inline-flex items-center gap-1.5 text-center text-xs text-ink-soft sm:text-sm"
              >
                <Sparkles className="size-3.5 shrink-0 text-rose-400" aria-hidden="true" />
                Scroll inside the paper to read every word
              </motion.p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </Modal>
  )
}
