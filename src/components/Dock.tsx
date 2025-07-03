import { useRef, type ReactNode } from 'react'
import { useGlass } from './useGlass'

export interface DockItem {
  id: string
  label: string
  icon: ReactNode
  color: string
}

export function Dock({ items }: { items: DockItem[] }) {
  const ref = useRef<HTMLDivElement>(null)
  useGlass(ref, { radius: 26, frost: 0.5, refraction: 18, z: 5 })

  return (
    <div ref={ref} className="glass dock">
      {items.map((it) => (
        <button key={it.id} className="dock-item" title={it.label} style={{ background: it.color }}>
          {it.icon}
        </button>
      ))}
    </div>
  )
}
