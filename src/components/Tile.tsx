import { Link } from 'react-router'
import { firstInStock, fromPrice, heaviest, inStock, lightest, photosOf, type Product } from '../data/products'
import { taka } from '../lib/money'
import { Photo } from './Photo'
import { SaveButton } from './SaveButton'

const SIZES = '(min-width: 1300px) 25vw, (min-width: 760px) 33vw, 50vw'

export const kgRange = (p: Product) => {
  const [low, high] = [lightest(p), heaviest(p)]
  return low === high ? `${low} kg` : `${low} to ${high} kg`
}

export function Tile({ product, priority, sizes = SIZES }: { product: Product; priority?: boolean; sizes?: string }) {
  const variant = firstInStock(product)
  const available = inStock(product)
  return (
    <article className={available ? 'tile' : 'tile is-out'}>
      <div className="tile__photo">
        <Photo name={photosOf(product, variant)[0]!} alt="" sizes={sizes} priority={priority} />
        <span className="tile__kg">{available ? kgRange(product) : 'Sold out'}</span>
      </div>
      <SaveButton product={product} />
      <h3><Link to={`/products/${product.slug}`}>{product.name}</Link></h3>
      <p>{product.what}</p>
      <b>{product.variants.length > 1 && fromPrice(product) !== Math.max(...product.variants.map((v) => v.price)) && <small>from </small>}{taka(fromPrice(product))}</b>
    </article>
  )
}
