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
