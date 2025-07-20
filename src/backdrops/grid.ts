import type { Backdrop } from './types'
import { grain } from './noise'

const ORBS = [
  { x: 0.18, y: 0.25, r: 0.35, c: '#ff4f9a99' },
  { x: 0.8, y: 0.2, r: 0.3, c: '#3dd6ff88' },
  { x: 0.65, y: 0.85, r: 0.4, c: '#8b5cff99' },
]

export const grid: Backdrop = {
  name: 'grid',
  animated: true,
  draw(ctx, w, h, t) {
    const bg = ctx.createLinearGradient(0, 0, 0, h)
    bg.addColorStop(0, '#16224f')
    bg.addColorStop(1, '#2c5364')
    ctx.fillStyle = bg
    ctx.fillRect(0, 0, w, h)

    const m = Math.max(w, h)
    for (const [i, o] of ORBS.entries()) {
      const x = w * (o.x + 0.04 * Math.sin(t * 0.3 + i * 2))
      const y = h * (o.y + 0.05 * Math.cos(t * 0.25 + i))
      const g = ctx.createRadialGradient(x, y, 0, x, y, o.r * m)
      g.addColorStop(0, o.c)
      g.addColorStop(1, 'transparent')
      ctx.fillStyle = g
      ctx.fillRect(0, 0, w, h)
    }

    // grid lines are the best thing to look at through the glass
    const step = 24
    const off = (t * 3) % step
    ctx.strokeStyle = 'rgba(255,255,255,0.14)'
    ctx.lineWidth = 1
    ctx.beginPath()
    for (let x = -off; x < w; x += step) {
      ctx.moveTo(Math.round(x) + 0.5, 0)
      ctx.lineTo(Math.round(x) + 0.5, h)
    }
    for (let y = off; y < h; y += step) {
      ctx.moveTo(0, Math.round(y) + 0.5)
      ctx.lineTo(w, Math.round(y) + 0.5)
    }
    ctx.stroke()

    grain(ctx, w, h, 0.05)
  },
}
