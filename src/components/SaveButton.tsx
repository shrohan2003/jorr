import type { Product } from '../data/products'
import { toggleWish, wishlist } from '../lib/bag'

export function SaveButton({ product, label }: { product: Product; label?: boolean }) {
  const saved = wishlist.use().includes(product.slug)
  return (
    <button
      type="button"
      className={label ? 'save save--label' : 'save'}
      aria-pressed={saved}
      aria-label={label ? undefined : `Save ${product.name}`}
      onClick={() => toggleWish(product)}
    >
      <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M6 3.500h12v17l-6-4.700-6 4.700z" /></svg>
      {label && (saved ? 'Saved' : 'Save')}
    </button>
  )
}
