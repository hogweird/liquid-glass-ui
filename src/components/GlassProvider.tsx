import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react'
import { GlassRenderer } from '../glass/renderer'
import { runBackdrop2d } from '../glass/fallback'
import type { Backdrop } from '../backdrops/types'

export type GlassMode = 'webgl' | 'css'

interface GlassContextValue {
  renderer: GlassRenderer | null
  mode: GlassMode
}

const GlassContext = createContext<GlassContextValue>({ renderer: null, mode: 'css' })

export function useGlassContext() {
  return useContext(GlassContext)
}

const forceCss = () => new URLSearchParams(location.search).has('nogl')

export function GlassProvider({ backdrop, children }: { backdrop: Backdrop; children: ReactNode }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const backdropRef = useRef(backdrop)
  backdropRef.current = backdrop
  const [mode, setMode] = useState<GlassMode>(() => (forceCss() ? 'css' : 'webgl'))
  const [renderer, setRenderer] = useState<GlassRenderer | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current!
    if (mode === 'css') {
      return runBackdrop2d(canvas, () => backdropRef.current)
    }
    const gl = canvas.getContext('webgl2', { antialias: false })
    if (!gl) {
      console.warn('no webgl2, falling back to backdrop-filter')
      setMode('css')
      return
    }
    const r = new GlassRenderer(canvas, gl, backdropRef.current)
    r.start()
    setRenderer(r)
    return () => {
      r.stop()
      setRenderer(null)
    }
  }, [mode])

  useEffect(() => {
    renderer?.setBackdrop(backdrop)
  }, [renderer, backdrop])

  return (
    <GlassContext.Provider value={{ renderer, mode }}>
      {/* new element when the mode flips, a canvas can't go from webgl to 2d */}
      <canvas key={mode} ref={canvasRef} className="glass-stage" />
      <div className="glass-root">{children}</div>
    </GlassContext.Provider>
  )
}
