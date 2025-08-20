import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react'
import { GlassRenderer } from '../glass/renderer'
import { runBackdrop2d } from '../glass/fallback'
import type { Backdrop } from '../backdrops/types'
import { useReducedMotion } from './useReducedMotion'

export type GlassMode = 'webgl' | 'css'

interface GlassContextValue {
  renderer: GlassRenderer | null
  mode: GlassMode
  reducedMotion: boolean
}

const GlassContext = createContext<GlassContextValue>({
  renderer: null,
  mode: 'css',
  reducedMotion: false,
})

export function useGlassContext() {
  return useContext(GlassContext)
}

const forceCss = () => new URLSearchParams(location.search).has('nogl')

export function GlassProvider({ backdrop, children }: { backdrop: Backdrop; children: ReactNode }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const backdropRef = useRef(backdrop)
  backdropRef.current = backdrop
  const reducedMotion = useReducedMotion()
  const rmRef = useRef(reducedMotion)
  rmRef.current = reducedMotion
  const [mode, setMode] = useState<GlassMode>(() => (forceCss() ? 'css' : 'webgl'))
  const [renderer, setRenderer] = useState<GlassRenderer | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current!
    if (mode === 'css') {
      return runBackdrop2d(
        canvas,
        () => backdropRef.current,
        () => rmRef.current,
      )
    }
    const gl = canvas.getContext('webgl2', { antialias: false })
    if (!gl) {
      console.warn('no webgl2, falling back to backdrop-filter')
      setMode('css')
      return
    }
    // gpu reset / too many contexts -> black screen otherwise
    const onLost = (e: Event) => {
      e.preventDefault()
      console.warn('webgl context lost, switching to backdrop-filter')
      setMode('css')
    }
    canvas.addEventListener('webglcontextlost', onLost)
    const r = new GlassRenderer(canvas, gl, backdropRef.current)
    r.start()
    setRenderer(r)
    return () => {
      canvas.removeEventListener('webglcontextlost', onLost)
      r.stop()
      setRenderer(null)
    }
  }, [mode])

  useEffect(() => {
    renderer?.setBackdrop(backdrop)
  }, [renderer, backdrop])

  useEffect(() => {
    if (renderer) renderer.reducedMotion = reducedMotion
  }, [renderer, reducedMotion])

  return (
    <GlassContext.Provider value={{ renderer, mode, reducedMotion }}>
      {/* new element when the mode flips, a canvas can't go from webgl to 2d */}
      <canvas key={mode} ref={canvasRef} className="glass-stage" />
      <div className="glass-root">{children}</div>
    </GlassContext.Provider>
  )
}
