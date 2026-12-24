import { findProduct, findVariant, firstInStock, type Goal } from '../data/products'
import type { BagLine } from './bag'

const CM_PER_FOOT = 30.48
export const ROOM = { min: 6, max: 18 } as const

export interface Plan {
  /** Room size in feet, the way flats are measured in Bangladesh. */
  width: number
  depth: number
  kit: { slug: string; variant: string }[]
}

export interface Placed {
  slug: string
  /** Position and size in centimetres, measured from the back left corner. */
  x: number
  y: number
  w: number
  h: number
}

export const PRESETS: Record<Goal, string[]> = {
  strength: ['shiri-adjustable-bench', 'pathor-hex-dumbbells', 'dheu-curl-bar', 'rabar-strong-band'],
  conditioning: ['dori-skipping-rope', 'lomfo-jump-box', 'kodbel-slam-ball', 'madur-training-mat'],
  boxing: ['ghushi-boxing-gloves', 'thappor-focus-mitts', 'lathi-kick-shield', 'dori-skipping-rope'],
  mobility: ['madur-training-mat', 'beron-foam-roller', 'it-yoga-blocks', 'patti-flat-band'],
}

export const toKit = (slugs: string[]): Plan['kit'] =>
  slugs.flatMap((slug) => {
    const product = findProduct(slug)
    return product ? [{ slug, variant: firstInStock(product).id }] : []
  })

const GAP = 10
/** Kept free so the door can open. RoomPlan draws the same square. */
export const DOOR = { size: 76, fromCorner: 16 } as const

type Rect = Omit<Placed, 'slug'>
const overlaps = (a: Rect, b: Rect) => a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h

/**
 * Places training areas largest first. Each one goes to the free corner nearest
 * the back wall, and is turned sideways if that is the only way it fits.
 */
export function layOut(plan: Plan): { placed: Placed[]; missing: string[]; used: number } {
  const width = plan.width * CM_PER_FOOT
  const depth = plan.depth * CM_PER_FOOT
  const door: Rect = { x: width - DOOR.fromCorner - DOOR.size, y: depth - DOOR.size, w: DOOR.size, h: DOOR.size }
  const placed: Placed[] = []
  const missing: string[] = []

  const areas = plan.kit
    .flatMap(({ slug }) => {
      const floor = findProduct(slug)?.floor
      return floor ? [{ slug, w: Math.max(...floor), h: Math.min(...floor) }] : []
    })
    .toSorted((a, b) => b.w * b.h - a.w * a.h)

  for (const { slug, w, h } of areas) {
    // A corner is where one area ends and the next could start.
    const xs = [0, ...placed.map((p) => p.x + p.w + GAP)]
    const ys = [0, ...placed.map((p) => p.y + p.h + GAP)]
    const spot = [{ w, h }, { w: h, h: w }]
      .flatMap((size) => ys.flatMap((y) => xs.map((x) => ({ x, y, ...size }))))
      .filter((r) => r.x + r.w <= width && r.y + r.h <= depth && ![door, ...placed].some((other) => overlaps(r, other)))
      .toSorted((a, b) => a.y - b.y || a.x - b.x)[0]
    if (spot) placed.push({ slug, ...spot })
    else missing.push(slug)
  }
  const used = placed.reduce((sum, p) => sum + p.w * p.h, 0) / (width * depth)
  return { placed, missing, used }
}

export const planLines = (plan: Plan): BagLine[] => plan.kit.map((k) => ({ ...k, qty: 1 }))

const clamp = (n: number) => Math.min(ROOM.max, Math.max(ROOM.min, Math.round(n)))

/** A plan is kept in the address bar, so it can be sent to whoever owns the room. */
export function readPlan(params: URLSearchParams): Plan {
  const [width, depth] = (params.get('room') ?? '').split('x').map(Number)
  const kit = (params.get('kit') ?? '').split(',').flatMap((entry) => {
    const [slug, id] = entry.split(':')
    const product = findProduct(slug)
    const variant = findVariant(product, id)
    return product && variant && variant.stock > 0 ? [{ slug: product.slug, variant: variant.id }] : []
  })
  const unique = kit.filter((k, i) => kit.findIndex((o) => o.slug === k.slug) === i)
  return {
    width: width ? clamp(width) : 11,
    depth: depth ? clamp(depth) : 10,
    kit: params.has('kit') ? unique : toKit(PRESETS.strength),
  }
}

export const writePlan = (plan: Plan) =>
  new URLSearchParams({ room: `${plan.width}x${plan.depth}`, kit: plan.kit.map((k) => `${k.slug}:${k.variant}`).join(',') })
