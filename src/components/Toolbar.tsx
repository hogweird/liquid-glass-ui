import { useRef, type ReactNode } from 'react'
import { useGlass } from './useGlass'
import './toolbar.css'

export interface ToolbarItem {
  id: string
  label: ReactNode
}

interface Props {
  items: ToolbarItem[]
  value: string
  onChange: (id: string) => void
  className?: string
}

export function Toolbar({ items, value, onChange, className }: Props) {
  const ref = useRef<HTMLDivElement>(null)
  useGlass(ref, { radius: 22, bevel: 14, frost: 0.55, refraction: 14, z: 5 })

  return (
    <div ref={ref} className={'glass toolbar ' + (className ?? '')} role="tablist">
      {items.map((it) => (
        <button
          key={it.id}
          role="tab"
          aria-selected={it.id === value}
          className={'toolbar-btn' + (it.id === value ? ' is-active' : '')}
          onClick={() => onChange(it.id)}
        >
          {it.label}
        </button>
      ))}
    </div>
  )
}
