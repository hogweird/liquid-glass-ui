import { useEffect, useRef } from 'react'
import { createProgram, createTexture, getUniforms } from './gl/gl'
import { drawBackdrop } from './gl/backdrop'
import fullscreenVert from './gl/shaders/fullscreen.vert?raw'
import backdropFrag from './gl/shaders/backdrop.frag?raw'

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
    const tex = createTexture(gl)

    let raf = 0
    const frame = () => {
      const w = innerWidth
      const h = innerHeight
      if (canvas.width !== w * devicePixelRatio) {
        canvas.width = w * devicePixelRatio
        canvas.height = h * devicePixelRatio
        bd.width = w
        bd.height = h
      }
      drawBackdrop(ctx, bd.width, bd.height)

      gl.bindTexture(gl.TEXTURE_2D, tex)
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, bd)

      gl.viewport(0, 0, canvas.width, canvas.height)
      gl.useProgram(prog)
      gl.uniform1i(u.uBackdrop, 0)
      gl.drawArrays(gl.TRIANGLES, 0, 3)
      raf = requestAnimationFrame(frame)
    }
    raf = requestAnimationFrame(frame)
    return () => cancelAnimationFrame(raf)
  }, [])

  return <canvas ref={canvasRef} className="stage" />
}
