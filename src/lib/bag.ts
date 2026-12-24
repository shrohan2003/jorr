import { findProduct, findVariant, type Product } from '../data/products'
import { createPersisted } from './persisted'

export interface BagLine {
  slug: string
  variant: string
  qty: number
}
type Item = Omit<BagLine, 'qty'>

const MAX_PER_LINE = 4
/** The more different things you take, the more comes off the total. */
export const BUNDLES = [{ items: 6, off: 0.1 }, { items: 4, off: 0.05 }] as const
/** Couriers charge by weight: a base price for the first 10 kg, then per extra kilogram. */
export const DELIVERY = { dhaka: { base: 100, perKg: 8 }, outside: { base: 180, perKg: 15 } } as const
export type Zone = keyof typeof DELIVERY
const INCLUDED_KG = 10
export const TWO_PERSON_KG = 40

const same = (a: Item, b: Item) => a.slug === b.slug && a.variant === b.variant
const variantOf = (item: Item) => findVariant(findProduct(item.slug), item.variant)

export const maxQty = (item: Item) => Math.min(MAX_PER_LINE, variantOf(item)?.stock ?? 0)

export function addLine(lines: BagLine[], line: BagLine): BagLine[] {
  const limit = maxQty(line)
  if (limit === 0) return lines
  const existing = lines.find((l) => same(l, line))
  if (!existing) return [...lines, { ...line, qty: Math.min(line.qty, limit) }]
  return lines.map((l) => (l === existing ? { ...l, qty: Math.min(l.qty + line.qty, limit) } : l))
}

export function setQty(lines: BagLine[], item: Item, qty: number): BagLine[] {
  if (qty < 1) return lines.filter((l) => !same(l, item))
  return lines.map((l) => (same(l, item) ? { ...l, qty: Math.min(qty, maxQty(l)) } : l))
}

export const countItems = (lines: BagLine[]) => lines.reduce((sum, l) => sum + l.qty, 0)
const round = (kg: number) => Math.round(kg * 10) / 10
export const weigh = (lines: BagLine[]) => round(lines.reduce((sum, l) => sum + (variantOf(l)?.kg ?? 0) * l.qty, 0))

export function deliveryCost(kg: number, zone: Zone): number {
  if (kg <= 0) return 0
  const { base, perKg } = DELIVERY[zone]
  return base + Math.ceil(Math.max(0, kg - INCLUDED_KG)) * perKg
}

export function totals(lines: BagLine[], zone: Zone = 'dhaka') {
  const subtotal = lines.reduce((sum, l) => sum + (variantOf(l)?.price ?? 0) * l.qty, 0)
  const different = new Set(lines.map((l) => l.slug)).size
  const rate = BUNDLES.find((b) => different >= b.items)?.off ?? 0
  const next = BUNDLES.findLast((b) => different < b.items)
  const discount = Math.round(subtotal * rate)
  const kg = weigh(lines)
  const delivery = deliveryCost(kg, zone)
  return {
    subtotal, rate, discount, kg, delivery, total: subtotal - discount + delivery,
    /** The next bundle step, if there is one: how many more different things, and what they earn. */
    next: next && { more: next.items - different, off: next.off },
  }
}

const PLATES = [25, 20, 15, 10, 5, 2.5, 1.25] as const
/** Plates for one side of a barbell that together come closest to half of `kg`. */
export function loadBar(kg: number): number[] {
  const plates: number[] = []
  let left = kg / 2
  for (const plate of PLATES) {
    while (left >= plate) {
      plates.push(plate)
      left -= plate
    }
  }
  // Even a skipping rope puts something on the bar.
  return plates.length || kg <= 0 ? plates : [1.25]
}

/** Drops anything that no longer exists or sold out, and trims quantities. */
export function parseBag(saved: unknown): BagLine[] {
  if (!Array.isArray(saved)) return []
  return saved.reduce<BagLine[]>((lines, raw) => {
    const { slug, variant, qty } = (raw ?? {}) as Partial<BagLine>
    if (typeof slug !== 'string' || typeof variant !== 'string') return lines
    return Number.isInteger(qty) && qty! > 0 ? addLine(lines, { slug, variant, qty: qty! }) : lines
  }, [])
}

const parseSaved = (saved: unknown): string[] =>
  Array.isArray(saved) ? saved.filter((s): s is string => typeof s === 'string' && !!findProduct(s)) : []

export const bag = createPersisted<BagLine[]>('jorr.bag', [], parseBag)
export const wishlist = createPersisted<string[]>('jorr.wishlist', [], parseSaved)

export function toggleWish(product: Product) {
  const saved = wishlist.get()
  wishlist.set(saved.includes(product.slug) ? saved.filter((s) => s !== product.slug) : [product.slug, ...saved])
}
