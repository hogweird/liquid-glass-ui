import { expect, it } from 'vitest'
import { defaultPanel, resolveOptions } from './options'

it('keeps defaults for undefined props', () => {
  const o = resolveOptions({ radius: 40, frost: undefined })
  expect(o.radius).toBe(40)
  expect(o.frost).toBe(defaultPanel.frost)
})
