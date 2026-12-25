import { Link } from 'react-router'
import { Totals } from '../components/Totals'
import { findProduct, findVariant, photosOf } from '../data/products'
import { bag, maxQty, setQty, totals, TWO_PERSON_KG } from '../lib/bag'
import { taka } from '../lib/money'
import { useHydrated } from '../lib/persisted'
import { asset } from '../lib/asset'

export function Bag() {
  const lines = bag.use()
  const ready = useHydrated()
  const sum = totals(lines)

  if (!ready) return <div className="page"><h1>Your bag</h1><div className="loading" role="status" aria-label="Loading your bag"><i /><i /><i /></div></div>
  if (!lines.length) {
    return (
      <div className="page">
        <h1>Nothing on the bar</h1>
        <div className="nothing">
          <p>Your bag is empty and weighs 0 kg. Start with something light, or plan the whole room.</p>
          <Link className="button" to="/shop?sort=light">Lightest first</Link>
          <Link className="link" to="/build">Plan your room</Link>
        </div>
      </div>
    )
  }

  return (
    <div className="page bag">
      <h1>{sum.kg} kg <span>in your bag</span></h1>
      <ul className="bag__lines">
        {lines.map((line) => {
          const product = findProduct(line.slug)!
          const variant = findVariant(product, line.variant)!
          const limit = maxQty(line)
          const change = (qty: number) => bag.set(setQty(lines, line, qty))
          return (
            <li key={`${line.slug}-${line.variant}`}>
              <img src={asset(`/photos/${photosOf(product, variant)[0]}-420.avif`)} alt="" width={200} height={160} />
              <div className="bag__name">
                <h2><Link to={`/products/${line.slug}?option=${line.variant}`}>{product.name}</Link></h2>
                <p>{product.what}{product.variants.length > 1 && `, ${variant.label}`}</p>
              </div>
              <div className="stepper" role="group" aria-label={`Quantity of ${product.name}`}>
                <button type="button" aria-label="One less" onClick={() => change(line.qty - 1)}>−</button>
                <output aria-live="polite">{line.qty}</output>
                <button type="button" aria-label="One more" disabled={line.qty >= limit} onClick={() => change(line.qty + 1)}>+</button>
              </div>
              <p className="bag__kg">{Math.round(variant.kg * line.qty * 10) / 10} kg{line.qty >= limit && <small>That is all we have</small>}</p>
              <b>{taka(variant.price * line.qty)}</b>
              <button type="button" className="link" aria-label={`Remove ${product.name}`} onClick={() => change(0)}>Remove</button>
            </li>
          )
        })}
      </ul>
      <aside className="bag__sum" aria-label="Summary">
        <Totals sum={sum} where="in Dhaka" />
        <div>
          {sum.kg > TWO_PERSON_KG && <p>Over {TWO_PERSON_KG} kg, so two people will carry it up.</p>}
          {sum.next && <p>Add {sum.next.more} more different {sum.next.more === 1 ? 'thing' : 'things'} for {sum.next.off * 100}% off everything.</p>}
          <Link className="button button--coral" to="/checkout">Go to checkout</Link>
        </div>
      </aside>
    </div>
  )
}
