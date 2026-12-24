import { describe, expect, it } from 'vitest'
import { addLine, deliveryCost, loadBar, parseBag, setQty, totals, weigh, type BagLine } from '../lib/bag'

const dumbbells: BagLine = { slug: 'pathor-hex-dumbbells', variant: '10-kg', qty: 1 }
const rope: BagLine = { slug: 'dori-skipping-rope', variant: 'standard', qty: 1 }
const mat: BagLine = { slug: 'madur-training-mat', variant: 'teal', qty: 1 }
const blocks: BagLine = { slug: 'it-yoga-blocks', variant: 'lilac', qty: 1 }

describe('bag', () => {
  it('stacks the same option and keeps different options apart', () => {
    expect(addLine(addLine([], dumbbells), dumbbells)).toEqual([{ ...dumbbells, qty: 2 }])
    expect(addLine(addLine([], dumbbells), { ...dumbbells, variant: '5-kg' })).toHaveLength(2)
  })

  it('stops at the stock and refuses sold-out options', () => {
    const lastOne = { slug: 'hati-studio-dumbbells', variant: '35-kg', qty: 3 }
    expect(addLine([], lastOne)[0]!.qty).toBe(1)
    expect(addLine([], { ...dumbbells, variant: '20-kg' })).toEqual([])
  })

  it('changes and removes quantities', () => {
    expect(setQty([rope], rope, 3)[0]!.qty).toBe(3)
    expect(setQty([rope], rope, 0)).toEqual([])
  })

  it('weighs what is inside', () => {
    expect(weigh([{ ...dumbbells, qty: 2 }, rope])).toBe(40.3)
  })

  it('takes 5% off four different things and 10% off six, not four of the same', () => {
    expect(totals([{ ...rope, qty: 4 }]).rate).toBe(0)
    const four = totals([dumbbells, rope, mat, blocks])
    expect(four).toMatchObject({ subtotal: 8140, rate: 0.05, discount: 407, next: { more: 2, off: 0.1 } })
    const six = [dumbbells, rope, mat, blocks, { slug: 'patti-flat-band', variant: '2-m', qty: 1 }, { slug: 'rabar-strong-band', variant: 'medium', qty: 1 }]
    expect(totals(six)).toMatchObject({ rate: 0.1, next: undefined })
  })

  it('survives damaged saved data', () => {
    expect(parseBag({})).toEqual([])
    expect(parseBag([null, 4, { slug: 'gone', variant: 'x', qty: 1 }, { ...rope, qty: 1.5 }, rope])).toEqual([rope])
  })
})

describe('delivery by weight', () => {
  it('has a base price, then counts every started kilogram', () => {
    expect(deliveryCost(0, 'dhaka')).toBe(0)
    expect(deliveryCost(10, 'dhaka')).toBe(100)
    expect(deliveryCost(10.1, 'dhaka')).toBe(108)
    expect(deliveryCost(90, 'outside')).toBe(180 + 80 * 15)
  })
})

describe('barbell', () => {
  it('loads half the weight on each side, biggest plates first', () => {
    expect(loadBar(0)).toEqual([])
    expect(loadBar(0.3)).toEqual([1.25])
    expect(loadBar(40)).toEqual([20])
    expect(loadBar(95)).toEqual([25, 20, 2.5])
  })
})
