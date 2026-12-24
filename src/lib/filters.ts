import { fromPrice, GOALS, heaviest, inStock, lightest, MUSCLES, type Goal, type Muscle, type Product } from '../data/products'

export const SORTS = {
  featured: 'Our order',
  low: 'Cheapest first',
  high: 'Most expensive first',
  light: 'Lightest first',
  heavy: 'Heaviest first',
} as const
export type Sort = keyof typeof SORTS

export interface Filters {
  q: string
  goal: Goal | null
  muscles: Muscle[]
  max: number | null
  /** Only things one person can carry upstairs. */
  carry: boolean
  stock: boolean
  sort: Sort
}
export const CARRY_KG = 20

export function readFilters(params: URLSearchParams): Filters {
  const goal = params.get('goal') ?? ''
  const sort = params.get('sort') ?? ''
  const max = Number(params.get('max'))
  return {
    q: params.get('q') ?? '',
    goal: goal in GOALS ? (goal as Goal) : null,
    muscles: (params.get('muscle')?.split(',') ?? []).filter((m): m is Muscle => m in MUSCLES),
    max: max > 0 ? max : null,
    carry: params.get('carry') === '1',
    stock: params.get('stock') === '1',
    sort: sort in SORTS ? (sort as Sort) : 'featured',
  }
}

export function writeFilters(f: Filters): URLSearchParams {
  const params = new URLSearchParams()
  if (f.q.trim()) params.set('q', f.q)
  if (f.goal) params.set('goal', f.goal)
  if (f.muscles.length) params.set('muscle', f.muscles.join(','))
  if (f.max) params.set('max', String(f.max))
  if (f.carry) params.set('carry', '1')
  if (f.stock) params.set('stock', '1')
  if (f.sort !== 'featured') params.set('sort', f.sort)
  return params
}

const haystack = (p: Product) =>
  [p.name, p.means, p.what, p.summary, ...p.goals, ...p.muscles, ...p.variants.map((x) => x.label)].join(' ').toLowerCase()

export function applyFilters(products: Product[], f: Filters): Product[] {
  const words = f.q.toLowerCase().split(/\s+/).filter(Boolean)
  const found = products.filter((p) => {
    if (f.goal && !p.goals.includes(f.goal)) return false
    // Every chosen muscle must be trained, so adding one narrows the list.
    if (!f.muscles.every((m) => p.muscles.includes(m))) return false
    if (f.max && fromPrice(p) > f.max) return false
    if (f.carry && lightest(p) > CARRY_KG) return false
    if (f.stock && !inStock(p)) return false
    const text = words.length ? ` ${haystack(p)}` : ''
    // Numbers match from the start, so 7.5 does not find 27.5.
    return words.every((w) => text.includes(/^\d/.test(w) ? ` ${w}` : w))
  })
  if (f.sort === 'low') return found.toSorted((a, b) => fromPrice(a) - fromPrice(b))
  if (f.sort === 'high') return found.toSorted((a, b) => fromPrice(b) - fromPrice(a))
  if (f.sort === 'light') return found.toSorted((a, b) => lightest(a) - lightest(b))
  if (f.sort === 'heavy') return found.toSorted((a, b) => heaviest(b) - heaviest(a))
  return found
}

export const isFiltered = (f: Filters) => !!(f.q || f.goal || f.muscles.length || f.max || f.carry || f.stock)
