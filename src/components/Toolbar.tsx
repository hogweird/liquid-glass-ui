import { useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { glassClass, useGlass } from './useGlass'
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
  const buttons = useRef<Record<string, HTMLButtonElement | null>>({})
  const [pill, setPill] = useState<{ x: number; w: number } | null>(null)
  const mode = useGlass(ref, { radius: 22, bevel: 14, frost: 0.55, refraction: 14, z: 5 })

  useLayoutEffect(() => {
    const b = buttons.current[value]
    if (b) setPill({ x: b.offsetLeft, w: b.offsetWidth })
  }, [value, items.length])

  return (
    <div ref={ref} className={glassClass(mode, 'toolbar ' + (className ?? ''))} role="tablist">
      {pill && (
        <div className="toolbar-pill" style={{ transform: `translateX(${pill.x}px)`, width: pill.w }} />
      )}
      {items.map((it) => (
        <button
          key={it.id}
          ref={(el) => {
            buttons.current[it.id] = el
          }}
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
