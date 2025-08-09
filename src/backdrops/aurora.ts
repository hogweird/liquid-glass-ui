import type { Backdrop } from './types'
import { grain, mulberry32, noise2 } from './noise'

const rnd = mulberry32(42)
const STARS = Array.from({ length: 160 }, () => ({
  x: rnd(),
  y: rnd() * 0.7,
  r: 0.4 + rnd() * 0.9,
  p: rnd() * Math.PI * 2,
}))

const RIBBONS = [
  { y: 0.42, amp: 0.12, len: 0.35, c: '#3dffb0', seed: 1 },
  { y: 0.32, amp: 0.1, len: 0.28, c: '#3dc8ff', seed: 7 },
  { y: 0.5, amp: 0.08, len: 0.22, c: '#b06bff', seed: 13 },
]

export const aurora: Backdrop = {
  name: 'aurora',
  animated: true,
  draw(ctx, w, h, t) {
    const sky = ctx.createLinearGradient(0, 0, 0, h)
    sky.addColorStop(0, '#030716')
    sky.addColorStop(0.6, '#0b1a3a')
    sky.addColorStop(1, '#123a4a')
    ctx.fillStyle = sky
    ctx.fillRect(0, 0, w, h)

    for (const s of STARS) {
      const a = 0.5 + 0.5 * Math.sin(t * 1.5 + s.p)
      ctx.fillStyle = `rgba(255,255,255,${(0.3 + 0.6 * a).toFixed(2)})`
      ctx.fillRect(s.x * w, s.y * h, s.r, s.r)
    }

    // curtains: thin columns hanging from a noisy curve, fading upwards
    ctx.globalCompositeOperation = 'lighter'
    const step = 3
    for (const r of RIBBONS) {
      const len = r.len * h
      const g = ctx.createLinearGradient(0, -len, 0, 0)
      g.addColorStop(0, 'transparent')
      g.addColorStop(0.8, r.c + '55')
      g.addColorStop(1, r.c + 'aa')
      ctx.fillStyle = g
      for (let x = 0; x < w; x += step) {
        const y = h * (r.y + r.amp * (noise2(x * 0.006 + t * 0.08, r.seed) - 0.5) * 2)
        ctx.globalAlpha = 0.4 + 0.6 * noise2(x * 0.02 - t * 0.3, r.seed + 3)
        ctx.setTransform(1, 0, 0, 1, x, y)
        ctx.fillRect(0, -len, step, len + 2)
      }
      ctx.setTransform(1, 0, 0, 1, 0, 0)
      ctx.globalAlpha = 1
    }
    ctx.globalCompositeOperation = 'source-over'

    // ridges, crisp edges for the glass to bend. far one a bit lighter
    ridge(ctx, w, h, '#0a1428', 0.7, 50)
    ridge(ctx, w, h, '#02040c', 0.78, 99)

    grain(ctx, w, h, 0.05)
  },
}

function ridge(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  color: string,
  base: number,
  seed: number,
) {
  ctx.fillStyle = color
  ctx.beginPath()
  ctx.moveTo(0, h)
  for (let x = 0; x <= w + 4; x += 4) {
    ctx.lineTo(x, h * (base + 0.08 * noise2(x * 0.008, seed) + 0.03 * noise2(x * 0.04, seed - 1)))
  }
  ctx.lineTo(w, h)
  ctx.fill()
}
