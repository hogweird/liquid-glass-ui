import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react'
import { GlassRenderer } from '../glass/renderer'
import type { Backdrop } from '../backdrops/types'

const GlassContext = createContext<GlassRenderer | null>(null)

export function useRenderer() {
  return useContext(GlassContext)
}

export function GlassProvider({ backdrop, children }: { backdrop: Backdrop; children: ReactNode }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [renderer, setRenderer] = useState<GlassRenderer | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current!
    const gl = canvas.getContext('webgl2', { antialias: false })
    if (!gl) {
      // TODO css fallback
      console.warn('no webgl2')
      return
    }
    const r = new GlassRenderer(canvas, gl, backdrop)
    r.start()
    setRenderer(r)
    return () => {
      r.stop()
      setRenderer(null)
    }
  }, [])

  useEffect(() => {
    renderer?.setBackdrop(backdrop)
  }, [renderer, backdrop])

  return (
    <GlassContext.Provider value={renderer}>
      <canvas ref={canvasRef} className="glass-stage" />
      <div className="glass-root">{children}</div>
    </GlassContext.Provider>
  )
}
