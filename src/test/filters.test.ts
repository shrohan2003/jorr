import { existsSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { heaviest, products } from '../data/products'
import { applyFilters, readFilters, writeFilters } from '../lib/filters'

const run = (query: string) => applyFilters(products, readFilters(new URLSearchParams(query)))

describe('filters', () => {
  it('narrows the list with every muscle added', () => {
    const back = run('muscle=back')
    const both = run('muscle=back,legs')
    expect(both.length).toBeLessThan(back.length)
    expect(both.every((p) => p.muscles.includes('back') && p.muscles.includes('legs'))).toBe(true)
  })

  it('combines goal, price, weight and stock', () => {
    const found = run('goal=strength&max=5000&carry=1&stock=1')
    expect(found.map((p) => p.slug)).toContain('pyach-spinlock-dumbbell')
    expect(found.map((p) => p.slug)).not.toContain('chaka-flip-tyre')
  })

  it('searches names, meanings and options', () => {
    expect(run('q=coconut').map((p) => p.name)).toEqual(['Daab'])
    expect(run('q=dumbbell+7.5').map((p) => p.name)).toEqual(['Pathor'])
    expect(run('q=treadmill')).toEqual([])
  })

  it('sorts by weight', () => {
    const kgs = run('sort=heavy').map(heaviest)
    expect(kgs).toEqual([...kgs].sort((a, b) => b - a))
  })

  it('ignores unknown values and keeps known ones in the address bar', () => {
    expect(run('goal=flying&muscle=wings&sort=random')).toHaveLength(products.length)
    const f = readFilters(new URLSearchParams('q=rope&goal=boxing&muscle=legs,core&max=2500&carry=1&stock=1&sort=light'))
    expect(readFilters(writeFilters(f))).toEqual(f)
  })
})

describe('catalogue', () => {
  it('has unique option ids and photos on disk', () => {
    for (const p of products) {
      expect(new Set(p.variants.map((v) => v.id)).size, p.slug).toBe(p.variants.length)
      for (const photo of [...p.photos, ...p.variants.flatMap((v) => v.photos ?? [])])
        for (const w of [420, 840, 1100]) expect(existsSync(`public/photos/${photo}-${w}.avif`), photo).toBe(true)
    }
  })
})
