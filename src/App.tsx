import { useEffect, useRef } from 'react'

export function App() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current!
    const gl = canvas.getContext('webgl2')
    if (!gl) {
      console.warn('no webgl2')
      return
    }
    canvas.width = innerWidth * devicePixelRatio
    canvas.height = innerHeight * devicePixelRatio
    gl.viewport(0, 0, canvas.width, canvas.height)
    gl.clearColor(0.35, 0.2, 0.6, 1)
    gl.clear(gl.COLOR_BUFFER_BIT)
  }, [])

  return <canvas ref={canvasRef} className="stage" />
}
