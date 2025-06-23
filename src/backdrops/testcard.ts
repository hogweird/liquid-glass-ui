import type { Backdrop } from './types'

// the very first backdrop, handy for checking that refraction goes the right way
export const testcard: Backdrop = {
  name: 'testcard',
  animated: false,
  draw(ctx, w, h) {
    const g = ctx.createLinearGradient(0, 0, w, h)
    g.addColorStop(0, '#ff5f9e')
    g.addColorStop(0.5, '#7a5cff')
    g.addColorStop(1, '#12c2e9')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, w, h)

    ctx.fillStyle = 'rgba(255,255,255,0.85)'
    ctx.beginPath()
    ctx.arc(w * 0.3, h * 0.35, Math.min(w, h) * 0.12, 0, Math.PI * 2)
    ctx.fill()
    ctx.fillStyle = '#1b1b2f'
    ctx.fillRect(w * 0.55, h * 0.5, w * 0.25, h * 0.08)
    ctx.font = `bold ${Math.round(h * 0.12)}px sans-serif`
    ctx.fillStyle = 'rgba(255,255,255,0.9)'
    ctx.fillText('glass', w * 0.12, h * 0.8)
  },
}
