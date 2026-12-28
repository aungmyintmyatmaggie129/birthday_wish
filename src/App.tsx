import { useEffect, useState } from 'react'
import { AnimatePresence, MotionConfig } from 'motion/react'
import { birthday } from './config'
import { audio } from './lib/audio'
import { EnvelopeIntro } from './components/EnvelopeIntro'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { Marquee } from './components/Marquee'
import { CakeSection } from './components/CakeSection'
import { LetterSection } from './components/LetterSection'
import { LittleWishes } from './components/LittleWishes'
import { WishJar } from './components/WishJar'
import { Footer } from './components/Footer'
import { Confetti } from './components/Confetti'

export default function App() {
  const [opened, setOpened] = useState(false)
  const [soundOn, setSoundOn] = useState(true)

  useEffect(() => {
    document.title = `Happy Birthday, ${birthday.name}! ✦ A Little Wish`
    const previousRestoration = window.history.scrollRestoration
    window.history.scrollRestoration = 'manual'
    if (!window.location.hash) window.scrollTo(0, 0)
    return () => {
      window.history.scrollRestoration = previousRestoration
    }
  }, [])

  // Keep the page still while the envelope waits to be opened.
  useEffect(() => {
    document.body.style.overflow = opened ? '' : 'hidden'
    return () => {
      document.body.style.overflow = ''
    }
  }, [opened])

  // Smooth-scroll in-page anchors in JS so programmatic scrolls stay instant.
  useEffect(() => {
    const handleAnchorClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return
      }
      const anchor = (event.target as Element | null)?.closest?.('a[href^="#"]')
      const hash = anchor?.getAttribute('href')
      if (!hash || hash.length < 2) return
      const target = document.getElementById(hash.slice(1))
      if (!target) return

      event.preventDefault()
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
      if (window.location.hash !== hash) {
        window.history.pushState(null, '', hash)
      }
    }

    document.addEventListener('click', handleAnchorClick)
    return () => document.removeEventListener('click', handleAnchorClick)
  }, [])

  const handleOpen = () => {
    if (window.location.hash) {
      document.querySelector(window.location.hash)?.scrollIntoView({ block: 'start' })
    } else {
      window.scrollTo(0, 0)
    }
    setOpened(true)
  }

  const handleToggleSound = () => {
    const next = !soundOn
    setSoundOn(next)
    audio.setEnabled(next)
    if (next) {
      audio.unlock()
      audio.playSfx('pop')
    }
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-cream font-sans text-ink antialiased">
        <AnimatePresence>
          {!opened && <EnvelopeIntro key="intro" name={birthday.name} onOpen={handleOpen} />}
        </AnimatePresence>

        <div inert={!opened} aria-hidden={!opened}>
          <Navbar opened={opened} soundOn={soundOn} onToggleSound={handleToggleSound} name={birthday.name} />

          <main>
            <Hero
              opened={opened}
              name={birthday.name}
              age={birthday.age}
              month={birthday.month}
              day={birthday.day}
            />
            <Marquee />
            <CakeSection />
            <LetterSection soundOn={soundOn} onToggleSound={handleToggleSound} />
            <LittleWishes />
            <WishJar />
          </main>

          <Footer />
        </div>

        <Confetti />
      </div>
    </MotionConfig>
  )
}
