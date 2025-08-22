import { useRef, useState, type ReactNode } from 'react'
import { glassClass, useGlass } from './useGlass'
import { useGlassContext } from './GlassProvider'

export interface DockItem {
  id: string
  label: string
  icon: ReactNode
  color: string
}

const BASE = 52
const GAP = 10
const REACH = 150
const GROW = 0.6

// px = pointer x relative to the dock center. uses the resting layout so it doesn't feed back on itself
function scaleFor(i: number, n: number, px: number | null) {
  if (px === null) return 1
  const center = (i - (n - 1) / 2) * (BASE + GAP)
  const f = Math.max(0, 1 - Math.abs(px - center) / REACH)
  return 1 + GROW * f * f * (3 - 2 * f)
}

// const bounce = (el: HTMLElement) =>
//   el.animate([{ translate: '0 0' }, { translate: '0 -16px' }, { translate: '0 0' }], {
//     duration: 450,
//     iterations: 2,
//     easing: 'ease-out',
//   })

export function Dock({ items }: { items: DockItem[] }) {
  const ref = useRef<HTMLDivElement>(null)
  const [px, setPx] = useState<number | null>(null)
  const mode = useGlass(ref, { radius: 26, frost: 0.5, refraction: 18, z: 5 })
  const { reducedMotion } = useGlassContext()

  return (
    <div
      ref={ref}
      className={glassClass(mode, 'dock')}
      onPointerMove={(e) => {
        const r = ref.current!.getBoundingClientRect()
        setPx(e.clientX - (r.left + r.width / 2))
      }}
      onPointerLeave={() => setPx(null)}
    >
      {items.map((it, i) => {
        const size = BASE * scaleFor(i, items.length, reducedMotion ? null : px)
        return (
          <button
            key={it.id}
            className="dock-item"
            aria-label={it.label}
            data-label={it.label}
            style={{ background: it.color, width: size, height: size }}
          >
            {it.icon}
          </button>
        )
      })}
    </div>
  )
}
