import { useEffect, useRef } from 'react'
import { createProgram, createTexture, getUniforms } from './gl/gl'
import { blobs } from './backdrops/blobs'
import fullscreenVert from './gl/shaders/fullscreen.vert?raw'
import backdropFrag from './gl/shaders/backdrop.frag?raw'
import panelVert from './gl/shaders/panel.vert?raw'
import liquidFrag from './gl/shaders/liquid.frag?raw'

export function App() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current!
    const gl = canvas.getContext('webgl2')
    if (!gl) {
      console.warn('no webgl2')
      return
    }

    const bd = document.createElement('canvas')
    const ctx = bd.getContext('2d')!
    const prog = createProgram(gl, fullscreenVert, backdropFrag)
    const u = getUniforms(gl, prog)
    const glass = createProgram(gl, panelVert, liquidFrag)
    const gu = getUniforms(gl, glass)
    const tex = createTexture(gl)

    const pointer = { x: innerWidth / 2, y: innerHeight / 3 }
    const smooth = { ...pointer }
    const onMove = (e: PointerEvent) => {
      pointer.x = e.clientX
      pointer.y = e.clientY
    }
    addEventListener('pointermove', onMove)

    let raf = 0
    const frame = () => {
      const w = innerWidth
      const h = innerHeight
      if (canvas.width !== w * devicePixelRatio) {
        canvas.width = w * devicePixelRatio
        canvas.height = h * devicePixelRatio
        // backdrop at half res, it's all soft anyway
        bd.width = Math.ceil(w / 2)
        bd.height = Math.ceil(h / 2)
      }
      blobs.draw(ctx, bd.width, bd.height, performance.now() / 1000)

      gl.bindTexture(gl.TEXTURE_2D, tex)
      // canvas rows go top-down, gl wants bottom-up. everything was upside down
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true)
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, bd)

      gl.viewport(0, 0, canvas.width, canvas.height)
      gl.useProgram(prog)
      gl.uniform1i(u.uBackdrop, 0)
      gl.disable(gl.BLEND)
      gl.drawArrays(gl.TRIANGLES, 0, 3)

      // one test panel in the middle
      const dpr = devicePixelRatio
      const pw = 420 * dpr
      const ph = 260 * dpr
      gl.useProgram(glass)
      gl.enable(gl.BLEND)
      gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA)
      gl.uniform2f(gu.uResolution, canvas.width, canvas.height)
      gl.uniform4f(gu.uRect, (canvas.width - pw) / 2, (canvas.height - ph) / 2, pw, ph)
      gl.uniform1f(gu.uRadius, 40 * dpr)
      gl.uniform1f(gu.uBevel, 28 * dpr)
      gl.uniform1f(gu.uRefraction, 40 * dpr)
      gl.uniform1f(gu.uAberration, 0.15)
      gl.uniform1f(gu.uFrost, 0.7)
      gl.uniform1f(gu.uBlur, 4 * dpr)
      gl.uniform1i(gu.uBackdrop, 0)
      smooth.x += (pointer.x - smooth.x) * 0.12
      smooth.y += (pointer.y - smooth.y) * 0.12
      gl.uniform2f(gu.uPointer, smooth.x * dpr, canvas.height - smooth.y * dpr)
      gl.uniform1f(gu.uDpr, dpr)
      gl.drawArrays(gl.TRIANGLES, 0, 6)
      raf = requestAnimationFrame(frame)
    }
    raf = requestAnimationFrame(frame)
    return () => {
      cancelAnimationFrame(raf)
      removeEventListener('pointermove', onMove)
    }
  }, [])

  return <canvas ref={canvasRef} className="stage" />
}
