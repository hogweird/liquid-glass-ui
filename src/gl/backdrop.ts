// backdrop is just a 2d canvas for now, gets uploaded as a texture every frame
export function drawBackdrop(ctx: CanvasRenderingContext2D, w: number, h: number) {
  const g = ctx.createLinearGradient(0, 0, w, h)
  g.addColorStop(0, '#ff5f9e')
  g.addColorStop(0.5, '#7a5cff')
  g.addColorStop(1, '#12c2e9')
  ctx.fillStyle = g
  ctx.fillRect(0, 0, w, h)

  // some shapes so there is something to refract later
  ctx.fillStyle = 'rgba(255,255,255,0.85)'
  ctx.beginPath()
  ctx.arc(w * 0.3, h * 0.35, Math.min(w, h) * 0.12, 0, Math.PI * 2)
  ctx.fill()
  ctx.fillStyle = '#1b1b2f'
  ctx.fillRect(w * 0.55, h * 0.5, w * 0.25, h * 0.08)
  ctx.font = `bold ${Math.round(h * 0.12)}px sans-serif`
  ctx.fillStyle = 'rgba(255,255,255,0.9)'
  ctx.fillText('glass', w * 0.12, h * 0.8)
}
