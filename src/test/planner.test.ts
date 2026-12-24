import { describe, expect, it } from 'vitest'
import { findProduct, products } from '../data/products'
import { DOOR, layOut, PRESETS, readPlan, toKit, writePlan } from '../lib/planner'

const FT = 30.48
const everything = toKit(products.map((p) => p.slug))

describe('room planner', () => {
  it('never overlaps, leaves the room or blocks the door', () => {
    for (const [width, depth] of [[6, 6], [11, 10], [9, 14], [18, 18]] as const) {
      const { placed, missing } = layOut({ width, depth, kit: everything })
      const door = { slug: 'door', x: width * FT - DOOR.fromCorner - DOOR.size, y: depth * FT - DOOR.size, w: DOOR.size, h: DOOR.size }
      const all = [...placed, door]
      all.forEach((a, i) => {
        expect(a.x + a.w).toBeLessThanOrEqual(width * FT)
        expect(a.y + a.h).toBeLessThanOrEqual(depth * FT)
        for (const b of all.slice(i + 1)) {
          const apart = a.x + a.w <= b.x || b.x + b.w <= a.x || a.y + a.h <= b.y || b.y + b.h <= a.y
          expect(apart, `${a.slug} and ${b.slug} in ${width}x${depth}`).toBe(true)
        }
      })
      expect(placed.length + missing.length).toBe(products.filter((p) => p.floor).length)
    }
  })

  it('fits the strength preset in an ordinary bedroom, but not in a cupboard', () => {
    const kit = toKit(PRESETS.strength)
    expect(layOut({ width: 11, depth: 10, kit }).missing).toEqual([])
    expect(layOut({ width: 6, depth: 6, kit }).missing).not.toEqual([])
  })

  it('ignores things that need no floor', () => {
    expect(layOut({ width: 8, depth: 8, kit: toKit(['patti-flat-band']) })).toEqual({ placed: [], missing: [], used: 0 })
  })

  it('has presets made of real, available products', () => {
    for (const slug of Object.values(PRESETS).flat()) expect(findProduct(slug), slug).toBeDefined()
  })

  it('survives a trip through the address bar and repairs bad links', () => {
    const plan = { width: 9, depth: 12, kit: toKit(['madur-training-mat', 'dori-skipping-rope']) }
    expect(readPlan(writePlan(plan))).toEqual(plan)
    const repaired = readPlan(new URLSearchParams('room=99xabc&kit=nope:1,pathor-hex-dumbbells:20-kg,dori-skipping-rope:standard'))
    expect(repaired).toEqual({ width: 18, depth: 10, kit: [{ slug: 'dori-skipping-rope', variant: 'standard' }] })
  })
})
