export interface Backdrop {
  name: string
  animated: boolean
  draw(ctx: CanvasRenderingContext2D, w: number, h: number, t: number): void
}
