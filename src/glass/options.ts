export interface PanelOptions {
  radius: number
  bevel: number
  refraction: number
  aberration: number
  frost: number
  z: number
  // dims everything below this panel (modals)
  scrim: number
}

export const defaultPanel: PanelOptions = {
  radius: 24,
  bevel: 20,
  refraction: 24,
  aberration: 0.12,
  frost: 0.6,
  z: 0,
  scrim: 0,
}

// skips undefined, otherwise <GlassCard frost={undefined}> wipes the default
export function resolveOptions(opts: Partial<PanelOptions>): PanelOptions {
  const out = { ...defaultPanel }
  for (const k of Object.keys(opts) as (keyof PanelOptions)[]) {
    const v = opts[k]
    if (v !== undefined) out[k] = v
  }
  return out
}
