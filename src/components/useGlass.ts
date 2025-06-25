import { useEffect, useRef, type RefObject } from 'react'
import { resolveOptions, type PanelOptions } from '../glass/renderer'
import { useRenderer } from './GlassProvider'

export function useGlass(ref: RefObject<HTMLElement | null>, opts: Partial<PanelOptions>) {
  const renderer = useRenderer()
  // latest props without re-registering every render
  const optsRef = useRef(opts)
  optsRef.current = opts

  useEffect(() => {
    const el = ref.current
    if (!renderer || !el) return
    return renderer.add(el, () => resolveOptions(optsRef.current))
  }, [renderer, ref])
}
