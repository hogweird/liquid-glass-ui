import { describe, expect, it } from 'vitest'
import { sdRoundRect, toGlRect } from './math'

const rect = (left: number, top: number, width: number, height: number) =>
  ({ left, top, width, height, right: left + width, bottom: top + height }) as DOMRectReadOnly

describe('toGlRect', () => {
  it('flips y', () => {
    expect(toGlRect(rect(10, 20, 100, 50), 1, 600)).toEqual({ x: 10, y: 530, w: 100, h: 50 })
  })

  it('scales by dpr', () => {
    expect(toGlRect(rect(10, 20, 100, 50), 2, 1200)).toEqual({ x: 20, y: 1060, w: 200, h: 100 })
  })
})

describe('sdRoundRect', () => {
  it('negative inside, 0 on the edge, positive outside', () => {
    expect(sdRoundRect(0, 0, 50, 30, 10)).toBe(-30)
    expect(sdRoundRect(50, 0, 50, 30, 10)).toBeCloseTo(0)
    expect(sdRoundRect(60, 0, 50, 30, 10)).toBeCloseTo(10)
  })

  it('rounds the corners', () => {
    expect(sdRoundRect(50, 30, 50, 30, 10)).toBeCloseTo(Math.SQRT2 * 10 - 10)
  })

  it('clamps the radius to the short side', () => {
    expect(sdRoundRect(0, 30, 50, 30, 999)).toBeCloseTo(0)
  })
})
