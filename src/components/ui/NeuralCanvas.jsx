import { useEffect, useRef } from 'react'

const NODES = 60
const REACH = 140

// Decorative network of drifting, connected nodes behind the hero.
export default function NeuralCanvas() {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let width = 0
    let height = 0
    let frame = 0
    let onScreen = true
    let color = ''

    const nodes = Array.from({ length: NODES }, () => ({
      x: Math.random(),
      y: Math.random(),
      vx: (Math.random() - 0.5) * 0.0006,
      vy: (Math.random() - 0.5) * 0.0006,
    }))

    const draw = () => {
      ctx.clearRect(0, 0, width, height)
      ctx.fillStyle = ctx.strokeStyle = color

      nodes.forEach((a, i) => {
        if (!still) {
          a.x += a.vx
          a.y += a.vy
          if (a.x < 0 || a.x > 1) a.vx *= -1
          if (a.y < 0 || a.y > 1) a.vy *= -1
        }
        ctx.globalAlpha = 0.6
        ctx.beginPath()
        ctx.arc(a.x * width, a.y * height, 2, 0, Math.PI * 2)
        ctx.fill()

        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j]
          const distance = Math.hypot((a.x - b.x) * width, (a.y - b.y) * height)
          if (distance > REACH) continue
          ctx.globalAlpha = (1 - distance / REACH) * 0.35
          ctx.beginPath()
          ctx.moveTo(a.x * width, a.y * height)
          ctx.lineTo(b.x * width, b.y * height)
          ctx.stroke()
        }
      })

      if (!still && onScreen) frame = requestAnimationFrame(draw)
    }

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2)
      color = getComputedStyle(canvas).color
      width = canvas.clientWidth
      height = canvas.clientHeight
      canvas.width = width * ratio
      canvas.height = height * ratio
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
      cancelAnimationFrame(frame)
      draw()
    }

    resize()
    // Stop animating once the hero is scrolled out of view.
    const observer = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting
      cancelAnimationFrame(frame)
      if (onScreen) draw()
    })
    observer.observe(canvas)
    window.addEventListener('resize', resize)
    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      window.removeEventListener('resize', resize)
    }
  }, [])

  return <canvas ref={ref} className="neural-canvas" aria-hidden="true" />
}
