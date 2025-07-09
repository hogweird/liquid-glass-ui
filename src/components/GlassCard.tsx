import { useRef, type HTMLAttributes } from 'react'
import type { PanelOptions } from '../glass/renderer'
import { glassClass, useGlass } from './useGlass'

type Props = HTMLAttributes<HTMLDivElement> & Partial<PanelOptions>

export function GlassCard({
  radius = 24,
  bevel,
  refraction,
  aberration,
  frost,
  z,
  className,
  style,
  children,
  ...rest
}: Props) {
  const ref = useRef<HTMLDivElement>(null)
  const mode = useGlass(ref, { radius, bevel, refraction, aberration, frost, z })
  return (
    <div
      ref={ref}
      className={glassClass(mode, className)}
      style={{ borderRadius: radius, ...style }}
      {...rest}
    >
      {children}
    </div>
  )
}
