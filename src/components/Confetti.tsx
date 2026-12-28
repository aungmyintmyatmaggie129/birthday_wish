import { useEffect, useRef } from 'react'
import { useReducedMotion } from 'motion/react'
import { CONFETTI_COLORS, CONFETTI_EVENT, type BurstOptions } from '../lib/confetti'

type Shape = 'rect' | 'circle' | 'ribbon'

interface Particle {
  x: number
  y: number
  vx: number
  vy: number
  w: number
  h: number
  color: string
  shape: Shape
  rotation: number
  spin: number
  flip: number
  phase: number
  age: number
  life: number
  drag: number
  gravity: number
  sway: number
}

/**
 * A single fixed canvas that listens for `birthday:confetti` events anywhere
 * in the app. Keeping one canvas avoids stacking extra DOM nodes during bursts.
 */
export function Confetti() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let width = window.innerWidth
    let height = window.innerHeight
    let dpr = Math.min(window.devicePixelRatio || 1, 2)
    let frame = 0
    let lastTime = 0
    let particles: Particle[] = []

    const resize = () => {
      width = window.innerWidth
      height = window.innerHeight
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const draw = (p: Particle) => {
      const fade = Math.min(1, (p.life - p.age) / 900)
      const alpha = Math.max(0, fade)
      if (alpha <= 0) return

      ctx.save()
      ctx.globalAlpha = alpha
      ctx.fillStyle = p.color
      ctx.translate(p.x, p.y)
      ctx.rotate(p.rotation)

      if (p.shape === 'circle') {
        ctx.beginPath()
        ctx.ellipse(0, 0, p.w / 2, (p.h / 2) * (0.55 + 0.45 * Math.cos(p.age * 0.012 + p.phase)), 0, 0, Math.PI * 2)
        ctx.fill()
      } else if (p.shape === 'ribbon') {
        const wave = Math.sin(p.age * 0.01 + p.phase) * p.w * 1.7
        ctx.beginPath()
        ctx.moveTo(0, -p.h / 2)
        ctx.quadraticCurveTo(wave, 0, 0, p.h / 2)
        ctx.quadraticCurveTo(-wave, 0, 0, -p.h / 2)
        ctx.fill()
      } else {
        const flutter = 0.25 + 0.75 * Math.abs(Math.cos(p.age * 0.007 * p.flip + p.phase))
        ctx.scale(1, flutter)
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h)
      }

      ctx.restore()
    }

    const tick = (now: number) => {
      const dt = Math.min(now - lastTime || 16.67, 48)
      lastTime = now
      const f = dt / 16.667

      ctx.clearRect(0, 0, width, height)

      const alive: Particle[] = []
      for (const p of particles) {
        p.age += dt
        if (p.age >= p.life || p.y > height + 90) continue

        p.vy += p.gravity * f
        p.vx *= p.drag ** f
        p.vy *= p.drag ** f
        p.x += (p.vx + Math.sin(p.age * 0.006 + p.phase) * p.sway) * f
        p.y += p.vy * f
        p.rotation += p.spin * f

        draw(p)
        alive.push(p)
      }
      particles = alive

      if (particles.length > 0) {
        frame = requestAnimationFrame(tick)
      } else {
        frame = 0
        lastTime = 0
      }
    }

    const onBurst = (event: Event) => {
      if (reducedMotion) return
      const options = (event as CustomEvent<BurstOptions>).detail ?? {}
      const count = options.count ?? 110
      const originX = options.x ?? width * (0.35 + Math.random() * 0.3)
      const originY = options.y ?? height * 0.42
      const angle = options.angle ?? -90
      const spread = options.spread ?? 78
      const power = options.power ?? 18
      const palette = options.colors && options.colors.length > 0 ? options.colors : CONFETTI_COLORS

      for (let i = 0; i < count; i++) {
        const radians = ((angle + (Math.random() - 0.5) * spread) * Math.PI) / 180
        const speed = power * (0.38 + Math.random() * 0.72)
        const roll = Math.random()
        const shape: Shape = roll < 0.5 ? 'rect' : roll < 0.76 ? 'circle' : 'ribbon'
        const longSide = 5 + Math.random() * 8

        particles.push({
          x: originX + (Math.random() - 0.5) * 26,
          y: originY + (Math.random() - 0.5) * 18,
          vx: Math.cos(radians) * speed + (Math.random() - 0.5) * 2.5,
          vy: Math.sin(radians) * speed + (Math.random() - 0.5) * 2.5 - 1.5,
          w: shape === 'ribbon' ? 3.5 + Math.random() * 2.5 : longSide,
          h: shape === 'ribbon' ? 14 + Math.random() * 11 : shape === 'circle' ? longSide : longSide * (1.2 + Math.random() * 0.8),
          color: palette[Math.floor(Math.random() * palette.length)],
          shape,
          rotation: Math.random() * Math.PI * 2,
          spin: (Math.random() - 0.5) * 0.34,
          flip: 0.7 + Math.random() * 0.9,
          phase: Math.random() * Math.PI * 2,
          age: 0,
          life: 2900 + Math.random() * 2300,
          drag: 0.982 + Math.random() * 0.01,
          gravity: 0.26 + Math.random() * 0.12,
          sway: 0.4 + Math.random() * 1.2,
        })
      }

      if (!frame) {
        lastTime = performance.now()
        frame = requestAnimationFrame(tick)
      }
    }

    resize()
    window.addEventListener('resize', resize)
    window.addEventListener(CONFETTI_EVENT, onBurst)

    return () => {
      window.removeEventListener('resize', resize)
      window.removeEventListener(CONFETTI_EVENT, onBurst)
      if (frame) cancelAnimationFrame(frame)
      particles = []
    }
  }, [reducedMotion])

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-[100] h-full w-full"
      aria-hidden="true"
    />
  )
}
