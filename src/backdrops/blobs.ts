import type { Backdrop } from './types'
import { grain } from './noise'

const BLOBS = [
  { color: '#ff3d7fcc', r: 0.42, ax: 0.25, ay: 0.3, fx: 0.11, fy: 0.07, p: 0 },
  { color: '#ff9e3dbb', r: 0.35, ax: 0.3, ay: 0.25, fx: 0.08, fy: 0.13, p: 1.7 },
  { color: '#6a3dffdd', r: 0.5, ax: 0.2, ay: 0.35, fx: 0.05, fy: 0.09, p: 3.1 },
  { color: '#18d6c0aa', r: 0.3, ax: 0.35, ay: 0.2, fx: 0.13, fy: 0.06, p: 4.4 },
]

export const blobs: Backdrop = {
  name: 'blobs',
  animated: true,
  draw(ctx, w, h, t) {
    ctx.fillStyle = '#140a24'
    ctx.fillRect(0, 0, w, h)
    const m = Math.max(w, h)

    ctx.globalCompositeOperation = 'lighter'
    for (const b of BLOBS) {
      const x = w * (0.5 + b.ax * Math.sin(t * b.fx * 6 + b.p))
      const y = h * (0.5 + b.ay * Math.cos(t * b.fy * 6 + b.p * 1.3))
      const g = ctx.createRadialGradient(x, y, 0, x, y, b.r * m)
      g.addColorStop(0, b.color)
      g.addColorStop(1, 'transparent')
      ctx.fillStyle = g
      ctx.fillRect(0, 0, w, h)
    }
    ctx.globalCompositeOperation = 'source-over'

    // crisp rings, otherwise the refraction has nothing to bend
    ctx.strokeStyle = 'rgba(255,255,255,0.5)'
    ctx.lineWidth = Math.max(1, m * 0.002)
    for (let i = 0; i < 5; i++) {
      const r = m * (0.08 + i * 0.07) * (1 + 0.04 * Math.sin(t * 0.7 + i))
      ctx.beginPath()
      ctx.arc(w * 0.62, h * 0.45, r, 0, Math.PI * 2)
      ctx.stroke()
    }

    grain(ctx, w, h, 0.12)
  },
}
