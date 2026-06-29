import { useEffect, useRef } from 'react'

const DOT_COLOR = '23, 23, 23'
const ACCENT_COLOR = '99, 102, 241'
const LINK_DISTANCE = 130
const SCAN_DURATION_MS = 7000
const SCAN_BAND = 160
const MOUSE_RADIUS = 140

function ParticleNetworkBackground({ interactive = true }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const container = canvas.parentElement
    const ctx = canvas.getContext('2d')
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let width = 0
    let height = 0
    let dpr = window.devicePixelRatio || 1
    let particles = []
    let mouse = { x: null, y: null }
    let rafId = null
    let visible = true
    let startTime = performance.now()

    function resize() {
      const rect = container.getBoundingClientRect()
      width = rect.width
      height = rect.height
      dpr = window.devicePixelRatio || 1
      canvas.width = width * dpr
      canvas.height = height * dpr
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      const area = width * height
      const count = Math.min(90, Math.max(28, Math.floor(area / 9000)))
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
      }))
    }

    function handleMouseMove(event) {
      const rect = container.getBoundingClientRect()
      mouse.x = event.clientX - rect.left
      mouse.y = event.clientY - rect.top
    }

    function handleMouseLeave() {
      mouse.x = null
      mouse.y = null
    }

    function drawFrame() {
      ctx.clearRect(0, 0, width, height)

      const scanX = reducedMotion
        ? -SCAN_BAND
        : ((performance.now() - startTime) % SCAN_DURATION_MS) / SCAN_DURATION_MS * (width + SCAN_BAND * 2) - SCAN_BAND

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i]

        if (!reducedMotion) {
          p.x += p.vx
          p.y += p.vy
          if (p.x <= 0 || p.x >= width) p.vx *= -1
          if (p.y <= 0 || p.y >= height) p.vy *= -1
          p.x = Math.min(Math.max(p.x, 0), width)
          p.y = Math.min(Math.max(p.y, 0), height)

          if (interactive && mouse.x !== null) {
            const dx = mouse.x - p.x
            const dy = mouse.y - p.y
            const dist = Math.hypot(dx, dy)
            if (dist < MOUSE_RADIUS && dist > 0) {
              p.vx += (dx / dist) * 0.0025
              p.vy += (dy / dist) * 0.0025
            }
          }
        }

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j]
          const dx = p.x - q.x
          const dy = p.y - q.y
          const dist = Math.hypot(dx, dy)
          if (dist > LINK_DISTANCE) continue

          const nearScan = Math.abs((p.x + q.x) / 2 - scanX) < SCAN_BAND
          const baseAlpha = (1 - dist / LINK_DISTANCE) * (nearScan ? 0.5 : 0.15)
          ctx.strokeStyle = `rgba(${nearScan ? ACCENT_COLOR : DOT_COLOR}, ${baseAlpha})`
          ctx.lineWidth = 1
          ctx.beginPath()
          ctx.moveTo(p.x, p.y)
          ctx.lineTo(q.x, q.y)
          ctx.stroke()
        }

        if (interactive && mouse.x !== null) {
          const dx = mouse.x - p.x
          const dy = mouse.y - p.y
          const dist = Math.hypot(dx, dy)
          if (dist < MOUSE_RADIUS) {
            ctx.strokeStyle = `rgba(${ACCENT_COLOR}, ${(1 - dist / MOUSE_RADIUS) * 0.35})`
            ctx.lineWidth = 1
            ctx.beginPath()
            ctx.moveTo(p.x, p.y)
            ctx.lineTo(mouse.x, mouse.y)
            ctx.stroke()
          }
        }

        const nearScan = Math.abs(p.x - scanX) < SCAN_BAND
        ctx.fillStyle = `rgba(${nearScan ? ACCENT_COLOR : DOT_COLOR}, ${nearScan ? 0.85 : 0.35})`
        ctx.beginPath()
        ctx.arc(p.x, p.y, nearScan ? 2.2 : 1.6, 0, Math.PI * 2)
        ctx.fill()
      }

      rafId = !reducedMotion && visible ? requestAnimationFrame(drawFrame) : null
    }

    resize()
    drawFrame()

    const resizeObserver = new ResizeObserver(resize)
    resizeObserver.observe(container)

    const intersectionObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible && !reducedMotion && rafId === null) {
        drawFrame()
      }
    })
    intersectionObserver.observe(canvas)

    if (interactive) {
      container.addEventListener('mousemove', handleMouseMove)
      container.addEventListener('mouseleave', handleMouseLeave)
    }

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId)
      resizeObserver.disconnect()
      intersectionObserver.disconnect()
      if (interactive) {
        container.removeEventListener('mousemove', handleMouseMove)
        container.removeEventListener('mouseleave', handleMouseLeave)
      }
    }
  }, [interactive])

  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" aria-hidden="true" />
}

export default ParticleNetworkBackground
