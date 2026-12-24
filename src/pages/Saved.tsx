import { Link } from 'react-router'
import { Tile } from '../components/Tile'
import { findProduct } from '../data/products'
import { wishlist } from '../lib/bag'
import { useHydrated } from '../lib/persisted'

export function Saved() {
  const saved = wishlist.use().map((slug) => findProduct(slug)!)
  const ready = useHydrated()
  return (
    <div className="page">
      <h1>Saved</h1>
      {!ready ? (
        <div className="loading" role="status" aria-label="Loading"><i /><i /><i /></div>
      ) : saved.length ? (
        <><h2 className="sr-only">Your list</h2><div className="tiles">{saved.map((p) => <Tile key={p.slug} product={p} />)}</div></>
      ) : (
        <div className="nothing">
          <p>Press the bookmark on anything you want to think about. It will wait here, on this device.</p>
          <Link className="button" to="/shop">See all equipment</Link>
        </div>
      )}
    </div>
  )
}
