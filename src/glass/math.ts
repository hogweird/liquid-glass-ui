export interface GlRect {
  x: number
  y: number
  w: number
  h: number
}

// dom rect (css px, top-left origin) -> gl rect (device px, bottom-left origin)
export function toGlRect(r: DOMRectReadOnly, dpr: number, canvasHeight: number): GlRect {
  return {
    x: r.left * dpr,
    y: canvasHeight - r.bottom * dpr,
    w: r.width * dpr,
    h: r.height * dpr,
  }
}

// same as sdRoundRect in glass.frag (keep in sync). p relative to center, b = half size
export function sdRoundRect(px: number, py: number, bx: number, by: number, r: number) {
  r = Math.min(r, bx, by)
  const qx = Math.abs(px) - bx + r
  const qy = Math.abs(py) - by + r
  return Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) + Math.min(Math.max(qx, qy), 0) - r
}
