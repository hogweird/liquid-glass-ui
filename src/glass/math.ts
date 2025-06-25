export interface GlRect {
  x: number
  y: number
  w: number
  h: number
}

// dom rect (top-left origin) -> gl rect (bottom-left origin)
export function toGlRect(r: DOMRectReadOnly, canvasHeight: number): GlRect {
  return { x: r.left, y: canvasHeight - r.bottom, w: r.width, h: r.height }
}
