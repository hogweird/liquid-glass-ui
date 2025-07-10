import type { Backdrop } from '../backdrops/types'

// css mode: no webgl, paint the backdrop into a plain 2d canvas and let backdrop-filter do the rest
export function runBackdrop2d(canvas: HTMLCanvasElement, get: () => Backdrop, still: () => boolean) {
  const ctx = canvas.getContext('2d')!
  let raf = 0
  let last: Backdrop | null = null

  const frame = (now: number) => {
    const w = Math.ceil(innerWidth / 2)
    const h = Math.ceil(innerHeight / 2)
    let dirty = false
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w
      canvas.height = h
      dirty = true
    }
    const b = get()
    if (b !== last || (b.animated && !still()) || dirty) {
      b.draw(ctx, w, h, now / 1000)
      last = b
    }
    raf = requestAnimationFrame(frame)
  }
  raf = requestAnimationFrame(frame)
  return () => cancelAnimationFrame(raf)
}
