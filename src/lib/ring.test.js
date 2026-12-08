import { describe, it, expect } from 'vitest'
import { ringRadius, ringIndex, ringProgress, facing } from './ring.js'

describe('ring', () => {
  it('is wide enough for neighbouring cards not to overlap', () => {
    expect(ringRadius(4, 200)).toBeCloseTo(100)
    expect(ringRadius(14, 260)).toBeGreaterThan(560)
  })
  it('maps scroll progress to the front card and back again', () => {
    expect(ringIndex(0, 14)).toBe(0)
    expect(ringIndex(1, 14)).toBe(13)
    expect(ringIndex(1.4, 14)).toBe(13)
    for (let i = 0; i < 14; i++) expect(ringIndex(ringProgress(i, 14), 14)).toBe(i)
  })
  it('tells how directly a card faces the viewer', () => {
    expect(facing(0)).toBe(1)
    expect(facing(360)).toBe(1)
    expect(facing(180)).toBe(0)
    expect(facing(-45)).toBeCloseTo(0.5)
    expect(facing(100)).toBe(0)
  })
})
