import { createProgram, createTarget, createTexture, deleteTarget, getUniforms, type Target } from './gl'
import { toGlRect } from './math'
import type { Backdrop } from '../backdrops/types'
import fullscreenVert from './shaders/fullscreen.vert?raw'
import backdropFrag from './shaders/backdrop.frag?raw'
import panelVert from './shaders/panel.vert?raw'
import glassFrag from './shaders/glass.frag?raw'
import blurFrag from './shaders/blur.frag?raw'

const BLUR_SPREAD = 1.25
const BLUR_PASSES = 3

export interface PanelOptions {
  radius: number
  bevel: number
  refraction: number
  aberration: number
  frost: number
  z: number
}

export const defaultPanel: PanelOptions = {
  radius: 24,
  bevel: 20,
  refraction: 24,
  aberration: 0.12,
  frost: 0.6,
  z: 0,
}

export function resolveOptions(opts: Partial<PanelOptions>): PanelOptions {
  const out = { ...defaultPanel }
  for (const k of Object.keys(opts) as (keyof PanelOptions)[]) {
    const v = opts[k]
    if (v !== undefined) out[k] = v
  }
  return out
}

interface Panel {
  el: HTMLElement
  opts: () => PanelOptions
  // jelly
  cx?: number
  cy?: number
  vx: number
  vy: number
}

export class GlassRenderer {
  private backdropProg: WebGLProgram
  private backdropU: Record<string, WebGLUniformLocation>
  private glassProg: WebGLProgram
  private glassU: Record<string, WebGLUniformLocation>
  private blurProg: WebGLProgram
  private blurU: Record<string, WebGLUniformLocation>
  private tex: WebGLTexture
  private targets: Target[] = []
  private bd = document.createElement('canvas')
  private ctx = this.bd.getContext('2d')!
  private panels = new Set<Panel>()
  private pointer = { x: innerWidth / 2, y: innerHeight / 3 }
  private light = { ...this.pointer }
  private raf = 0
  private dirty = true
  private backdrop: Backdrop
  reducedMotion = false

  constructor(
    private canvas: HTMLCanvasElement,
    private gl: WebGL2RenderingContext,
    backdrop: Backdrop,
  ) {
    this.backdrop = backdrop
    this.backdropProg = createProgram(gl, fullscreenVert, backdropFrag)
    this.backdropU = getUniforms(gl, this.backdropProg)
    this.glassProg = createProgram(gl, panelVert, glassFrag)
    this.glassU = getUniforms(gl, this.glassProg)
    this.blurProg = createProgram(gl, fullscreenVert, blurFrag)
    this.blurU = getUniforms(gl, this.blurProg)
    this.tex = createTexture(gl)
  }

  setBackdrop(b: Backdrop) {
    this.backdrop = b
    this.dirty = true
  }

  add(el: HTMLElement, opts: () => PanelOptions) {
    const p: Panel = { el, opts, vx: 0, vy: 0 }
    this.panels.add(p)
    return () => {
      this.panels.delete(p)
    }
  }

  start() {
    addEventListener('pointermove', this.onMove)
    this.raf = requestAnimationFrame(this.frame)
  }

  stop() {
    cancelAnimationFrame(this.raf)
    removeEventListener('pointermove', this.onMove)
  }

  private onMove = (e: PointerEvent) => {
    this.pointer.x = e.clientX
    this.pointer.y = e.clientY
  }

  private resize() {
    const { canvas } = this
    const dpr = devicePixelRatio
    const w = Math.round(innerWidth * dpr)
    const h = Math.round(innerHeight * dpr)
    if (canvas.width === w && canvas.height === h) return
    canvas.width = w
    canvas.height = h
    // backdrop at half css res, it's all soft anyway
    this.bd.width = Math.ceil(innerWidth / 2)
    this.bd.height = Math.ceil(innerHeight / 2)
    // blur buffers at quarter css res
    for (const t of this.targets) deleteTarget(this.gl, t)
    const bw = Math.ceil(this.bd.width / 2)
    const bh = Math.ceil(this.bd.height / 2)
    this.targets = [createTarget(this.gl, bw, bh), createTarget(this.gl, bw, bh)]
    this.dirty = true
  }

  // separable gaussian, ping-pong between the two targets, ends up in targets[1]
  private blur() {
    const { gl } = this
    const [a, b] = this.targets
    gl.useProgram(this.blurProg)
    gl.disable(gl.BLEND)
    gl.viewport(0, 0, a.w, a.h)
    gl.activeTexture(gl.TEXTURE0)
    gl.uniform1i(this.blurU.uTex, 0)
    const pass = (src: WebGLTexture, dst: Target, dx: number, dy: number) => {
      gl.bindFramebuffer(gl.FRAMEBUFFER, dst.fbo)
      gl.bindTexture(gl.TEXTURE_2D, src)
      gl.uniform2f(this.blurU.uDir, dx / dst.w, dy / dst.h)
      gl.drawArrays(gl.TRIANGLES, 0, 3)
    }
    let src = this.tex
    for (let i = 1; i <= BLUR_PASSES; i++) {
      pass(src, a, BLUR_SPREAD * i, 0)
      pass(a.tex, b, 0, BLUR_SPREAD * i)
      src = b.tex
    }
    gl.bindFramebuffer(gl.FRAMEBUFFER, null)
  }

  private frame = (now: number) => {
    const { gl, canvas } = this
    this.resize()

    if (this.dirty || (this.backdrop.animated && !this.reducedMotion)) {
      this.backdrop.draw(this.ctx, this.bd.width, this.bd.height, now / 1000)
      gl.bindTexture(gl.TEXTURE_2D, this.tex)
      // canvas rows go top-down, gl wants bottom-up
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true)
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, this.bd)
      this.blur()
      this.dirty = false
    }

    gl.viewport(0, 0, canvas.width, canvas.height)
    gl.disable(gl.BLEND)
    gl.activeTexture(gl.TEXTURE1)
    gl.bindTexture(gl.TEXTURE_2D, this.targets[1].tex)
    gl.activeTexture(gl.TEXTURE0)
    gl.bindTexture(gl.TEXTURE_2D, this.tex)
    gl.useProgram(this.backdropProg)
    gl.uniform1i(this.backdropU.uBackdrop, 0)
    gl.drawArrays(gl.TRIANGLES, 0, 3)

    const dpr = devicePixelRatio
    if (this.reducedMotion) {
      // parked up top-left, a light swimming after the cursor is motion too
      this.light.x = innerWidth * 0.2
      this.light.y = -innerHeight * 0.1
    } else {
      this.light.x += (this.pointer.x - this.light.x) * 0.12
      this.light.y += (this.pointer.y - this.light.y) * 0.12
    }

    const u = this.glassU
    gl.useProgram(this.glassProg)
    gl.enable(gl.BLEND)
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA)
    gl.uniform1i(u.uBackdrop, 0)
    gl.uniform1i(u.uBlurred, 1)
    gl.uniform2f(u.uResolution, canvas.width, canvas.height)
    gl.uniform2f(u.uPointer, this.light.x * dpr, canvas.height - this.light.y * dpr)
    gl.uniform1f(u.uDpr, dpr)

    const list = [...this.panels].map((p) => ({ p, o: p.opts() }))
    list.sort((a, b) => a.o.z - b.o.z)
    for (const { p, o } of list) {
      const r = p.el.getBoundingClientRect()
      if (r.width === 0 || r.height === 0) continue
      const g = toGlRect(r, dpr, canvas.height)
      const cx = g.x + g.w / 2
      const cy = g.y + g.h / 2
      p.vx = p.vx * 0.85 + (cx - (p.cx ?? cx)) * 0.5
      p.vy = p.vy * 0.85 + (cy - (p.cy ?? cy)) * 0.5
      p.cx = cx
      p.cy = cy
      gl.uniform2f(u.uVel, p.vx, p.vy)
      gl.uniform4f(u.uRect, g.x, g.y, g.w, g.h)
      gl.uniform1f(u.uRadius, o.radius * dpr)
      gl.uniform1f(u.uBevel, o.bevel * dpr)
      gl.uniform1f(u.uRefraction, o.refraction * dpr)
      gl.uniform1f(u.uAberration, o.aberration)
      gl.uniform1f(u.uFrost, o.frost)
      gl.drawArrays(gl.TRIANGLES, 0, 6)
    }

    this.raf = requestAnimationFrame(this.frame)
  }
}
